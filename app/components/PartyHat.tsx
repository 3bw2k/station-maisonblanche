/** Toit du shop sur les photos d'accueil (4:3, même cadrage été et hiver), en fraction de l'image. */
const ROOF = { x: 0.432, y: 0.3 };

/**
 * Chapeau de fête posé sur le toit du shop, pour le réveillon. Un clic lance des confettis (Confetti.tsx).
 * Le calcul suit le recadrage de la photo (object-cover, calée en haut) : le chapeau reste sur le toit à toutes les tailles d'écran.
 */
export default function PartyHat() {
    const width = 'max(100cqw, 133.33cqh)';
    const height = 'max(100cqh, 75cqw)';

    return (
        <div className="absolute inset-0 z-10 [container-type:size]">
            <button
                type="button"
                data-confetti
                aria-label="Lancer des confettis"
                className="party-hat absolute cursor-pointer"
                style={{
                    width: `calc(${width} * 0.15)`,
                    left: `calc(50cqw + ${width} * ${(ROOF.x - 0.5).toFixed(3)})`,
                    top: `calc(${height} * ${ROOF.y})`,
                }}
            >
                <svg viewBox="0 0 100 126" className="block w-full" aria-hidden="true">
                    <clipPath id="party-hat-cone">
                        <path d="M50 12 94 112Q50 130 6 112Z" />
                    </clipPath>
                    <g clipPath="url(#party-hat-cone)">
                        <rect width="100" height="126" fill="#a3174a" />
                        <path d="M0 48Q50 62 100 48V65Q50 79 0 65ZM0 84Q50 101 100 84V101Q50 118 0 101Z" fill="#ffd23f" />
                        <path d="M50 12 94 112Q82 119 66 122Z" fill="#1f0a14" opacity=".2" />
                    </g>
                    <circle cx="50" cy="14" r="13" fill="#fff" />
                    <path d="M58 4A13 13 0 0 1 44 25.500A15 15 0 0 0 58 4Z" fill="#1f0a14" opacity=".14" />
                </svg>
            </button>
        </div>
    );
}
