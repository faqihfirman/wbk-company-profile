import { useEffect, useRef } from 'react';
import map from '../data/indonesia-dots.json';

const RIPPLE_MS = 1500;

/**
 * Indonesia drawn as a grid of dots (a dot matrix map). It reacts to the pointer in three ways: dots near the cursor
 * swell, brighten and are pushed gently aside; a click sends a ripple across the islands; and hovering the red
 * office dot opens a label. The office pulses slowly. Dots rise in as a wave from the west. Under reduced motion the
 * map is still and only the label stays interactive. `tone="dark"` draws pale dots for dark backgrounds.
 */
interface DotMapProps {
    tone?: 'light' | 'dark';
    officeLabel?: string;
    label?: string;
}

interface Ripple {
    x: number;
    y: number;
    t0: number;
}

export default function DotMap({ tone = 'light', officeLabel = 'Kantor kami di Cengkareng, Jakarta Barat', label = 'Peta Indonesia dengan titik lokasi kantor di Jakarta Barat' }: DotMapProps) {
    const wrap = useRef<HTMLDivElement>(null);
    const canvas = useRef<HTMLCanvasElement>(null);
    const tip = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const el = wrap.current;
        const cv = canvas.current;
        const tipEl = tip.current;
        const ctx = cv?.getContext('2d');
        if (!el || !cv || !tipEl || !ctx) return undefined;
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const lite = document.documentElement.dataset.lite === '1';
        const dark = tone === 'dark';
        const pointer = { x: -999, y: -999 };
        const ripples: Ripple[] = [];
        const [jc, jr] = map.jakarta;
        let cell = 10;
        let raf = 0;
        const start = performance.now();

        const resize = () => {
            const ratio = Math.min(window.devicePixelRatio || 1, lite ? 1 : 1.5);
            const width = el.clientWidth;
            cell = width / map.cols;
            cv.width = Math.round(width * ratio);
            cv.height = Math.round(cell * map.rows * ratio);
            cv.style.height = `${cell * map.rows}px`;
            ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
            tipEl.style.left = `${(jc + 0.5) * cell}px`;
            tipEl.style.top = `${(jr + 0.5) * cell}px`;
            draw(performance.now());
        };

        const draw = (now: number) => {
            ctx.clearRect(0, 0, cv.width, cv.height);
            const reach = cell * 6;
            while (ripples.length && now - ripples[0].t0 > RIPPLE_MS) ripples.shift();

            map.points.forEach(([c, r]) => {
                const x = (c + 0.5) * cell;
                const y = (r + 0.5) * cell;
                const isOffice = c === jc && r === jr;
                const grow = reduced ? 1 : Math.min(Math.max((now - start - c * 9 - r * 4) / 600, 0), 1);
                const eased = 1 - (1 - grow) ** 3;
                if (eased === 0) return;

                const dx = x - pointer.x;
                const dy = y - pointer.y;
                const dist = Math.hypot(dx, dy);
                const near = Math.max(0, 1 - dist / reach);
                const push = isOffice || dist === 0 ? 0 : (near * near * cell * 0.9) / dist;

                let wave = 0;
                ripples.forEach((ripple) => {
                    const age = (now - ripple.t0) / RIPPLE_MS;
                    const ring = age * cell * 30;
                    wave += Math.max(0, 1 - Math.abs(Math.hypot(x - ripple.x, y - ripple.y) - ring) / (cell * 5)) * (1 - age);
                });

                ctx.beginPath();
                ctx.arc(x + dx * push, y + dy * push, cell * (0.3 + near * 0.24 + wave * 0.34 + (isOffice ? 0.2 : 0)) * eased, 0, Math.PI * 2);
                const strength = Math.min(0.34 + near * 0.66 + wave * 0.5, 1);
                ctx.fillStyle = isOffice ? '#E52013' : dark ? `rgba(224, 232, 243, ${0.28 + (strength - 0.34) * 0.72})` : `rgba(0, 65, 154, ${strength})`;
                ctx.fill();
            });

            if (!reduced) {
                const t = ((now - start) % 2400) / 2400;
                ctx.beginPath();
                ctx.arc((jc + 0.5) * cell, (jr + 0.5) * cell, cell * (0.5 + t * 2.2), 0, Math.PI * 2);
                ctx.strokeStyle = `rgba(229, 32, 19, ${0.6 * (1 - t)})`;
                ctx.lineWidth = 2;
                ctx.stroke();
            }
        };

        // Full speed only while something reacts (intro wave, pointer, ripple); otherwise a slow idle pulse.
        // The loop stops entirely while the map is off screen.
        let last = 0;
        const loop = (now: number) => {
            raf = requestAnimationFrame(loop);
            const busy = pointer.x > -900 || ripples.length > 0 || now - start < 2600;
            if (!busy && now - last < (lite ? 400 : 66)) return;
            last = now;
            draw(now);
        };
        const visibility = new IntersectionObserver(([entry]) => {
            cancelAnimationFrame(raf);
            if (entry.isIntersecting && !reduced) raf = requestAnimationFrame(loop);
        });
        visibility.observe(el);

        const overOffice = () => Math.hypot(pointer.x - (jc + 0.5) * cell, pointer.y - (jr + 0.5) * cell) <= cell * 2.5;
        const syncOffice = () => {
            const hot = overOffice();
            tipEl.style.opacity = hot ? '1' : '0';
            cv.style.cursor = hot ? 'pointer' : 'crosshair';
        };

        const move = (event: Event) => {
            const { clientX, clientY } = event as PointerEvent;
            const box = cv.getBoundingClientRect();
            pointer.x = clientX - box.left;
            pointer.y = clientY - box.top;
            syncOffice();
            if (reduced) draw(performance.now());
        };
        const leave = () => {
            pointer.x = -999;
            pointer.y = -999;
            syncOffice();
            if (reduced) draw(performance.now());
        };
        const press = (event: Event) => {
            if (reduced) return;
            const { clientX, clientY } = event as PointerEvent;
            const box = cv.getBoundingClientRect();
            ripples.push({ x: clientX - box.left, y: clientY - box.top, t0: performance.now() });
        };

        cv.style.cursor = 'crosshair';
        resize();
        const observer = new ResizeObserver(resize);
        observer.observe(el);
        el.addEventListener('pointermove', move);
        el.addEventListener('pointerleave', leave);
        el.addEventListener('pointerdown', press);
        return () => {
            cancelAnimationFrame(raf);
            observer.disconnect();
            visibility.disconnect();
            el.removeEventListener('pointermove', move);
            el.removeEventListener('pointerleave', leave);
            el.removeEventListener('pointerdown', press);
        };
    }, [tone]);

    return (
        <div ref={wrap} className="relative w-full touch-manipulation">
            <canvas ref={canvas} role="img" aria-label={label} className="block w-full" />
            <div ref={tip} aria-hidden="true" className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-[calc(100%+14px)] whitespace-nowrap rounded-lg border border-brand-light bg-white px-3 py-2 text-small font-semibold text-ink shadow-lg transition-opacity duration-200" style={{ opacity: 0 }}>
                {officeLabel}
            </div>
        </div>
    );
}
