import '@/app/globals.css'
import {StatusRow} from "@/app/Components/MissionHistory/MissionHistoryStatusRow";


export function TestPage() {
    return (
        <div className="flex flex-col h-full overflow-hidden">
            <h1 className="text-title1 p-4 border-b border-gray-200">Historique des missions</h1>
            <div className="flex flex-col gap-1 flex-1 overflow-y-auto">
                <StatusRow text="Résoudre l’énigme initiale" status="green"/>
                <StatusRow text="Se rendre au secrétariat" status="orange"/>
                <StatusRow text="Aller voir Nolan du BDE" status="red"/>
                <StatusRow text="Hacker M. Lestideau" status="red"/>
                <StatusRow text="Hacker M. Lestideau" status="red"/>
                <StatusRow text="Hacker M. Lestideau" status="red"/>
                <StatusRow text="Hacker M. Lestideau" status="red"/>
                <StatusRow text="Hacker M. Lestideau" status="red"/>
            </div>
        </div>
    )
}

export default TestPage