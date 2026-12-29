import { useSyncExternalStore } from 'react';
import { isNewYear } from './new-year';

const everyHalfMinute = (refresh: () => void) => {
    const timer = setInterval(refresh, 30_000);
    return () => clearInterval(timer);
};

/**
 * Vrai jusqu'à la fin du réveillon (lib/new-year.ts), même si la page reste ouverte.
 * `atRender` : état quand la page a été préparée. Une page gardée en mémoire se corrige dès l'ouverture.
 */
export function useNewYear(atRender = false): boolean {
    return useSyncExternalStore(everyHalfMinute, isNewYear, () => atRender);
}
