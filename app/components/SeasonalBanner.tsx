'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, X } from 'lucide-react';
import { activePromotions } from '@/lib/promotions';
import { shortRange, upcomingHolidayDays } from '@/lib/holiday-hours';

/**
 * Bande d'annonce sous la barre de navigation (visible sur toutes les pages).
 *
 * - Pendant les fêtes (voir lib/holiday-hours.ts), les horaires du shop passent avant tout, sans croix.
 * - S'il y a une offre en cours (voir lib/promotions.ts), elle est annoncée ici.
 * - Sinon, pas de bande. (L'annonce Zweifel est gardée en commentaire ci-dessous.)
 *
 * Fermeture : l'offre en cours n'a PAS de croix (elle reste affichée en permanence). Une annonce
 * « closable » se ferme avec la croix et ne revient plus (mémorisé dans le navigateur).
 */

interface Announcement {
    storageKey: string;
    ariaLabel: string;
    icon: React.ReactNode;
    label: string;
    textLong: string;
    textShort: string;
    href: string;
    linkLabel: string;
    /** Version courte du lien, pour les petits écrans. */
    linkLabelShort?: string;
    /** true : une croix permet de fermer l'annonce, et la fermeture est mémorisée. false : pas de croix. */
    closable: boolean;
}

// Annonce Zweifel « Aromat », retirée pour 2027. Pour la remettre : décommenter ce bloc et l'import
// « Image » de next/image, puis le renvoyer à la place de « null » dans getAnnouncement().
// const ZWEIFEL: Announcement = {
//     storageKey: 'banner_zweifel_aromat_dismissed',
//     ariaLabel: 'Annonce nouveauté shop',
//     icon: (
//         <Image
//             src="/zweifel-logo.svg"
//             alt="Logo Zweifel"
//             width={18}
//             height={18}
//             className="rounded-full object-contain shrink-0"
//         />
//     ),
//     label: 'Exclusivité au Shop :',
//     textLong: 'Les célèbres chips Zweifel « Aromat » sont de retour !',
//     textShort: 'Zweifel « Aromat » de retour !',
//     href: '/shop#zweifel',
//     linkLabel: 'Découvrir',
//     closable: true,
// };

function getAnnouncement(): Announcement | null {
    const promo = activePromotions.find((p) => p.bannerText);
    if (!promo || !promo.bannerText) return null;

    return {
        storageKey: `banner_promo_${promo.id}_dismissed`,
        ariaLabel: 'Annonce offre en cours',
        // Émoji mandarine : prend le dessin natif de l'appareil (Apple sur iPhone/Mac, etc.).
        icon: (
            <span aria-hidden="true" className="shrink-0 text-base leading-none">
                🍊
            </span>
        ),
        label: 'En ce moment :',
        textLong: promo.bannerText,
        textShort: promo.bannerTextShort ?? promo.bannerText,
        href: '/offres',
        linkLabel: 'Voir l’offre',
        linkLabelShort: 'Voir',
        closable: false,
    };
}

const ANNOUNCEMENT = getAnnouncement();
const HOLIDAYS = upcomingHolidayDays();

/** Un jour = une date et ses heures, bien séparées. Petit écran : titre puis colonnes ; grand écran : une seule ligne. */
function HolidayStrip() {
    return (
        <div className="max-w-7xl mx-auto px-3 py-2 lg:py-2.5 flex flex-col lg:flex-row items-center justify-center gap-1 lg:gap-8">
            <p className="font-bold text-xs lg:text-sm">Horaires des fêtes au shop</p>
            <ul className="flex justify-center">
                {HOLIDAYS.map((day) => (
                    <li key={day.date} className="flex flex-col lg:flex-row items-center lg:gap-2 px-3 min-[360px]:px-4 lg:px-6 whitespace-nowrap">
                        <span className="text-xs lg:text-sm text-orange-50">{day.short}</span>
                        <span className="text-sm font-bold text-white">{shortRange(day)}</span>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default function SeasonalBanner() {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        if (!HOLIDAYS.length && ANNOUNCEMENT?.closable) {
            try {
                if (localStorage.getItem(ANNOUNCEMENT.storageKey)) return;
            } catch {
                // stockage indisponible (navigation privée) : on affiche l'annonce
            }
        }
        const timer = setTimeout(() => setIsVisible(true), 80);
        return () => clearTimeout(timer);
    }, []);

    // Ni fêtes ni offre : rien à annoncer.
    if (!HOLIDAYS.length && !ANNOUNCEMENT) return null;

    const handleDismiss = () => {
        if (!ANNOUNCEMENT) return;
        setIsVisible(false);
        try {
            localStorage.setItem(ANNOUNCEMENT.storageKey, 'true');
        } catch {
            // ignore
        }
    };

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.aside
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                    className={`overflow-hidden relative z-50 select-none ${HOLIDAYS.length ? 'bg-orange-700 text-white' : 'bg-gradient-to-r from-stone-900 via-orange-950 to-stone-900 text-amber-100 border-t border-orange-500/25 shadow-md'}`}
                    aria-label={HOLIDAYS.length ? 'Horaires des fêtes' : ANNOUNCEMENT?.ariaLabel}
                >
                    {HOLIDAYS.length || !ANNOUNCEMENT ? <HolidayStrip /> : (
                        <div className="max-w-7xl mx-auto px-3 sm:px-4 py-2 sm:py-2.5 flex items-center justify-between gap-3 text-xs sm:text-sm">
                            {/* Message central cliquable */}
                            <div className="flex-1 min-w-0 flex items-center justify-center gap-2 text-center whitespace-nowrap">
                                {ANNOUNCEMENT.icon}
                                <span className="text-orange-300 font-semibold hidden sm:inline">
                                    {ANNOUNCEMENT.label}
                                </span>
                                <span className="min-w-0 truncate text-[11px] min-[360px]:text-xs font-semibold text-white tracking-tight sm:hidden">
                                    {ANNOUNCEMENT.textShort}
                                </span>
                                <span className="font-semibold text-white tracking-tight hidden sm:inline">
                                    {ANNOUNCEMENT.textLong}
                                </span>
                                <Link
                                    href={ANNOUNCEMENT.href}
                                    className="inline-flex items-center gap-1 text-orange-400 hover:text-orange-300 font-semibold underline underline-offset-4 ml-1.5 transition-colors group cursor-pointer shrink-0"
                                >
                                    <span className="sm:hidden max-[339px]:hidden">{ANNOUNCEMENT.linkLabelShort ?? ANNOUNCEMENT.linkLabel}</span>
                                    <span className="hidden sm:inline">{ANNOUNCEMENT.linkLabel}</span>
                                    <ArrowRight size={13} className="transition-transform group-hover:translate-x-0.5" />
                                </Link>
                            </div>

                            {/* Bouton fermeture discret (uniquement pour les annonces qui peuvent se fermer) */}
                            {ANNOUNCEMENT.closable && (
                                <button
                                    onClick={handleDismiss}
                                    className="p-1 rounded-full text-amber-200/60 hover:text-white hover:bg-white/10 transition-colors shrink-0 cursor-pointer"
                                    aria-label="Fermer l'annonce"
                                >
                                    <X size={14} />
                                </button>
                            )}
                        </div>
                    )}
                </motion.aside>
            )}
        </AnimatePresence>
    );
}
