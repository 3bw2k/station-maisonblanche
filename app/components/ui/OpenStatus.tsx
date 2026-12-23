'use client';

import { useSyncExternalStore } from 'react';
import { holidayDays, hourLabel } from '@/lib/holiday-hours';

/*
 * Shop ouvert ou fermé, à l'heure de Genève (et non à celle du visiteur).
 * Il ne s'agit que du shop : les pompes, elles, fonctionnent 24h/24.
 */

/** Horaires habituels : dimanche, puis lundi à samedi. Les jours de fête passent avant (lib/holiday-hours.ts). */
const USUAL_OPENS = ['07:30', '06:00', '06:00', '06:00', '06:00', '06:00', '07:00'];
const USUAL_CLOSES = '20:30';

/** Ouverture et fermeture d'un jour donné (AAAA-MM-JJ). */
function hoursOf(date: string) {
    const holiday = holidayDays.find((day) => day.date === date);
    return holiday ?? { opens: USUAL_OPENS[new Date(`${date}T12:00:00Z`).getUTCDay()], closes: USUAL_CLOSES };
}

function shopStatus(now: Date = new Date()): string {
    const parts = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Zurich', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' }).formatToParts(now);
    const part = (type: string) => parts.find((p) => p.type === type)!.value;
    const date = `${part('year')}-${part('month')}-${part('day')}`;
    const time = `${part('hour')}:${part('minute')}`;
    const { opens, closes } = hoursOf(date);

    // Les heures « HH:MM » se comparent comme du texte.
    if (time < opens) return `Shop fermé, ouvre à ${hourLabel(opens)}`;
    if (time < closes) return `Shop ouvert jusqu’à ${hourLabel(closes)}`;
    const tomorrow = new Date(Date.parse(`${date}T12:00:00Z`) + 86_400_000).toISOString().slice(0, 10);
    return `Shop fermé, ouvre demain à ${hourLabel(hoursOf(tomorrow).opens)}`;
}

const everyHalfMinute = (refresh: () => void) => {
    const timer = setInterval(refresh, 30_000);
    return () => clearInterval(timer);
};

export default function OpenStatus() {
    // Rien à la préparation de la page : l'heure est celle de la visite. La ligne est réservée pour ne rien décaler.
    const status = useSyncExternalStore(everyHalfMinute, () => shopStatus(), () => '');
    const open = status.startsWith('Shop ouvert');

    return (
        <span className="flex h-4 items-center gap-1.5 whitespace-nowrap text-xs font-normal text-gray-600">
            {status && <span aria-hidden="true" className={`h-2 w-2 shrink-0 rounded-full ${open ? 'bg-green-500 animate-pulse' : 'bg-red-500'}`} />}
            {status}
        </span>
    );
}
