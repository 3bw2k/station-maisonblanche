'use client';

import { useSyncExternalStore } from 'react';
import { holidayDays, upcomingHolidayDays } from '@/lib/holiday-hours';

const noSubscription = () => () => {};
const countUpcoming = () => upcomingHolidayDays().length;
// Les pages sont préparées à l'avance : la date du jour n'est connue que dans le navigateur.
const countOnServer = () => 0;

/** Jours de fête, en tête du bloc Horaires (voir lib/holiday-hours.ts). Rien hors période. */
export default function HolidayHours() {
    const count = useSyncExternalStore(noSubscription, countUpcoming, countOnServer);
    if (!count) return null;

    return (
        <div className="mb-3 border-b border-slate-200 pb-3">
            <p className="mb-1 font-medium text-slate-800">Shop pendant les fêtes</p>
            {holidayDays.slice(-count).map((day) => (
                <div key={day.date} className="flex justify-between items-center gap-3 py-1">
                    <span className="text-slate-500">{day.label}</span>
                    <span className="font-medium text-slate-800 whitespace-nowrap">{day.opens} – {day.closes}</span>
                </div>
            ))}
        </div>
    );
}
