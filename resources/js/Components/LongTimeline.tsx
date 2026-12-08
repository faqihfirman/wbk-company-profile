import { useEffect, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import DashedFrame from './DashedFrame';

/** Degrees between two milestones on the drum. */
const STEP = 24;

/**
 * The company history as a pinned scroll story. On large screens the whole dashed frame stays fixed in the viewport
 * while the page scrolls through it: the left cell (heading, story, the date in view in a red to blue gradient) never
 * moves, and only the milestones on the right turn: they sit on a vertical drum like the numerals of an analog dial, the
 * current one faces front and the next ones come round from below while the previous ones turn away behind it. A red to blue rail with faded ends runs down the
 * divider; a notch per milestone rides it level with its text and the current one is ringed in red. On small screens it is a plain stacked list. Text only, transforms only.
 */
export interface TimelineItem {
    when: string;
    title: string;
    text: string;
}

interface LongTimelineProps {
    title: string;
    story?: string | null;
    items: TimelineItem[];
}

export default function LongTimeline({ title, story, items }: LongTimelineProps) {
    const count = items.length;
    const track = useRef<HTMLDivElement>(null);
    const sticky = useRef<HTMLDivElement>(null);
    const list = useRef<HTMLOListElement>(null);
    const dots = useRef<HTMLDivElement>(null);
    const [active, setActive] = useState(0);

    useEffect(() => {
        const box = track.current;
        const pin = sticky.current;
        const drum = list.current;
        const marks = dots.current ? ([...dots.current.children] as HTMLElement[]) : [];
        if (!box || !pin || !drum) return undefined;

        const rows = [...drum.children] as HTMLElement[];
        let frame = 0;
        let radius = 0;

        /** Places every milestone on the drum: each one turned STEP degrees further round and pushed out to the rim. */
        const arrange = () => {
            radius = (drum.clientHeight * 0.34) / Math.sin(STEP * (Math.PI / 180));
            rows.forEach((row, i) => {
                row.style.transform = `rotateX(${-i * STEP}deg) translateZ(${radius}px)`;
            });
        };

        const update = () => {
            frame = 0;
            const { top, height } = box.getBoundingClientRect();
            const travel = Math.max(height - pin.offsetHeight, 1);
            const p = Math.min(Math.max(-top / travel, 0), 1) * (count - 1);
            drum.style.transform = `translateZ(${-radius}px) rotateX(${p * STEP}deg)`;
            // The notches ride the divider on the same arc as the drum, so each one sits level with its milestone.
            marks.forEach((mark, i) => {
                const angle = (i - p) * STEP * (Math.PI / 180);
                mark.style.transform = `translate(-50%, calc(-50% + ${Math.sin(angle) * radius}px))`;
                mark.style.opacity = String(Math.max(1 - Math.abs(i - p) * 0.6, 0));
            });
            rows.forEach((row, i) => {
                const gap = Math.abs(i - p);
                row.style.opacity = String(Math.max(1 - gap * 0.62, 0));
                row.style.visibility = gap > 1.6 ? 'hidden' : 'visible';
            });
            setActive((current) => (current === Math.round(p) ? current : Math.round(p)));
        };
        const onScroll = () => {
            if (!frame) frame = requestAnimationFrame(update);
        };
        const onResize = () => {
            arrange();
            onScroll();
        };

        arrange();
        update();
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', onResize);
        return () => {
            window.removeEventListener('scroll', onScroll);
            window.removeEventListener('resize', onResize);
            cancelAnimationFrame(frame);
        };
    }, [count]);

    const last = active === count - 1;

    return (
        <div className="container-wbk">
            <div ref={track} className="h-[var(--track-phone)] md:h-[var(--track)]" style={{ '--track': `${count * 75 + 25}vh`, '--track-phone': `${count * 50 + 25}vh` } as CSSProperties}>
                <div ref={sticky} className="sticky top-[max(5rem,calc((100svh-40rem)/2))] h-[min(40rem,calc(100svh-6rem))] md:top-24 md:h-[calc(100svh-7rem)]">
                    <DashedFrame className="h-full">
                        <div className="relative h-full overflow-clip">
                            <span aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 size-96 rounded-full" style={{ background: 'radial-gradient(circle, rgba(229,32,19,0.09), transparent 68%)' }} />
                            <span aria-hidden="true" className="pointer-events-none absolute -bottom-32 -left-24 size-[28rem] rounded-full" style={{ background: 'radial-gradient(circle, rgba(0,65,154,0.1), transparent 68%)' }} />

                            <div className="relative grid h-full grid-rows-[auto_minmax(0,1fr)] md:grid-cols-12 md:grid-rows-none">
                                <div className="flex flex-col justify-center p-5 md:col-span-5 md:p-8 lg:p-10">
                                    <h2 className="text-h3 md:text-h2">{title}</h2>
                                    {story && <p className="mt-2 max-w-prose whitespace-pre-line text-small text-muted md:mt-4 md:text-body">{story}</p>}
                                    <p key={active} className={`rise mt-3 bg-clip-text pb-1 text-date text-transparent md:mt-8 ${last ? 'bg-linear-to-r from-accent to-brand' : 'bg-linear-to-r from-brand to-accent'}`}>
                                        {items[active].when}
                                    </p>
                                </div>

                                <div className="relative border-t border-dashed border-brand-light md:col-span-7 md:border-t-0">
                                    <span aria-hidden="true" className="absolute -left-px top-0 hidden h-full w-0.5 md:block" style={{ background: 'linear-gradient(to bottom, transparent, #E52013 28%, #00419A 72%, transparent)' }} />
                                    <div ref={dots} aria-hidden="true" className="pointer-events-none absolute left-0 top-0 hidden h-full md:block">
                                        {items.map((item, i) => (
                                            <span
                                                key={item.when}
                                                className={`absolute left-0 top-1/2 z-10 rounded-full border-2 bg-white transition-[width,height,border-color,box-shadow] duration-300 ${i === active ? 'size-4 border-accent shadow-[0_0_0_6px_rgba(229,32,19,0.14)]' : 'size-3 border-brand'}`}
                                            />
                                        ))}
                                    </div>

                                    <div className="absolute inset-0 overflow-clip [perspective:1500px]">
                                        <ol ref={list} className="relative h-full [transform-style:preserve-3d]">
                                            {items.map((item, i) => {
                                                const edge = i === 0 || i === count - 1;
                                                return (
                                                    <li key={item.when} className="absolute inset-x-0 top-[33%] flex h-[34%] items-center px-5 [backface-visibility:hidden] md:top-[35%] md:h-[30%] md:px-10 lg:px-14">
                                                        <div>
                                                            <h3 className={`text-card md:text-h3 ${edge ? 'md:text-h2' : ''}`}>{item.title}</h3>
                                                            <p className={`mt-1 max-w-prose text-small text-muted md:mt-3 md:text-body ${edge ? 'md:text-lead' : ''}`}>{item.text}</p>
                                                        </div>
                                                    </li>
                                                );
                                            })}
                                        </ol>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </DashedFrame>
                </div>
            </div>
        </div>
    );
}
