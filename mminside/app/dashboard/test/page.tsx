'use client';
import React from 'react';
import TeamCard from '../TeamCard';
import { Equipe } from '../useDashboard';

export default function TestDashboardDisplay() {
  // Données de test (Mock)
  const mockTeam: Equipe = {
    id: 99,
    nom: 'Team De Test',
    code: 'TEST2026',
    joueurs: [
      { id: 101, nom: 'Alice (GM)', is_gm: true },
      { id: 102, nom: 'Bob', is_gm: false },
      { id: 103, nom: 'Charlie', is_gm: false },
    ]
  };

  const mockEmptyTeam: Equipe = {
    id: 100,
    nom: 'Equipe Vide',
    code: 'VIDE00',
    joueurs: []
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-8 font-sans flex flex-col items-center gap-8">
      <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
        Test Affichage TeamCard
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-4xl">
        
        <div className="space-y-4">
          <h2 className="text-xl text-slate-400 font-semibold">Cas Normal</h2>
          <TeamCard equipe={mockTeam} />
        </div>

        <div className="space-y-4">
          <h2 className="text-xl text-slate-400 font-semibold">Cas Équipe Vide</h2>
          <TeamCard equipe={mockEmptyTeam} />
        </div>

      </div>

      <div className="p-4 bg-slate-900 rounded-lg text-sm text-slate-500 mt-8">
        Ceci est une page de test locale située dans <code>app/dashboard/test/page.tsx</code>
      </div>
    </div>
  );
}
