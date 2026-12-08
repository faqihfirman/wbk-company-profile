import { useEffect, useRef } from 'react';
import type { CSSProperties } from 'react';

const plain = (word: string) => word.toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');

/**
 * Flags the words that belong to one of the key phrases, so they can be tinted brand blue.
 */
function markKeyWords(words: string[], phrases: string[]): boolean[] {
    const flags = words.map(() => false);
    const normalised = words.map(plain);

    phrases.forEach((phrase) => {
        const target = phrase.split(/\s+/).map(plain);
        for (let start = 0; start + target.length <= words.length; start += 1) {
            if (target.every((word, offset) => normalised[start + offset] === word)) {
                target.forEach((_, offset) => {
                    flags[start + offset] = true;
                });
            }
        }
    });

    return flags;
}

/**
 * A statement whose words rise into place and go from faint to full ink as it scrolls through the screen.
 * Locked to the scrollbar. Words in `highlight` phrases end in brand blue. Reduced motion shows the final state.
 */
interface InkFillProps {
    text: string;
    highlight?: string[];
    className?: string;
    style?: CSSProperties;
}

export default function InkFill({ text, highlight = [], className = '', style }: InkFillProps) {
    const ref = useRef<HTMLParagraphElement>(null);
    const words = text.split(/\s+/);
    const keyWords = markKeyWords(words, highlight);

    useEffect(() => {
        const el = ref.current;
        if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            el?.style.setProperty('--p', '1');
            return undefined;
        }
        let frame = 0;
        const update = () => {
            frame = 0;
            const { top } = el.getBoundingClientRect();
            const vh = window.innerHeight;
            el.style.setProperty('--p', String(Math.min(Math.max((vh * 0.85 - top) / (vh * 0.55), 0), 1)));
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
        <p ref={ref} className={className} style={{ ...style, '--p': 1, '--n': words.length } as CSSProperties}>
            {words.map((word, i) => (
                <span key={`${word}-${i}`}>
                    <span
                        className={`inline-block will-change-transform ${keyWords[i] ? 'font-bold text-brand' : ''}`}
                        style={{
                            opacity: 'clamp(0.25, calc(var(--p) * var(--n) - var(--i) + 0.25), 1)',
                            transform: 'translate3d(0, calc((1 - clamp(0, calc(var(--p) * var(--n) - var(--i) + 0.25), 1)) * 0.45em), 0)',
                            '--i': i,
                        } as CSSProperties}
                    >
                        {word}
                    </span>{' '}
                </span>
            ))}
        </p>
    );
}
