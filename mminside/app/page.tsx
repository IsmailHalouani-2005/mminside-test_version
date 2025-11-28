// app/page.tsx
import Navbar from './Components/Layouts/Navbar'
import GroupeForm from './Components/GroupeForm'

export default function HomePage() {

    return (
        <main className="w-screen h-screen max-w-[480px] mx-auto bg-white flex flex-col">
            <Navbar />

            <section className="flex-1 flex items-center justify-center">
                <GroupeForm />
            </section>

            <footer className="pb-6 pt-4 text-center text-xs text-emerald-500">
                Copyright © 2025 – MMI
            </footer>
        </main>
    )
}
