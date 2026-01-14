import './globals.css'
import Loader from './Components/Loader'
import Navbar from './Components/Layouts/GameNavbar'
import GroupeForm from './Components/GroupeForm'

export default function HomePage() {
    return (
        <>
            <Loader />
            <main className="w-screen h-screen max-w-[480px] mx-auto flex flex-col">
                <Navbar showHome={false} showPlay={false} />
                <section className="flex-1 flex items-center justify-center">
                    <GroupeForm />
                </section>
            </main>
        </>
    )
}