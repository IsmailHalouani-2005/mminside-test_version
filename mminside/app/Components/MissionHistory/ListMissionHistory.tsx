import '@/app/globals.css'
import {StatusRow} from "@/app/Components/MissionHistory/MissionHistoryStatusRow";


export function TestPage() {
    return (
        <div className="flex flex-col gap-6">
            <h1 className="text-title1">Historique des missions</h1>
            <div className="flex flex-col gap-1">
                <StatusRow text="Résoudre l’énigme initiale" status="green"/>
                <StatusRow text="Se rendre au secrétariat" status="orange"/>
                <StatusRow text="Aller voir Nolan du BDE" status="red"/>
                <StatusRow text="Hacker M. Lestideau" status="red"/>
            </div>
        </div>
    )
}

export default TestPage