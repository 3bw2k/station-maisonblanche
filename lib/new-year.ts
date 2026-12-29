/**
 * Accueil du réveillon (cotillons et confettis) : titre et texte du haut de l'accueil, chapeau sur le toit du shop
 * (PartyHat.tsx) et confettis à la place de la neige (Confetti.tsx), jusqu'à la fermeture du shop le 31 décembre,
 * heure de Genève. L'accueil habituel et la neige reviennent ensuite tout seuls.
 */
const ENDS_AT = Date.parse('2026-12-31T20:30:00+01:00');

export const isNewYearHome = () => Date.now() < ENDS_AT;
