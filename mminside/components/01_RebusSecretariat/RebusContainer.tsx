import React from 'react';
import { DebugWrapper } from '@/components/shared/DebugWrapper';

export default function RebusContainer() {
    return (
        <DebugWrapper title="01. Rébus Secrétariat" nextStep="02_Geoguesseur">
            <p>Ici s'affichera l'énigme textuelle.</p>
        </DebugWrapper>
    );
}
