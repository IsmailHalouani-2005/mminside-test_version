import '@/app/globals.css'
import TeamCard from "@/app/Components/Team_Card";

export default function TestPage() {
    return (
        <div className="w-screen h-screen max-w-[480px] mx-auto p-6 bg-white ">
            <div className="flex flex-row gap-6 ">
                <TeamCard />
                <TeamCard />
            </div>
        </div>
    )
}
