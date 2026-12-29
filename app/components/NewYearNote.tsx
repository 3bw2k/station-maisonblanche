'use client';

import Image from 'next/image';
import { useSyncExternalStore } from 'react';
import { isNewYearNoteCurrent as isCurrent } from '@/lib/new-year-note';


const everyHalfMinute = (refresh: () => void) => {
    const timer = setInterval(refresh, 30_000);
    return () => clearInterval(timer);
};

/** Petit mot du réveillon sur l'accueil. L'année prochaine : changer la date dans lib/new-year-note.ts. */
export default function NewYearNote({ atRender }: { atRender: boolean }) {
    // `atRender` : état quand la page a été préparée. Une page gardée en mémoire se corrige dès l'ouverture.
    const visible = useSyncExternalStore(everyHalfMinute, isCurrent, () => atRender);
    if (!visible) return null;

    return (
        <div style={{ animationDelay: '200ms' }} className="hero-up flex items-center gap-4 lg:gap-5 max-w-lg mb-8 lg:mb-10">
            <Image
                src="/cotillons.jpg"
                alt="Cotillons et confettis en vente au shop"
                width={469}
                height={469}
                sizes="112px"
                className="size-24 lg:size-28 shrink-0 rounded-2xl object-cover"
            />
            <div>
                <p className="text-lg font-semibold text-slate-900">Pour le réveillon du 31</p>
                <p className="mt-1 text-base lg:text-lg leading-snug text-balance text-slate-600">
                    Vous trouverez cotillons, confettis et surprises au shop.
                </p>
            </div>
        </div>
    );
}
