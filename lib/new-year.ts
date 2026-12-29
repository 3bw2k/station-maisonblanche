/**
 * ─────────────────────────────────────────────────────────────
 *  RÉVEILLON : confettis et surprises au shop
 * ─────────────────────────────────────────────────────────────
 *  Jusqu'à la date ci-dessous :
 *   - la carte en bas à droite, qui mène à la page Shop (NewYearCard.tsx) ;
 *   - le bloc « Confettis et surprises » en haut de la page Shop, les chips passent plus bas (ShopContent.tsx) ;
 *   - le chapeau sur le toit du shop, sur la photo d'accueil (PartyHat.tsx) ;
 *   - les confettis à la place de la neige (Confetti.tsx).
 *
 *  Tout disparaît tout seul à la fermeture du shop le 31 décembre, heure de Genève.
 */
const ENDS_AT = Date.parse('2026-12-31T20:30:00+01:00');

export const isNewYear = () => Date.now() < ENDS_AT;
