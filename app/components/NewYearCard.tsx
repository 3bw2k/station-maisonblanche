'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowRight } from 'lucide-react';
import { useNewYear } from '@/lib/use-new-year';

/**
 * Carte du réveillon en bas à droite, sur le modèle de la carte des offres (OfferCard.tsx) : même entrée, sans
 * croix, de page en page. Plus petite sur téléphone, pour laisser voir les boutons de l'accueil.
 * Pas sur la page Shop (elle y mène), ni sur Contact (barre mobile en bas).
 */

// Juste après la salve de confettis du chapeau.
const SHOW_DELAY_MS = 2200;
const HIDDEN_ON = ['/shop', '/contact'];

export default function NewYearCard() {
    const pathname = usePathname();
    const newYear = useNewYear();
    const [ready, setReady] = useState(false);
    const shown = newYear && ready && !HIDDEN_ON.includes(pathname);

    useEffect(() => {
        const timer = setTimeout(() => setReady(true), SHOW_DELAY_MS);
        return () => clearTimeout(timer);
    }, []);

    // Laisse de la place sous le pied de page (voir globals.css).
    useEffect(() => {
        if (!shown) return;
        document.documentElement.classList.add('has-offer-card');
        return () => document.documentElement.classList.remove('has-offer-card');
    }, [shown]);

    if (!shown) return null;

    return (
        <aside
            aria-label="Au shop pour le réveillon"
            className="offer-card fixed right-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-40 sm:bottom-6 sm:right-6 lg:bottom-8 lg:right-8"
        >
            <Link
                href="/shop#reveillon"
                className="group flex items-center gap-3 rounded-2xl border border-slate-100 bg-white p-2 pr-4 shadow-xl shadow-slate-900/15 lg:gap-5 lg:rounded-3xl lg:p-4 lg:pr-7"
            >
                <span className="relative block h-12 w-12 shrink-0 overflow-hidden rounded-lg lg:h-[6.25rem] lg:w-[5rem] lg:rounded-xl">
                    <Image src="/confettis-carte.jpg" alt="" fill sizes="80px" className="object-cover" />
                </span>
                <span className="block">
                    <span className="block text-xs font-medium text-slate-500 lg:text-sm">Pour le réveillon</span>
                    <span className="block text-[13px] font-semibold leading-snug text-slate-800 min-[360px]:text-sm lg:mt-0.5 lg:text-lg">Confettis et surprises au shop</span>
                    <span className="mt-2 hidden items-center gap-1 text-sm font-semibold text-orange-600 transition-colors group-hover:text-orange-700 lg:inline-flex">
                        Voir au shop
                        <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                    </span>
                </span>
                <ArrowRight size={16} className="shrink-0 text-orange-600 lg:hidden" aria-hidden="true" />
            </Link>
        </aside>
    );
}
