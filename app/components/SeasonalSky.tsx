'use client';

import { useSyncExternalStore } from 'react';
import AutumnLeaves from './AutumnLeaves';
import Snowfall from './Snowfall';

/**
 * Ce qui tombe sur la page suit la saison, à l'heure de Genève : neige en hiver (décembre à février),
 * feuilles en automne (septembre à novembre), rien le reste de l'année.
 */
function currentSeason(): 'winter' | 'autumn' | 'none' {
    const month = Number(new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Zurich', month: 'numeric' }).format(new Date()));
    if (month === 12 || month <= 2) return 'winter';
    if (month >= 9) return 'autumn';
    return 'none';
}

const noSubscription = () => () => {};
// Les pages sont préparées à l'avance : la saison n'est connue que dans le navigateur.
const onServer = () => 'none' as const;

export default function SeasonalSky() {
    const season = useSyncExternalStore(noSubscription, currentSeason, onServer);
    if (season === 'winter') return <Snowfall />;
    if (season === 'autumn') return <AutumnLeaves />;
    return null;
}
