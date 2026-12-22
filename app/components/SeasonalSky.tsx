'use client';

import { useSyncExternalStore } from 'react';
import AutumnLeaves from './AutumnLeaves';
import Snowfall from './Snowfall';
import { currentSeason } from '@/lib/season';

/** Ce qui tombe sur la page suit la saison (voir lib/season.ts) : neige en hiver, feuilles en automne. */
const noSubscription = () => () => {};
// Les pages sont préparées à l'avance : la saison n'est connue que dans le navigateur.
const onServer = () => 'none' as const;

export default function SeasonalSky() {
    const season = useSyncExternalStore(noSubscription, () => currentSeason(), onServer);
    if (season === 'winter') return <Snowfall />;
    if (season === 'autumn') return <AutumnLeaves />;
    return null;
}
