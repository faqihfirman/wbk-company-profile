import { useEffect } from 'react';
import type { RefObject } from 'react';

/**
 * Pauses every CSS animation inside the referenced element while it is off screen (adds `scene-paused`).
 * Looping SVG scenes keep repainting otherwise, even when nobody can see them.
 */
export default function usePauseOffscreen(ref: RefObject<Element | null>): void {
    useEffect(() => {
        const node = ref.current;
        if (!node || !('IntersectionObserver' in window)) return undefined;
        const observer = new IntersectionObserver(([entry]) => node.classList.toggle('scene-paused', !entry.isIntersecting));
        observer.observe(node);
        return () => observer.disconnect();
    }, [ref]);
}
