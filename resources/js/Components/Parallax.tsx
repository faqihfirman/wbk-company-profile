import { useEffect, useRef } from 'react';
import type { ReactNode } from 'react';

/** Drifts its content down slowly while the page scrolls past it. `speed` is a fraction of the scroll distance. */
export default function Parallax({ speed = 0.12, className = '', children }: { speed?: number; className?: string; children?: ReactNode }) {
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const el = ref.current;
        if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

        let frame = 0;
        const update = () => {
            frame = 0;
            const limit = (el.parentElement?.clientHeight ?? 0) * 0.08;
            el.style.transform = `translate3d(0, ${Math.min(window.scrollY * speed, limit)}px, 0)`;
        };
        const onScroll = () => {
            if (!frame) frame = requestAnimationFrame(update);
        };
        update();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => {
            window.removeEventListener('scroll', onScroll);
            cancelAnimationFrame(frame);
        };
    }, [speed]);

    return (
        <div ref={ref} className={`will-change-transform ${className}`}>
            {children}
        </div>
    );
}
