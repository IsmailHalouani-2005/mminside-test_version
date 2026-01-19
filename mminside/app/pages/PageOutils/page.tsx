"use client";

import '@/app/globals.css'
import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { ActionCard } from "@/app/Components/Section_Actions";
import ListMissionHistory from "@/app/Components/MissionHistory/ListMissionHistory";
import { TempsRestant } from "@/app/Components/TempsRestant";
import { UI_Section } from "@/app/Components/UI_Section";
import { SimpleNav } from "@/app/Components/Layouts/Navbar";
import { GroupInfoCard } from "@/app/Components/GroupInfoCard";

import { StepId } from "@/types/game";
import { findEquipeCode, getTeamProgress } from "@/services/api";
import { getSession } from "@/lib/session";
import { GameProvider, useGameState } from "@/hooks/useGameState";
import { GAME_TIMELINE } from "@/app/data/gameTimeline";

function PageOutilsContent() {
    const searchParams = useSearchParams();
    const [code, setCode] = useState("");
    const [currentStep, setCurrentStep] = useState<StepId>('t0_1');
    
    // Utilisation du hook useGameState pour accéder à la fonction nextStep et à l'étape courante du contexte
    const { nextStep, currentStep: contextStep } = useGameState();

    // Initialisation Code + Polling
    useEffect(() => {
        // 1. Get Code from URL or session
        const urlCode = searchParams.get("code");
        let effectiveCode = "";

        if (urlCode) {
            effectiveCode = urlCode;
            setCode(urlCode);
        } else {
            // Try to recover from session
            const session = getSession();
            if (session?.groupCode) {
                effectiveCode = session.groupCode;
                setCode(session.groupCode);
            }
        }

        if (!effectiveCode) return;

        const fetchStep = async () => {
            try {
                const equipeData = await findEquipeCode(effectiveCode);
                let eqId: number | null = null;
                if (Array.isArray(equipeData) && equipeData.length > 0) eqId = equipeData[0].id; // Safe cast check
                else if (equipeData && 'id' in equipeData) eqId = (equipeData as any).id;

                if (eqId) {
                    const progress = await getTeamProgress(eqId);
                    if (progress && progress.current_step) {
                        setCurrentStep(progress.current_step as StepId);
                    }
                }
            } catch (e) {
                console.error("Polling PageOutils step error", e);
            }
        };

        fetchStep(); // Immediate
        const interval = setInterval(fetchStep, 3000); // Poll every 3s
        return () => clearInterval(interval);

    }, [searchParams]);

    // Synchroniser l'étape locale avec celle du contexte si disponible
    useEffect(() => {
        if (contextStep && contextStep !== 't0_1') {
            setCurrentStep(contextStep as StepId);
        }
    }, [contextStep]);

    // Trouver le codeScanner attendu pour l'étape actuelle
    const currentStepData = GAME_TIMELINE.find(s => s.id === currentStep);
    const expectedCode = currentStepData?.codeScanner;

    return (
        <div className="flex h-screen w-screen flex-col bg-gray-100 p-4 shadow-custom">

            <div className="flex flex-1 flex-col gap-6 overflow-y-auto pb-4">
                <header className="flex flex-row justify-between">
                    <h1 className="text-title1">MMInside</h1>
                </header>

                <TempsRestant />

                {/* Encart Groupe */}
                {code && (
                    <section className="shrink-0">
                        <GroupInfoCard code={code} />
                    </section>
                )}

                <div className="flex w-full shrink-0 flex-row gap-4">
                    <ActionCard 
                        text={"Discuter avec quelqu'un (Désactivé)"} 
                        iconType={"scanner"} 
                        disabled={true}
                    />
                    <ActionCard 
                        text={"Scanner un code"} 
                        iconType={"camera"} 
                        bgColor={"white"} 
                        fontColor={"black"} 
                        nextStep={nextStep}
                        expectedCode={expectedCode}
                    />
                </div>

                <div className="flex-1 h-full overflow-y-auto pb-4">
                    <UI_Section>
                        <ListMissionHistory currentStep={currentStep} />
                    </UI_Section>
                </div>
            </div>

            <div className="mt-auto">
                <SimpleNav />
            </div>
        </div>
    )
}

export default function PageOutils() {
    return (
        <Suspense fallback={<div>Chargement...</div>}>
            <GameProvider>
                <PageOutilsContent />
            </GameProvider>
        </Suspense>
    );
}
