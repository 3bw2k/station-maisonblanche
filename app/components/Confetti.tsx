'use client';

import { useEffect, useRef } from 'react';

/**
 * Confettis du réveillon, à la place de la neige : une salve part du chapeau à l'arrivée sur l'accueil (et à
 * chaque clic dessus), puis quelques papiers continuent de tomber. Rien ne gêne ni les clics ni la lecture.
 * Si le système demande moins d'animations : aucun confetti, le chapeau reste.
 */

const COLORS = ['#a3174a', '#ffc21f', '#f97316', '#1f2a63', '#ffc21f', '#f97316'];

interface Piece {
    x: number;
    y: number;
    vx: number;
    vy: number;
    w: number;
    h: number;
    round: boolean;
    color: string;
    fall: number; // vitesse de chute une fois freiné, px/s
    angle: number;
    spin: number; // rad/s
    tilt: number;
    flip: number; // rad/s
    sway: number;
    /** Papier d'ambiance : il revient en haut quand il sort de l'écran. */
    loops: boolean;
}

const rand = (a: number, b: number) => a + Math.random() * (b - a);

export default function Confetti() {
    const ref = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = ref.current;
        const ctx = canvas?.getContext('2d');
        if (!canvas || !ctx || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

        let width = 0;
        let height = 0;
        let pieces: Piece[] = [];
        let frameId = 0;
        let last = performance.now();
        let lastScroll = window.scrollY;

        const make = (x: number, y: number, vx: number, vy: number, loops: boolean): Piece => {
            const round = Math.random() < 0.25;
            const size = rand(7, 11);
            return {
                x, y, vx, vy, loops, round,
                w: size,
                h: round ? size : size * rand(0.45, 1.5),
                color: COLORS[Math.floor(Math.random() * COLORS.length)],
                fall: loops ? rand(38, 70) : rand(95, 190),
                angle: rand(0, Math.PI * 2),
                spin: rand(-2.2, 2.2),
                tilt: rand(0, Math.PI * 2),
                flip: rand(2.5, 6),
                sway: rand(12, 34),
            };
        };

        const setup = () => {
            width = window.innerWidth;
            height = window.innerHeight;
            const ratio = Math.min(window.devicePixelRatio || 1, 2);
            canvas.width = Math.round(width * ratio);
            canvas.height = Math.round(height * ratio);
            ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
            const count = Math.round(Math.min(30, Math.max(9, (width * height) / 42000)));
            // Ils entrent par le haut, étalés sur une dizaine de secondes, pendant que la salve retombe.
            pieces = [
                ...pieces.filter((p) => !p.loops),
                ...Array.from({ length: count }, () => make(rand(0, width), rand(-height, -10), 0, 40, true)),
            ];
        };

        const burst = (hat: Element) => {
            const box = hat.getBoundingClientRect();
            if (!box.width || box.bottom < 0 || box.top > height) return;
            const count = width < 640 ? 90 : 170;
            // En largeur plus qu'en hauteur : la barre du haut cacherait la salve.
            const reach = Math.min(1700, width * 1.5);
            const lift = Math.min(620, Math.max(260, box.top * 2.2));
            for (let i = 0; i < count && pieces.length < 600; i++) {
                pieces.push(make(box.left + box.width / 2, box.top + 6, rand(-1, 1) * reach, -rand(0.05, 1) * lift, false));
            }
        };

        const frame = (now: number) => {
            frameId = requestAnimationFrame(frame);
            const dt = Math.min(0.04, Math.max(0, (now - last) / 1000));
            last = now;
            const scrolled = window.scrollY - lastScroll;
            lastScroll = window.scrollY;
            const drag = Math.exp(-2.3 * dt);

            ctx.clearRect(0, 0, width, height);
            pieces = pieces.filter((p) => p.loops || p.y < height + 20);
            for (const p of pieces) {
                p.angle += p.spin * dt;
                p.tilt += p.flip * dt;
                // L'air freine le papier : il part vite, puis descend en flottant.
                p.vx *= drag;
                p.vy = p.fall + (p.vy - p.fall) * drag;
                p.x += (p.vx + Math.sin(p.tilt * 0.5) * p.sway) * dt;
                p.y += p.vy * dt - scrolled * (p.loops ? 0.25 : 1);
                if (p.loops && p.y > height + 20) {
                    p.y = -20;
                    p.x = rand(0, width);
                }

                const face = Math.cos(p.tilt);
                ctx.save();
                ctx.translate(p.x, p.y);
                ctx.rotate(p.angle);
                ctx.scale(1, Math.max(0.12, Math.abs(face)));
                ctx.fillStyle = p.color;
                ctx.beginPath();
                if (p.round) ctx.arc(0, 0, p.w / 2, 0, Math.PI * 2);
                else ctx.rect(-p.w / 2, -p.h / 2, p.w, p.h);
                ctx.fill();
                // Le dos du papier est dans l'ombre
                if (face < 0) {
                    ctx.fillStyle = 'rgba(0,0,0,0.12)';
                    ctx.fill();
                }
                ctx.restore();
            }
        };

        setup();
        frameId = requestAnimationFrame(frame);

        const hat = document.querySelector('[data-confetti]');
        const first = hat ? setTimeout(() => burst(hat), 900) : undefined;
        const onClick = (event: MouseEvent) => {
            const clicked = (event.target as Element).closest?.('[data-confetti]');
            if (clicked) burst(clicked);
        };
        // Sur téléphone, la barre d'adresse change la hauteur en défilant : on ne redistribue que si la largeur change.
        const onResize = () => {
            if (window.innerWidth !== width || Math.abs(window.innerHeight - height) > 160) setup();
        };
        document.addEventListener('click', onClick);
        window.addEventListener('resize', onResize);
        return () => {
            cancelAnimationFrame(frameId);
            clearTimeout(first);
            document.removeEventListener('click', onClick);
            window.removeEventListener('resize', onResize);
        };
    }, []);

    return <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 z-30 h-full w-full" />;
}
