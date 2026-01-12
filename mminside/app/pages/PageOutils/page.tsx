"use client";

import '@/app/globals.css'
import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { ActionCard } from "@/app/Components/Section_Actions";
import ListMissionHistory from "@/app/Components/MissionHistory/ListMissionHistory";
import { TempsRestant } from "@/app/Components/TempsRestant";
import { UI_Section } from "@/app/Components/UI_Section";
import { SimpleNav } from "@/app/Components/Layouts/Navbar";
import { GroupInfoCard } from "@/app/Components/GroupInfoCard";

export default function PageOutils() {
    const searchParams = useSearchParams();
    const [code, setCode] = useState("");

    useEffect(() => {
        const urlCode = searchParams.get("code");
        if (urlCode) {
            setCode(urlCode);
            localStorage.setItem("groupCode", urlCode);
        } else {
            const storedCode = localStorage.getItem("groupCode");
            if (storedCode) {
                setCode(storedCode);
            }
        }
    }, [searchParams]);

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
                    <ActionCard text={"Discuter avec quelqu'un"} iconType={"scanner"} />
                    <ActionCard text={"Scanner un code"} iconType={"camera"} bgColor={"white"} fontColor={"black"} />
                </div>

                <div className="flex-1 min-h-[300px]">
                    <UI_Section>
                        <ListMissionHistory />
                    </UI_Section>
                </div>
            </div>

            <div className="mt-auto pt-4">
                <SimpleNav />
            </div>
        </div>
    )
}