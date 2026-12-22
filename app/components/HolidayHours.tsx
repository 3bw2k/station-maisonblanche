'use client';

import { useSyncExternalStore } from 'react';
import { holidayDays, upcomingHolidayDays } from '@/lib/holiday-hours';

const noSubscription = () => () => {};
const countUpcoming = () => upcomingHolidayDays().length;
// Les pages sont préparées à l'avance : la date du jour n'est connue que dans le navigateur.
const countOnServer = () => 0;

/** Encadré « fêtes de fin d'année » du bloc Horaires (voir lib/holiday-hours.ts). Rien hors période. */
export default function HolidayHours() {
    const count = useSyncExternalStore(noSubscription, countUpcoming, countOnServer);
    if (!count) return null;

    return (
        <div className="mb-4 rounded-2xl border border-orange-100 bg-orange-50 p-4">
            <p className="mb-2 font-semibold text-slate-800">
                <span aria-hidden="true">🎄 </span>Shop pendant les fêtes
            </p>
            {holidayDays.slice(-count).map((day) => (
                <div key={day.date} className="flex justify-between items-center gap-3 py-0.5">
                    <span className="text-slate-600">{day.label}</span>
                    <span className="font-medium text-slate-800 whitespace-nowrap">{day.opens} – {day.closes}</span>
                </div>
            ))}
        </div>
    );
}
