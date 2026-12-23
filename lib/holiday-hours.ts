/**
 * ─────────────────────────────────────────────────────────────
 *  HORAIRES DES FÊTES (shop)
 * ─────────────────────────────────────────────────────────────
 *  Tout le site lit la liste `holidayDays` ci-dessous :
 *   - la bande d'annonce tout en haut (elle passe avant les offres et Zweifel) ;
 *   - le bloc « Horaires » du pied de page ;
 *   - les données pour Google (JsonLd.tsx).
 *
 *  Un jour passé disparaît tout seul (heure de Genève). Après le dernier, le site
 *  redevient normal sans rien faire.
 *  L'année prochaine : changer les dates et les heures, puis mettre en ligne.
 */

export interface HolidayDay {
    /** AAAA-MM-JJ, par ordre chronologique */
    date: string;
    label: string;
    /** Date courte pour la bande d'annonce */
    short: string;
    opens: string;
    closes: string;
}

export const holidayDays: HolidayDay[] = [
    { date: '2026-12-25', label: 'Ven. 25 décembre', short: '25 déc.', opens: '08:00', closes: '20:00' },
    { date: '2026-12-31', label: 'Jeu. 31 décembre', short: '31 déc.', opens: '08:00', closes: '20:30' },
    { date: '2027-01-01', label: 'Ven. 1er janvier', short: '1er janv.', opens: '08:00', closes: '20:00' },
];

/** Les jours de fête d'aujourd'hui et à venir, à l'heure de Genève (et non à celle du visiteur). */
export function upcomingHolidayDays(now: Date = new Date()): HolidayDay[] {
    const parts = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Zurich', year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(now);
    const part = (type: string) => parts.find((p) => p.type === type)?.value;
    const today = `${part('year')}-${part('month')}-${part('day')}`;
    return holidayDays.filter((day) => day.date >= today);
}

/** « 08:00 » → « 8h », « 20:30 » → « 20h30 » */
export function hourLabel(time: string): string {
    return time.replace(/^0/, '').replace(':00', 'h').replace(':', 'h');
}

/** « 8h à 20h », « 8h à 20h30 » */
export function shortRange({ opens, closes }: HolidayDay): string {
    return `${hourLabel(opens)} à ${hourLabel(closes)}`;
}
