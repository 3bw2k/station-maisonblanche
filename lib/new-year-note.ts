/** Fermeture du shop le 31 décembre (heure de Genève) : le petit mot de l'accueil disparaît tout seul à ce moment-là. */
const ENDS_AT = Date.parse('2026-12-31T20:30:00+01:00');

export const isNewYearNoteCurrent = () => Date.now() < ENDS_AT;
