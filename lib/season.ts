/**
 * Saison affichée par le site, à l'heure de Genève : l'hiver (décembre à février) met la neige et la photo
 * d'hiver, l'automne (septembre à novembre) les feuilles.
 */
export type Season = 'winter' | 'autumn' | 'none';

export function currentSeason(date: Date = new Date()): Season {
    const month = Number(new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Zurich', month: 'numeric' }).format(date));
    if (month === 12 || month <= 2) return 'winter';
    if (month >= 9) return 'autumn';
    return 'none';
}
