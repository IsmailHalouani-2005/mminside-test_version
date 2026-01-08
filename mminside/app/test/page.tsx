import '@/app/globals.css'
import TeamCard from "@/app/Components/Team_Card";
import {ActionCard} from "@/app/Components/Section_Actions";
import {StatusRow} from "@/app/Components/MissionHistory/MissionHistoryStatusRow";
import ListMissionHistory from "@/app/Components/MissionHistory/ListMissionHistory";



export function TestPage() {
    return (
        <div className="w-screen h-screen max-w-[480px] mx-auto p-6  flex flex-col gap-6 bg-white shadow-custom">
            {/*
            <div className="flex flex-row gap-6">
                <TeamCard/>
                <TeamCard/>
            </div>
            <div className="flex flex-row gap-6">
                <ActionCard text={"Discuter avec quelqu'un"} iconType={"scanner"} bgColor={"black"} fontColor={"white"}/>
                <ActionCard text={"Scanner un code"} iconType={"camera"} bgColor={"white"} fontColor={"black"}/>
            </div>
            */}

            <ListMissionHistory/>
        </div>
    )
}

export default TestPage