import { useEffect, useRef } from 'react';

const RIPPLE_MS = 1500;

/**
 * A shape drawn as a dot matrix, the same language as the Indonesia map. By default the K of the WB-K logo, sampled
 * from the logo image; pass `text` to draw lettering instead (the footer "WBK"). Set `dark` for pale dots on a dark
 * background (`keepRed` keeps the red parts of a logo red), `inline` to place it in the flow instead of absolutely, and `hostTag` for the element whose pointer
 * movement drives it. They rise in as a wave, shimmer very slightly, and react to the pointer anywhere over the
 * header: dots near it swell, brighten and step aside, and a click sends a ripple through the letter. Place inside a
 * `relative overflow-hidden` section. Still under reduced motion (no shimmer, ripple or push).
 */
interface DotKProps {
    className?: string;
    src?: string;
    text?: string | null;
    cols?: number;
    dark?: boolean;
    keepRed?: boolean;
    inline?: boolean;
    hostTag?: string;
}

interface Ripple {
    x: number;
    y: number;
    t0: number;
}

export default function DotK({ className = '', src = '/images/logo-wbk-k.png', text = null, cols = 44, dark = false, keepRed = false, inline = false, hostTag = 'section' }: DotKProps) {
    const wrap = useRef<HTMLDivElement>(null);
    const canvas = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const el = wrap.current;
        const cv = canvas.current;
        const ctx = cv?.getContext('2d');
        if (!el || !cv || !ctx) return undefined;
        const host: Element = el.closest(hostTag) ?? el;
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const lite = document.documentElement.dataset.lite === '1';
        const pointer = { x: -999, y: -999 };
        const ripples: Ripple[] = [];
        const start = performance.now();
        let points: [number, number, boolean][] = [];
        let rows = 1;
        let cell = 8;
        let raf = 0;
        let alive = true;

        const draw = (now: number) => {
            ctx.clearRect(0, 0, cv.width, cv.height);
            const reach = cell * 9;
            while (ripples.length && now - ripples[0].t0 > RIPPLE_MS) ripples.shift();

            points.forEach(([c, r, red]) => {
                const grow = reduced ? 1 : Math.min(Math.max((now - start - c * 14 - r * 8) / 700, 0), 1);
                const eased = 1 - (1 - grow) ** 3;
                if (eased === 0) return;

                const x = (c + 0.5) * cell;
                const y = (r + 0.5) * cell;
                const dx = x - pointer.x;
                const dy = y - pointer.y;
                const dist = Math.hypot(dx, dy);
                const near = Math.max(0, 1 - dist / reach);
                const push = dist === 0 ? 0 : (near * near * cell * 1.4) / dist;

                let wave = 0;
                ripples.forEach((ripple) => {
                    const age = (now - ripple.t0) / RIPPLE_MS;
                    wave += Math.max(0, 1 - Math.abs(Math.hypot(x - ripple.x, y - ripple.y) - age * cell * 34) / (cell * 5)) * (1 - age);
                });

                const shimmer = reduced ? 0 : Math.sin(now / 900 + c * 0.35 + r * 0.25) * 0.05;
                ctx.beginPath();
                ctx.arc(x + dx * push, y + dy * push, cell * (0.32 + shimmer + near * 0.26 + wave * 0.36) * eased, 0, Math.PI * 2);
                const strength = Math.min(0.3 + near * 0.7 + wave * 0.5, 1);
                ctx.fillStyle = keepRed && red ? `rgba(229, 32, 19, ${Math.min(strength + 0.1, 1)})` : dark ? `rgba(224, 232, 243, ${strength * 0.9})` : `rgba(0, 65, 154, ${strength})`;
                ctx.fill();
            });
        };

        const resize = () => {
            const ratio = Math.min(window.devicePixelRatio || 1, lite ? 1 : 1.5);
            const width = el.clientWidth;
            cell = width / cols;
            cv.width = Math.round(width * ratio);
            cv.height = Math.round(cell * rows * ratio);
            cv.style.height = `${cell * rows}px`;
            ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
            draw(performance.now());
        };

        // Full speed only while something reacts (intro wave, pointer, ripple); otherwise a slow idle shimmer.
        // The loop stops entirely while the canvas is off screen.
        let onScreen = true;
        let last = 0;
        const loop = (now: number) => {
            raf = requestAnimationFrame(loop);
            const busy = pointer.x > -900 || ripples.length > 0 || now - start < 2200;
            if (!busy && now - last < (lite ? 400 : 80)) return;
            last = now;
            draw(now);
        };
        const visibility = new IntersectionObserver(([entry]) => {
            onScreen = entry.isIntersecting;
            cancelAnimationFrame(raf);
            if (onScreen && !reduced && points.length) raf = requestAnimationFrame(loop);
        });
        visibility.observe(el);

        const move = (event: Event) => {
            const { clientX, clientY } = event as PointerEvent;
            const box = cv.getBoundingClientRect();
            pointer.x = clientX - box.left;
            pointer.y = clientY - box.top;
            if (reduced) draw(performance.now());
        };
        const leave = () => {
            pointer.x = -999;
            pointer.y = -999;
            if (reduced) draw(performance.now());
        };
        const press = (event: Event) => {
            if (reduced) return;
            const { clientX, clientY } = event as PointerEvent;
            const box = cv.getBoundingClientRect();
            ripples.push({ x: clientX - box.left, y: clientY - box.top, t0: performance.now() });
        };

        const finish = (rowCount: number, sampleCtx: CanvasRenderingContext2D) => {
            if (!alive) return;
            rows = rowCount;
            const { data } = sampleCtx.getImageData(0, 0, cols, rows);
            points = [];
            for (let r = 0; r < rows; r += 1) {
                for (let c = 0; c < cols; c += 1) {
                    const i = (r * cols + c) * 4;
                    const [red, green, blue, alpha] = [data[i], data[i + 1], data[i + 2], data[i + 3]];
                    const background = red > 235 && green > 235 && blue > 235;
                    if (alpha > 110 && !background) points.push([c, r, red > 170 && green < 120 && blue < 120]);
                }
            }
            resize();
            if (!reduced && onScreen) raf = requestAnimationFrame(loop);
        };

        if (text) {
            document.fonts.load('700 100px Poppins').finally(() => {
                const probe = document.createElement('canvas').getContext('2d');
                if (!probe) return;
                probe.font = '700 100px Poppins, sans-serif';
                const fontPx = ((cols * 0.96) / probe.measureText(text).width) * 100;
                const rowCount = Math.round(fontPx * 0.95);
                const sample = document.createElement('canvas');
                sample.width = cols;
                sample.height = rowCount;
                const sampleCtx = sample.getContext('2d', { willReadFrequently: true });
                if (!sampleCtx) return;
                sampleCtx.font = `700 ${fontPx}px Poppins, sans-serif`;
                sampleCtx.textAlign = 'center';
                sampleCtx.textBaseline = 'middle';
                sampleCtx.fillText(text, cols / 2, rowCount / 2 + fontPx * 0.04);
                finish(rowCount, sampleCtx);
            });
        } else {
            const image = new Image();
            image.onload = () => {
                const rowCount = Math.round((cols * image.naturalHeight) / image.naturalWidth);
                const sample = document.createElement('canvas');
                sample.width = cols;
                sample.height = rowCount;
                const sampleCtx = sample.getContext('2d', { willReadFrequently: true });
                if (!sampleCtx) return;
                sampleCtx.drawImage(image, 0, 0, cols, rowCount);
                finish(rowCount, sampleCtx);
            };
            image.src = src;
        }

        const observer = new ResizeObserver(resize);
        observer.observe(el);
        host.addEventListener('pointermove', move);
        host.addEventListener('pointerleave', leave);
        host.addEventListener('pointerdown', press);
        return () => {
            alive = false;
            cancelAnimationFrame(raf);
            observer.disconnect();
            visibility.disconnect();
            host.removeEventListener('pointermove', move);
            host.removeEventListener('pointerleave', leave);
            host.removeEventListener('pointerdown', press);
        };
    }, [cols, dark, hostTag, keepRed, src, text]);

    return (
        <div ref={wrap} aria-hidden="true" className={`pointer-events-none ${inline ? 'w-full' : 'absolute right-[6%] top-1/2 w-[300px] -translate-y-1/2 lg:w-[380px]'} ${className}`}
            style={inline ? undefined : { WebkitMaskImage: 'linear-gradient(to bottom, #000 55%, transparent 92%)', maskImage: 'linear-gradient(to bottom, #000 55%, transparent 92%)' }}
        >
            <canvas ref={canvas} className="block w-full" />
        </div>
    );
}
