// app/page.tsx
import './globals.css'
import Navbar from './Components/Layouts/Navbar'
import GroupeForm from './Components/GroupeForm'

export default function HomePage() {

    return (
        <main className="w-screen h-screen max-w-[480px] mx-auto flex flex-col">
            <Navbar showHome={false} showPlay={false} />

            <section className="flex-1 flex items-center justify-center">
                <GroupeForm />
            </section>

        </main>
    )
}
