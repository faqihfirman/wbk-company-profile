import { useRef } from 'react';
import type { ReactNode } from 'react';
import usePauseOffscreen from './usePauseOffscreen';
import { Block, BRAND, ClayDefs, Room, DARK, DEEP, Face, isometric, LIGHT, RED, SHADE, SOFT, STEEL_BLOCK, WHITE_BLOCK, Worker } from './Clay';

const iso = isometric(48, [259, 140]);
const { project, pts, at } = iso;

/** Speech bubble above a head: what each person is saying is drawn as a small icon. */
function Bubble({ x, y, delay, children }: { x: number; y: number; delay: number; children?: ReactNode }) {
    return (
        <g transform={`translate(${x} ${y})`}>
            <g className="talk-pop" style={{ animationDelay: `${delay}s` }}>
                <rect x="-20" y="-22" width="40" height="26" rx="9" fill="#FFFFFF" stroke={LIGHT} strokeWidth="2" />
                <path d="M-5 4 l4 7 l3 -7 z" fill="#FFFFFF" />
                {children}
            </g>
        </g>
    );
}

/**
 * The budget stage as its own scene: a clay meeting room where three people discuss the cost estimate around a
 * table, with papers, a calculator and a laptop on it and a chart on the whiteboard. They take turns to speak.
 */
export default function BudgetMeeting({ className = '' }: { className?: string }) {
    const root = useRef<SVGSVGElement>(null);
    usePauseOffscreen(root);
    const people = {
        left: at(1.5, 1.75, 0),
        back: at(3.55, 1.25, 0),
        front: at(4.75, 3.35, 0),
    };

    return (
        <svg ref={root} viewBox="0 0 560 420" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Tiga orang berdiskusi menyusun anggaran di meja rapat" className={className}>
            <ClayDefs />

            <Room iso={iso} />

            {/* Whiteboard with a growing chart on the back wall */}
            <Face points={pts([[2.9, 0, 1.0], [5.4, 0, 1.0], [5.4, 0, 2.15], [2.9, 0, 2.15]])} fill="#FFFFFF" stroke={SHADE} width={5} />
            <g transform={at(3.15, 0, 1.15)}>
                {([[0, 18, BRAND, 0], [14, 30, RED, 0.5], [28, 24, DEEP, 1]] as const).map(([x, h, color, delay]) => (
                    <rect key={x} x={x} y={-h + x * 0.5} width="9" height={h} rx="3" fill={color} className="bar-grow" style={{ transformBox: 'fill-box', animationDelay: `${delay}s` }} />
                ))}
            </g>

            {/* People behind the table */}
            <g transform={`${people.left} scale(1.4)`}>
                <Worker hat={false} shirt={BRAND} arm="talk-arm" nod />
            </g>
            <g transform={`${people.back} scale(1.4)`}>
                <Worker hat={false} shirt={RED} arm="count-tick" nod flip>
                    <rect x="9" y="-31" width="13" height="17" rx="3" fill="#FFFFFF" stroke={SHADE} strokeWidth="2" />
                    <path d="M12 -26 h7 M12 -22 h7 M12 -18 h4" stroke={RED} strokeWidth="1.6" strokeLinecap="round" />
                </Worker>
            </g>

            {/* Table with papers, calculator and laptop */}
            <polygon points={pts([[1.9, 1.8, 0], [4.6, 1.8, 0], [4.6, 3.3, 0], [1.9, 3.3, 0]])} fill={DARK} opacity="0.08" />
            <Block iso={iso} x={1.8} y={1.6} dx={2.6} dy={1.4} dz={0.75} {...WHITE_BLOCK} width={7} />
            <Block iso={iso} x={2.1} y={1.85} z={0.75} dx={0.55} dy={0.4} dz={0.03} top="#FFFFFF" left={LIGHT} right={LIGHT} width={2} />
            <Block iso={iso} x={2.25} y={2.4} z={0.75} dx={0.5} dy={0.38} dz={0.03} top={SOFT} left={LIGHT} right={LIGHT} width={2} />
            <Block iso={iso} x={3.75} y={2.45} z={0.75} dx={0.3} dy={0.38} dz={0.08} {...STEEL_BLOCK} width={2} />
            <g transform={at(3.15, 2.05, 0.75)}>
                <path d="M-14 0 l14 -7 l14 7 l-14 7 z" fill={SHADE} />
                <rect x="-12" y="-26" width="24" height="18" rx="3" fill={DARK} />
                <rect x="-10" y="-24" width="20" height="14" rx="2" fill="#FFFFFF" />
                {([[-7, 6, BRAND], [-1, 10, RED], [5, 8, DEEP]] as const).map(([x, h, color]) => (
                    <rect key={x} x={x} y={-11 - h} width="4" height={h} rx="1.2" fill={color} />
                ))}
            </g>

            {/* Person in front of the table */}
            <g transform={`${people.front} scale(1.4)`}>
                <Worker hat={false} shirt={DEEP} arm="talk-arm" nod flip />
            </g>

            {/* They take turns to speak */}
            <Bubble x={project(1.5, 1.75, 0)[0] + 6} y={project(1.5, 1.75, 0)[1] - 74} delay={0}>
                {([[-11, 8, BRAND], [-3, 13, RED], [5, 10, DEEP]] as const).map(([x, h, color]) => (
                    <rect key={x} x={x} y={-3 - h} width="5" height={h} rx="1.5" fill={color} />
                ))}
            </Bubble>
            <Bubble x={project(3.55, 1.25, 0)[0] - 6} y={project(3.55, 1.25, 0)[1] - 74} delay={2}>
                <path d="M-7 -9 l4 5 l10 -11" fill="none" stroke={RED} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            </Bubble>
            <Bubble x={project(4.75, 3.35, 0)[0] - 6} y={project(4.75, 3.35, 0)[1] - 74} delay={4}>
                {[-8, 0, 8].map((x) => (
                    <circle key={x} cx={x} cy="-9" r="2.6" fill={BRAND} />
                ))}
            </Bubble>
        </svg>
    );
}
