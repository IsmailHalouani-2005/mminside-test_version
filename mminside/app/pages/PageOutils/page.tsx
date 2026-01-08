import '@/app/globals.css'
import {ActionCard} from "@/app/Components/Section_Actions";
import {StatusRow} from "@/app/Components/MissionHistory/MissionHistoryStatusRow";
import ListMissionHistory from "@/app/Components/MissionHistory/ListMissionHistory";
import {TempsRestant} from "@/app/Components/TempsRestant";
import {UI_Section} from "@/app/Components/UI_Section";



export function PageOutils() {
    return (
        <div className="h-screen max-w-80 mx-auto p-4  flex flex-col gap-6 bg-gray-100 shadow-custom">
            <header className="flex flex-row justify-between">
                <h1>MMInside</h1>
                <div className="flex flex-row gap-6">
                    <p>A</p>
                    <p>A</p>
                </div>
            </header>

            <TempsRestant />

            <div className="flex flex-row gap-4 w-full">
               <ActionCard text={"Discuter avec quelqu'un"} iconType={"scanner"}/>
               <ActionCard text={"Scanner un code"} iconType={"camera"} bgColor={"white"} fontColor={"black"}/>
            </div>

            <UI_Section>
                <ListMissionHistory />
            </UI_Section>

            {/*<ListMissionHistory/>*/}
        </div>
    )
}

export default PageOutils