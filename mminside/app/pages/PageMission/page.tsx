import '@/app/globals.css'
import {TempsRestant} from "@/app/Components/TempsRestant";
import {UI_Section} from "@/app/Components/UI_Section";
import {SimpleNav} from "@/app/Components/Layouts/Navbar";

export function PageOutils() {
    return (
        <div className="h-full w-screen mx-auto p-4  flex flex-col gap-6 bg-gray-100 shadow-custom">
            <header className="flex flex-row justify-between">
                <h1 className="text-title1">MMInside</h1>
            </header>
            <TempsRestant />


            <UI_Section>
                ssss
            </UI_Section>

            <SimpleNav />
        </div>
    )
}

export default PageOutils