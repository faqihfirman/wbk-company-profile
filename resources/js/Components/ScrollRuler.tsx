import { useEffect, useRef } from 'react';

/**
 * A measuring tape along the left edge: ticks every 10px, a longer one every 50px, and a red marker that slides
 * down as the page scrolls. Decorative, desktop only. Reduced motion leaves the marker at the top.
 */
export default function ScrollRuler() {
    const marker = useRef<HTMLSpanElement>(null);

    useEffect(() => {
        const el = marker.current;
        if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
        let frame = 0;
        const update = () => {
            frame = 0;
            const max = document.documentElement.scrollHeight - window.innerHeight;
            const p = max > 0 ? Math.min(Math.max(window.scrollY / max, 0), 1) : 0;
            el.style.transform = `translate3d(0, ${p * (el.parentElement?.clientHeight ?? 0)}px, 0)`;
        };
        const onScroll = () => {
            if (!frame) frame = requestAnimationFrame(update);
        };
        update();
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', onScroll);
        return () => {
            window.removeEventListener('scroll', onScroll);
            window.removeEventListener('resize', onScroll);
            cancelAnimationFrame(frame);
        };
    }, []);

    return (
        <div aria-hidden="true" className="pointer-events-none fixed bottom-24 left-5 top-28 z-30 hidden w-5 xl:block">
            <div className="absolute inset-y-0 left-0 w-1.5 opacity-40" style={{ backgroundImage: 'repeating-linear-gradient(to bottom, #00419A 0 1px, transparent 1px 10px)' }} />
            <div className="absolute inset-y-0 left-0 w-3.5 opacity-60" style={{ backgroundImage: 'repeating-linear-gradient(to bottom, #00419A 0 1px, transparent 1px 50px)' }} />
            <span ref={marker} className="absolute left-0 top-0 block h-0.5 w-5 bg-accent will-change-transform" />
        </div>
    );
}
