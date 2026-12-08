import { useEffect, useRef } from 'react';
import type { CSSProperties, ElementType, HTMLAttributes } from 'react';

/**
 * Scroll entrance: rises with opacity once as the element enters the viewport. The hidden state lives in
 * app.css under `html.js` and `prefers-reduced-motion: no-preference`, with a timed failsafe, so content
 * never stays hidden when scripts fail. `delay` (ms) staggers siblings.
 */
interface RevealProps extends HTMLAttributes<HTMLElement> {
    as?: ElementType;
    delay?: number;
    variant?: string;
}

export default function Reveal({ as: Tag = 'div', delay = 0, variant = 'rise', className = '', style, children, ...props }: RevealProps) {
    const ref = useRef<HTMLElement>(null);

    useEffect(() => {
        const el = ref.current;
        if (!el) return undefined;
        if (!('IntersectionObserver' in window)) {
            el.classList.add('is-in');
            return undefined;
        }
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    el.classList.add('is-in');
                    observer.disconnect();
                }
            },
            { rootMargin: '0px 0px -10% 0px', threshold: 0.05 },
        );
        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    return (
        <Tag ref={ref} className={`reveal reveal-${variant} ${className}`} style={{ ...style, '--reveal-delay': `${delay}ms` } as CSSProperties} {...props}>
            {children}
        </Tag>
    );
}
