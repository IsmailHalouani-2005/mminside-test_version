'use client';
import { useSearchParams } from 'next/navigation';
import { Suspense } from 'react';

function DashboardContent() {
    const searchParams = useSearchParams();
    const uid = searchParams.get('uid');

    return (
        <div>
            <h1>Dashboard User {uid}</h1>
            <p>This page is under construction.</p>
        </div>
    );
}

export default function DashboardPage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <DashboardContent />
        </Suspense>
    );
}
