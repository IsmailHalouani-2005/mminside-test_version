<<<<<<< HEAD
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
=======
export default function Home() {
    return (
        <main className="flex min-h-screen flex-col items-center justify-between p-24">
            <h1>Bienvenue sur mon app Next.js !</h1>
        </main>
    );
}
>>>>>>> origin/PROD
