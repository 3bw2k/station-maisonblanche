'use client';

import { useSyncExternalStore } from 'react';
import AutumnLeaves from './AutumnLeaves';
import Confetti from './Confetti';
import Snowfall from './Snowfall';
import { useNewYear } from '@/lib/use-new-year';
import { currentSeason } from '@/lib/season';

/** Ce qui tombe sur la page suit la saison (voir lib/season.ts) : neige en hiver, feuilles en automne, confettis pour le réveillon. */
const noSubscription = () => () => {};
// Les pages sont préparées à l'avance : la saison n'est connue que dans le navigateur.
const onServer = () => 'none' as const;

export default function SeasonalSky() {
    const newYear = useNewYear();
    const season = useSyncExternalStore(noSubscription, () => currentSeason(), onServer);
    if (newYear) return <Confetti />;
    if (season === 'winter') return <Snowfall />;
    if (season === 'autumn') return <AutumnLeaves />;
    return null;
}
