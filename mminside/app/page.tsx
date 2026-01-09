import Link from "next/link";
import { Button } from '@/components/shared/Button';
import EquipeContainer from '@/components/06_API_TEST/Equipe/EquipeContainer'

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-950 text-white p-8 font-sans">
      <main className="flex flex-col gap-8 items-center text-center">
        <h1 className="text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-600">
          Escape Game AntiG
        </h1>
        
        <p className="text-gray-400 max-w-md">
          Bienvenue dans l'expérience immersive. Préparez votre équipe et scannez le QR code pour commencer.
        </p>

        <div className="flex gap-4">
          <Link href="/jeu/onboarding">
            <Button variant="primary" className="text-lg px-8 py-4">
              📲 Lancer sur Mobile
            </Button>
          </Link>
          
          <Link href="/jeu">
             <Button variant="secondary" className="text-lg px-8 py-4">
              🐛 Accès Debug Direct
            </Button>
          </Link>
            <EquipeContainer/>
        </div>
      </main>
      
      <footer className="mt-16 text-gray-600 text-sm">
        SAE 501 - Groupe 2
      </footer>
    </div>
  );
}
