import Loader from "@/app/Components/Loader";
import GameNavbar from "@/app/Components/Layouts/GameNavbar";


export default function JackoBot() {
    return (
        <>
            <Loader />
            <main className="w-screen h-screen max-w-[480px] mx-auto flex flex-col">
                <GameNavbar showHome={false} showPlay={false} />
                <section className="flex-1 flex items-center justify-center">

                </section>
            </main>
        </>
    )
}
