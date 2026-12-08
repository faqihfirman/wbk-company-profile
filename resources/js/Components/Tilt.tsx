import { useEffect, useRef } from 'react';
import type { PointerEvent, ReactNode } from 'react';

/**
 * 3D tilt for a card: it leans toward the pointer in perspective, lifts slightly, and a soft highlight follows the
 * cursor. Only for fine pointers (mouse, trackpad) and never under reduced motion, so touch screens and keyboard
 * users get the plain card.
 */
export default function Tilt({ max = 7, className = '', children }: { max?: number; className?: string; children?: ReactNode }) {
    const card = useRef<HTMLDivElement>(null);
    const glare = useRef<HTMLSpanElement>(null);
    const enabled = useRef(false);

    useEffect(() => {
        enabled.current = window.matchMedia('(hover: hover) and (pointer: fine)').matches && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }, []);

    const move = (event: PointerEvent<HTMLElement>) => {
        if (!enabled.current || !card.current || !glare.current) return;
        const box = event.currentTarget.getBoundingClientRect();
        const x = (event.clientX - box.left) / box.width;
        const y = (event.clientY - box.top) / box.height;
        card.current.style.transform = `perspective(900px) rotateX(${((0.5 - y) * max * 2).toFixed(2)}deg) rotateY(${((x - 0.5) * max * 2).toFixed(2)}deg) translate3d(0, -4px, 0)`;
        glare.current.style.background = `radial-gradient(circle at ${(x * 100).toFixed(1)}% ${(y * 100).toFixed(1)}%, rgb(255 255 255 / 0.6), transparent 55%)`;
        glare.current.style.opacity = '1';
    };

    const leave = () => {
        if (!card.current || !glare.current) return;
        card.current.style.transform = '';
        glare.current.style.opacity = '0';
    };

    return (
        <div ref={card} onPointerMove={move} onPointerLeave={leave} className={`relative h-full transition-transform duration-150 ease-out will-change-transform ${className}`}>
            {children}
            <span ref={glare} aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-lg opacity-0 mix-blend-soft-light transition-opacity duration-300" />
        </div>
    );
}
