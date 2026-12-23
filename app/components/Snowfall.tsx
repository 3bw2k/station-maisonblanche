'use client';

import { useEffect, useRef } from 'react';

/**
 * Neige d'hiver, dessinée en canvas par-dessus la page (elle ne gêne ni les clics ni la lecture).
 *
 * Quatre profondeurs : une poussière lointaine et lente, des flocons ronds, quelques vrais cristaux à six
 * branches qui tournent et basculent en tombant, et deux ou trois gros flocons flous au premier plan.
 * Le même vent les pousse tous (plus fort quand ils sont proches) et le défilement de la page les décale
 * selon leur profondeur. Ils sont d'un bleu glacé : un flocon blanc serait invisible sur le fond blanc du site,
 * et ce bleu clair paraît blanc sur la photo.
 *
 * Si le système demande moins d'animations : trois fois moins de flocons, deux fois plus lents, sans vent.
 */

interface Flake {
    layer: number;
    x: number;
    y: number;
    size: number; // diamètre affiché
    fall: number; // px/s
    sway: number; // amplitude du balancement, px/s
    phase: number;
    freq: number;
    angle: number;
    spin: number; // rad/s
    alpha: number;
    sprite: HTMLCanvasElement;
}

/** [surface d'écran par flocon, mini, maxi] puis [profondeur : prise au vent et au défilement] */
const LAYERS = [
    { per: 7500, min: 40, max: 190, depth: 0.3 }, // poussière lointaine
    { per: 16000, min: 20, max: 85, depth: 0.65 }, // flocons ronds
    { per: 58000, min: 8, max: 24, depth: 1 }, // cristaux
    { per: 380000, min: 2, max: 4, depth: 1.5 }, // premier plan flou
] as const;

const rand = (a: number, b: number) => a + Math.random() * (b - a);

function canvasOf(size: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = size;
    return [canvas, canvas.getContext('2d')!];
}

/** Disque doux ; `soft` étale le bord (premier plan, hors de la mise au point). */
function dot(soft: boolean): HTMLCanvasElement {
    const [canvas, ctx] = canvasOf(64);
    const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    // Cœur plein (et non blanc) : sur le fond blanc du site, un centre blanc ferait une bulle creuse
    if (soft) {
        g.addColorStop(0, 'rgba(186,208,243,0.9)');
        g.addColorStop(0.4, 'rgba(186,208,243,0.65)');
        g.addColorStop(1, 'rgba(186,208,243,0)');
    } else {
        g.addColorStop(0, 'rgba(202,220,248,1)');
        g.addColorStop(0.35, 'rgba(182,206,243,1)');
        g.addColorStop(0.68, 'rgba(164,192,236,0.9)');
        g.addColorStop(1, 'rgba(164,192,236,0)');
    }
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 64, 64);
    return canvas;
}

/** Cristal à six branches : toutes identiques, avec des rameaux à 60°, comme un vrai flocon. */
function crystal(barbs: [number, number][], tip: number): HTMLCanvasElement {
    const size = 128;
    const [canvas, ctx] = canvasOf(size);
    const R = size / 2 - 6;
    const arms = new Path2D();
    for (let k = 0; k < 6; k++) {
        const a = (k * Math.PI) / 3;
        const at = (d: number, off = 0, len = 0): [number, number] => [
            size / 2 + Math.cos(a) * d + Math.cos(a + off) * len,
            size / 2 + Math.sin(a) * d + Math.sin(a + off) * len,
        ];
        arms.moveTo(size / 2, size / 2);
        arms.lineTo(...at(R));
        for (const [position, length] of barbs) {
            for (const side of [-1, 1]) {
                arms.moveTo(...at(R * position));
                arms.lineTo(...at(R * position, (side * Math.PI) / 3, R * length));
            }
        }
        if (tip) {
            arms.moveTo(...at(R * (1 - tip)));
            arms.lineTo(...at(R));
            arms.arc(...at(R), 2.5, 0, Math.PI * 2);
        }
    }
    // petit hexagone central
    for (let k = 0; k <= 6; k++) {
        const a = (k * Math.PI) / 3;
        const point: [number, number] = [size / 2 + Math.cos(a) * R * 0.22, size / 2 + Math.sin(a) * R * 0.22];
        if (k) arms.lineTo(...point);
        else arms.moveTo(...point);
    }
    ctx.lineCap = ctx.lineJoin = 'round';
    ctx.shadowColor = 'rgba(150,186,240,0.9)'; // halo très court, qui adoucit le trait
    ctx.shadowBlur = 4;
    ctx.strokeStyle = '#93b5ea';
    ctx.lineWidth = 7;
    ctx.stroke(arms);
    return canvas;
}

