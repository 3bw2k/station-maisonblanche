/**
 * Accueil du réveillon (cotillons et confettis) : le titre, le texte et la photo du haut de l'accueil changent
 * jusqu'à la fermeture du shop le 31 décembre, heure de Genève. L'accueil habituel revient ensuite tout seul.
 */
const ENDS_AT = Date.parse('2026-12-31T20:30:00+01:00');

export const isNewYearHome = () => Date.now() < ENDS_AT;
