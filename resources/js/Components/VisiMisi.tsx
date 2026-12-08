import { useEffect, useRef, useState } from 'react';
import DashedFrame from './DashedFrame';
import Highlight from './Highlight';
import Reveal from './Reveal';

interface VisiMisiProps {
    headline?: string | null;
    rest?: string | null;
    misi: string[];
    /** Key phrases of the vision that are set in bold blue. */
    highlight?: string[];
}

/** Scroll distance, in screen heights, that one mission card takes on phones. */
const SCREENS_PER_CARD = 0.45;

/**
 * Vision and missions in one dashed frame. From tablet up the missions are a numbered list beside the vision. On
 * phones the whole frame pins to the screen while the page scrolls and the mission cards slide sideways, driven by the
 * vertical scroll like the history timeline; the vision stays in view and the frame stays compact. When the last card
 * is in place the page carries on.
 */
export default function VisiMisi({ headline, rest, misi, highlight = [] }: VisiMisiProps) {
    const track = useRef<HTMLDivElement>(null);
    const pin = useRef<HTMLDivElement>(null);
    const window_ = useRef<HTMLDivElement>(null);
    const strip = useRef<HTMLOListElement>(null);
    const [active, setActive] = useState(0);

    useEffect(() => {
        const box = track.current;
        const sticky = pin.current;
        const view = window_.current;
        const row = strip.current;
        if (!box || !sticky || !view || !row) return undefined;

        const phone = window.matchMedia('(max-width: 767.98px)');
        let frame = 0;

        const size = () => {
            box.style.height = phone.matches ? `${sticky.offsetHeight + (misi.length - 1) * SCREENS_PER_CARD * window.innerHeight}px` : '';
        };
        const update = () => {
            frame = 0;
            if (!phone.matches) {
                row.style.transform = '';
                return;
            }
            const { top, height } = box.getBoundingClientRect();
            const travel = Math.max(height - sticky.offsetHeight, 1);
            const progress = Math.min(Math.max(-top / travel, 0), 1);
            const distance = Math.max(row.scrollWidth - view.clientWidth, 0);
            row.style.transform = `translate3d(${-progress * distance}px, 0, 0)`;
            const index = Math.round(progress * (misi.length - 1));
            setActive((current) => (current === index ? current : index));
        };
        const onScroll = () => {
            if (!frame) frame = requestAnimationFrame(update);
        };
        const onResize = () => {
            size();
            onScroll();
        };

        size();
        update();
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', onResize);

        return () => {
            window.removeEventListener('scroll', onScroll);
            window.removeEventListener('resize', onResize);
            cancelAnimationFrame(frame);
            box.style.height = '';
        };
    }, [misi.length]);

    return (
        <div ref={track} className="container-wbk">
            <div ref={pin} className="sticky top-20 md:static">
                <DashedFrame>
                    <div className="grid lg:grid-cols-12">
                        <div className="p-5 md:p-8 lg:col-span-5 lg:p-12">
                            <Reveal>
                                <h2 className="text-h2">Visi dan Misi</h2>
                            </Reveal>
                            {headline && (
                                <Reveal delay={100} className="mt-4 md:mt-8">
                                    <p className="text-balance text-subhead font-normal text-ink">
                                        <Highlight text={headline} phrases={highlight} />
                                    </p>
                                    {rest && <p className="mt-4 max-w-prose text-muted">{rest}</p>}
                                </Reveal>
                            )}
                        </div>

                        <div ref={window_} className="min-w-0 overflow-hidden border-t border-dashed border-brand-light py-4 md:hidden">
                            <ol ref={strip} className="flex w-max gap-8 px-5 will-change-transform">
                                {misi.map((item, index) => (
                                    <li key={item} className="w-[15rem]">
                                        <span className="text-small font-semibold tabular-nums text-brand/40">0{index + 1}</span>
                                        <p className="mt-2 text-body font-semibold text-ink">{item}</p>
                                    </li>
                                ))}
                            </ol>
                            <div className="mt-4 flex gap-1.5 px-5" aria-hidden="true">
                                {misi.map((item, index) => (
                                    <span key={item} className={`h-0.5 flex-1 rounded-full transition-colors duration-300 ${index <= active ? 'bg-accent' : 'bg-brand-light'}`} />
                                ))}
                            </div>
                        </div>

                        <ol className="hidden border-t border-dashed border-brand-light md:block lg:col-span-7 lg:border-l lg:border-t-0">
                            {misi.map((item, i) => (
                                <Reveal as="li" key={item} delay={120 + i * 80} className="group relative overflow-hidden border-b border-dashed border-brand-light p-6 transition-colors duration-300 last:border-b-0 hover:bg-soft lg:px-10">
                                    <span aria-hidden="true" className="pointer-events-none absolute -bottom-12 left-1/3 h-24 w-1/2 rounded-full bg-accent/10 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />
                                    <div className="relative flex items-center gap-6">
                                        <span className="w-8 shrink-0 text-center text-small font-semibold tabular-nums text-brand/40 transition-colors duration-200 group-hover:text-accent">0{i + 1}</span>
                                        <p className="text-card text-ink">{item}</p>
                                    </div>
                                </Reveal>
                            ))}
                        </ol>
                    </div>
                </DashedFrame>
            </div>
        </div>
    );
}