export default function Snowfall() {
    const ref = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = ref.current;
        const ctx = canvas?.getContext('2d');
        if (!canvas || !ctx) return;

        const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
        const round = dot(false);
        const blurred = dot(true);
        const crystals = [
            crystal([[0.45, 0.3], [0.7, 0.2]], 0),
            crystal([[0.55, 0.38]], 0.2),
            crystal([[0.35, 0.18], [0.58, 0.28], [0.8, 0.14]], 0),
            crystal([[0.66, 0.26]], 0),
        ];

        let width = 0;
        let height = 0;
        let flakes: Flake[] = [];
        let frameId = 0;
        let last = performance.now();
        const born = last;
        let lastScroll = window.scrollY;

        const make = (layer: number, y: number): Flake => ({
            layer,
            x: rand(0, width),
            y,
            size: [rand(2.5, 4.5), rand(5.5, 9.5), rand(14, 30), rand(24, 44)][layer],
            fall: [rand(16, 30), rand(30, 52), rand(28, 48), rand(62, 90)][layer],
            sway: [rand(3, 9), rand(8, 18), rand(14, 30), rand(10, 22)][layer],
            phase: rand(0, Math.PI * 2),
            freq: rand(0.4, 1.2),
            angle: rand(0, Math.PI * 2),
            spin: rand(0.15, 0.55) * (Math.random() < 0.5 ? -1 : 1),
            alpha: [rand(0.6, 0.95), rand(0.8, 1), rand(0.8, 1), rand(0.35, 0.6)][layer],
            sprite: layer === 2 ? crystals[Math.floor(Math.random() * crystals.length)] : layer === 3 ? blurred : round,
        });

        const setup = () => {
            width = window.innerWidth;
            height = window.innerHeight;
            // 1,5 suffit à des flocons doux, et fait presque moitié moins de pixels à redessiner qu'à 2
            const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
            canvas.width = Math.round(width * ratio);
            canvas.height = Math.round(height * ratio);
            ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
            const share = calm.matches ? 0.35 : 1;
            flakes = LAYERS.flatMap(({ per, min, max }, layer) => {
                const count = Math.round(Math.min(max, Math.max(min, (width * height) / per)) * share);
                return Array.from({ length: count }, () => make(layer, rand(0, height)));
            });
        };

        const frame = (now: number) => {
            frameId = requestAnimationFrame(frame);
            // 30 images par seconde suffisent à une chute lente, et ménagent la batterie des téléphones
            if (now - last < 1000 / 30 - 4) return;
            const dt = Math.min(0.05, Math.max(0, (now - last) / 1000));
            last = now;
            const t = now / 1000;
            const quiet = calm.matches;
            // Vent : quelques ondes lentes superposées, pour des rafales jamais tout à fait identiques
            const wind = quiet ? 0 : 11 * Math.sin(t * 0.09) + 7 * Math.sin(t * 0.23 + 1.7) + 3 * Math.sin(t * 0.61);
            const scrolled = quiet ? 0 : Math.max(-140, Math.min(140, window.scrollY - lastScroll));
            lastScroll = window.scrollY;
            const fadeIn = Math.min(1, (now - born) / 1800);
            const speed = quiet ? 0.5 : 1;

            ctx.clearRect(0, 0, width, height);
            for (const flake of flakes) {
                const { depth } = LAYERS[flake.layer];
                flake.phase += flake.freq * dt * speed;
                flake.angle += flake.spin * dt * speed;
                flake.x += (wind * depth + Math.cos(flake.phase) * flake.sway * speed) * dt;
                flake.y += flake.fall * dt * speed - scrolled * depth * 0.22;

                const margin = flake.size;
                if (flake.y > height + margin) {
                    flake.y = -margin;
                    flake.x = rand(0, width);
                } else if (flake.y < -margin) flake.y = height + margin;
                if (flake.x > width + margin) flake.x = -margin;
                else if (flake.x < -margin) flake.x = width + margin;

                ctx.globalAlpha = flake.alpha * fadeIn;
                const half = flake.size / 2;
                if (flake.layer === 2) {
                    // Le cristal tourne sur lui-même et bascule : il s'amincit, puis se montre de face
                    ctx.save();
                    ctx.translate(flake.x, flake.y);
                    ctx.rotate(flake.angle);
                    if (!quiet) ctx.scale(0.35 + 0.65 * Math.abs(Math.cos(flake.phase * 0.8)), 1);
                    ctx.drawImage(flake.sprite, -half, -half, flake.size, flake.size);
                    ctx.restore();
                } else {
                    ctx.drawImage(flake.sprite, flake.x - half, flake.y - half, flake.size, flake.size);
                }
            }
            ctx.globalAlpha = 1;
        };

        setup();
        frameId = requestAnimationFrame(frame);

        // Sur téléphone, la barre d'adresse change la hauteur en défilant : on ne redistribue que si la largeur change.
        const onResize = () => {
            if (window.innerWidth !== width || Math.abs(window.innerHeight - height) > 160) setup();
        };
        window.addEventListener('resize', onResize);
        calm.addEventListener('change', setup);
        return () => {
            cancelAnimationFrame(frameId);
            window.removeEventListener('resize', onResize);
            calm.removeEventListener('change', setup);
        };
    }, []);

    return <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 z-30 h-full w-full" />;
}
