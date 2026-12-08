import { useEffect, useRef } from 'react';
import type { CSSProperties, Ref } from 'react';
import type { Point3 } from './Clay';
import { Block, BRAND, ClayDefs, Cone, DARK, DEEP, Face, FIT, isometric, LIGHT, RED, RED_BLOCK, SHADE, SOFT, STEEL_BLOCK, WHITE_BLOCK, Worker } from './Clay';

const iso = isometric(22, [236, 182]);
const { project, pts, path, at } = iso;

/** The warehouse: length, width, wall height and roof rise. */
const L = 8;
const W = 3.2;
const H = 1.5;
const R = 0.7;

/** The whole land, like a base in a builder game, and the lot the warehouse stands on. */
const LAND = { x0: -3.2, x1: L + 3.6, y0: -2.6, y1: W + 2.6 };
const LOT = { x0: -1, x1: L + 1, y0: -1, y1: W + 1 };

/** The site office in the back right corner; its front-left wall is cut away so the work inside shows. */
const OFFICE = { x: L + 1.3, y: -2.15, dx: 2, dy: 1.5, dz: 1.15 };

const BAYS = Array.from({ length: L }, (_, i) => i);
const SEAMS = Array.from({ length: L * 2 - 1 }, (_, i) => (i + 1) * 0.5);
const STAKES = [[-0.6, -0.6], [L + 0.6, -0.6], [L + 0.6, W + 0.6], [-0.6, W + 0.6]];

/** Every group that belongs to one stage, and the stage it belongs to. */
const STAGE_GROUPS: [PartName, number][] = [['w0', 0], ['w0b', 0], ['w3', 3], ['w3b', 3]];

type PartName = 'ghost' | 'blocks' | 'built' | 'roof' | 'crane' | 'w0' | 'w0b' | 'w3' | 'w3b';

/** The floor plan pinned on the office wall: point (u, v) on the sheet, u along the wall, v up. */
const onSheet = (u: number, v: number) => project(OFFICE.x + 0.3 + 1.4 * u, OFFICE.y + 0.02, 0.5 + 0.5 * v);
/** Camera per stage: the point to centre on and the zoom. Design and budget have their own indoor scenes. */
const CAMERA: { at: Point3; zoom: number }[] = [
    { at: [(LAND.x0 + LAND.x1) / 2, (LAND.y0 + LAND.y1) / 2, 0], zoom: 1 },
    { at: [(LAND.x0 + LAND.x1) / 2, (LAND.y0 + LAND.y1) / 2, 0], zoom: 1 },
    { at: [(LAND.x0 + LAND.x1) / 2, (LAND.y0 + LAND.y1) / 2, 0], zoom: 1 },
    { at: [(LAND.x0 + LAND.x1) / 2, (LAND.y0 + LAND.y1) / 2, 0.8], zoom: 1 },
];
const VIEW_CENTER = [280, 210] as const;

const smooth = (value: number, from: number, to: number) => {
    const t = Math.min(Math.max((value - from) / (to - from), 0), 1);
    return t * t * (3 - 2 * t);
};

/**
 * The part of the site that never changes: soft shadow, clay sides, tiled top, the lot and two cones. It lives in its
 * own SVG with its own layer, so the browser paints it once and never again while workers and cranes move above it.
 */
function Land({ className, worldRef }: { className: string; worldRef: Ref<SVGGElement> }) {
    return (
        <svg viewBox="0 0 560 420" preserveAspectRatio="xMidYMid meet" aria-hidden="true" className={`pointer-events-none ${className}`} style={{ willChange: 'transform' }}>
            <ClayDefs />
            <g ref={worldRef}>
                {/* The land: soft shadow, clay sides, tiled top */}
                <polygon points={pts([[LAND.x0 + 0.3, LAND.y0 + 0.9, -0.6], [LAND.x1 + 0.9, LAND.y0 + 0.9, -0.6], [LAND.x1 + 0.9, LAND.y1 + 1.1, -0.6], [LAND.x0 + 0.3, LAND.y1 + 1.1, -0.6]])} fill={DARK} opacity="0.06" stroke={DARK} strokeOpacity="0.04" strokeWidth="24" strokeLinejoin="round" />
                <Face points={pts([[LAND.x0, LAND.y1, 0], [LAND.x1, LAND.y1, 0], [LAND.x1, LAND.y1, -0.5], [LAND.x0, LAND.y1, -0.5]])} fill="url(#clay-side)" stroke={SHADE} width={9} />
                <Face points={pts([[LAND.x1, LAND.y0, 0], [LAND.x1, LAND.y1, 0], [LAND.x1, LAND.y1, -0.5], [LAND.x1, LAND.y0, -0.5]])} fill="#BCCBE3" width={9} />
                <Face points={pts([[LAND.x0, LAND.y0, 0], [LAND.x1, LAND.y0, 0], [LAND.x1, LAND.y1, 0], [LAND.x0, LAND.y1, 0]])} fill="url(#clay-top)" stroke={SOFT} width={9} />
                <g stroke={SHADE} strokeOpacity="0.25" strokeWidth="1">
                    {Array.from({ length: Math.floor(LAND.x1 - LAND.x0) - 1 }, (_, i) => LAND.x0 + 1 + i).map((x) => (
                        <path key={`x${x}`} d={path([[x, LAND.y0, 0], [x, LAND.y1, 0]])} />
                    ))}
                    {Array.from({ length: Math.floor(LAND.y1 - LAND.y0) - 1 }, (_, i) => LAND.y0 + 1 + i).map((y) => (
                        <path key={`y${y}`} d={path([[LAND.x0, y, 0], [LAND.x1, y, 0]])} />
                    ))}
                </g>
                <polyline points={pts([[LAND.x0, LAND.y0, 0.01], [LAND.x0, LAND.y1, 0.01], [LAND.x1, LAND.y1, 0.01]])} fill="none" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />

                {/* The lot */}
                <Face points={pts([[LOT.x0, LOT.y0, 0.02], [LOT.x1, LOT.y0, 0.02], [LOT.x1, LOT.y1, 0.02], [LOT.x0, LOT.y1, 0.02]])} fill={SOFT} stroke={LIGHT} width={6} />

                {[[-2.4, W + 1.8], [L + 2.7, 1.2]].map(([x, y]) => (
                    <g key={`c${x}`} transform={at(x, y, 0)}>
                        <Cone />
                    </g>
                ))}
            </g>
        </svg>
    );
}

/**
 * A clay building site in the style of a builder game: a whole tiled land with a lot, a site office, cones and a
 * fence. It grows with the stage (0 survey, 1 design in the office, 2 budget, 3 construction), eased as one
 * continuous value so changes glide. Purely decorative: no clicking or dragging. Under reduced motion the stage changes without movement.
 */
interface ConstructionStagesProps {
    stage?: number;
    className?: string;
    paused?: boolean;
}

export default function ConstructionStages({ stage = 0, className = '', paused = false }: ConstructionStagesProps) {
    const progress = useRef(stage);
    const target = useRef(stage);
    const raf = useRef(0);
    const parts = useRef<Partial<Record<PartName, SVGGElement | null>>>({});
    const world = useRef<SVGGElement>(null);
    const landWorld = useRef<SVGGElement>(null);
    const svg = useRef<SVGSVGElement>(null);

    /** Looping animations pause while the scene is off screen. */
    useEffect(() => {
        const node = svg.current;
        if (!node || !('IntersectionObserver' in window)) return undefined;
        const observer = new IntersectionObserver(([entry]) => node.classList.toggle('scene-paused', !entry.isIntersecting));
        observer.observe(node);
        return () => observer.disconnect();
    }, []);

    /** Hidden behind an indoor scene: stop every looping animation. */
    useEffect(() => {
        svg.current?.classList.toggle('scene-hidden', paused);
    }, [paused]);

    const apply = (p: number) => {
        const { ghost, blocks, built, roof, crane } = parts.current;
        if (!ghost || !blocks || !built || !roof || !crane) return;
        STAGE_GROUPS.forEach(([name, i]) => {
            const node = parts.current[name];
            if (!node) return;
            const visible = smooth(0.8 - Math.abs(p - i), 0, 0.5);
            node.style.opacity = String(visible);
            node.style.transform = `translateY(${(1 - visible) * 6}px)`;
            // Out of the render tree when hidden, so its looping animations cost nothing.
            node.style.display = visible < 0.01 ? 'none' : '';
        });
        const ghostIn = smooth(p, 0.15, 1);
        const buildIn = smooth(p, 2, 3);
        ghost.style.opacity = String(ghostIn * (1 - buildIn));
        ghost.style.transform = `scaleY(${0.04 + 0.96 * ghostIn})`;
        const budgetIn = smooth(p, 1.15, 2);
        blocks.style.opacity = String(budgetIn);
        blocks.style.transform = `translateY(${(1 - budgetIn) * -22}px)`;
        built.style.opacity = String(Math.min(buildIn * 3, 1));
        built.style.transform = `scaleY(${0.02 + 0.98 * buildIn})`;
        const roofIn = smooth(p, 2.55, 3);
        roof.style.opacity = String(roofIn);
        roof.style.transform = `translateY(${(1 - roofIn) * -30}px)`;
        const craneIn = smooth(p, 2.4, 3);
        crane.style.opacity = String(craneIn);
        crane.style.transform = `translateY(${(1 - craneIn) * 14}px)`;
    };

    useEffect(() => {
        target.current = stage;
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        cancelAnimationFrame(raf.current);
        if (reduced) {
            progress.current = stage;
            apply(stage);
            return undefined;
        }
        const step = () => {
            const gap = target.current - progress.current;
            if (Math.abs(gap) < 0.002) {
                progress.current = target.current;
                apply(progress.current);
                return;
            }
            progress.current += gap * 0.07;
            apply(progress.current);
            raf.current = requestAnimationFrame(step);
        };
        raf.current = requestAnimationFrame(step);
        return () => cancelAnimationFrame(raf.current);
    }, [stage]);

    /** Moves the world so the stage's camera point sits in the middle. */
    const place = (animate: boolean) => {
        const nodes = [world.current, landWorld.current].filter((node): node is SVGGElement => node !== null);
        if (!nodes.length) return;
        const camera = CAMERA[Math.min(Math.max(Math.round(target.current), 0), CAMERA.length - 1)];
        const [tx, ty] = project(camera.at[0], camera.at[1], camera.at[2]);
        nodes.forEach((node) => {
            node.style.transition = animate ? 'transform 900ms cubic-bezier(0.16, 1, 0.3, 1)' : 'none';
            node.style.transform = `translate(${VIEW_CENTER[0]}px, ${VIEW_CENTER[1]}px) scale(${camera.zoom}) translate(${-tx}px, ${-ty}px)`;
        });
    };

    useEffect(() => {
        place(!window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    }, [stage]);

    const bind = (name: PartName) => (node: SVGGElement | null) => {
        parts.current[name] = node;
        if (node && name === 'crane') apply(progress.current);
    };

    const layer: CSSProperties = { transformBox: 'fill-box', transformOrigin: '50% 100%', opacity: 0 };
    const hook = project(1.9, 1.3, 4.2);

    return (
        <>
        <Land className={className} worldRef={landWorld} />
        <svg
            ref={svg}
            viewBox="0 0 560 420"
            preserveAspectRatio="xMidYMid meet"
            role="img"
            aria-label="Lokasi proyek bergaya permainan: survei lokasi, desain di kantor proyek, anggaran, lalu pelaksanaan.."
            className={`pointer-events-none select-none ${className}`}
        >
            <ClayDefs />

            <g ref={world}>
                {/* Site office with the work inside on show */}
                <g>
                    <Face points={pts([[OFFICE.x, OFFICE.y, 0], [OFFICE.x + OFFICE.dx, OFFICE.y, 0], [OFFICE.x + OFFICE.dx, OFFICE.y + OFFICE.dy, 0], [OFFICE.x, OFFICE.y + OFFICE.dy, 0]])} fill="#EEF3FA" width={4} />
                    <Face points={pts([[OFFICE.x, OFFICE.y, 0], [OFFICE.x + OFFICE.dx, OFFICE.y, 0], [OFFICE.x + OFFICE.dx, OFFICE.y, OFFICE.dz], [OFFICE.x, OFFICE.y, OFFICE.dz]])} fill={SOFT} stroke={LIGHT} width={4} />
                    <Face points={pts([[OFFICE.x, OFFICE.y, 0], [OFFICE.x, OFFICE.y + OFFICE.dy, 0], [OFFICE.x, OFFICE.y + OFFICE.dy, OFFICE.dz], [OFFICE.x, OFFICE.y, OFFICE.dz]])} fill="#E6EDF7" stroke={LIGHT} width={4} />
                    <Face points={`${onSheet(0, 0)} ${onSheet(1, 0)} ${onSheet(1, 1)} ${onSheet(0, 1)}`} fill="#FFFFFF" stroke={SHADE} width={2} />
                    <Block iso={iso} x={OFFICE.x + 0.2} y={OFFICE.y + 0.2} dx={1.3} dy={0.5} dz={0.4} {...WHITE_BLOCK} width={4} />
                    <Block iso={iso} x={OFFICE.x + 1.6} y={OFFICE.y + 0.15} dx={0.3} dy={0.35} dz={0.7} {...STEEL_BLOCK} width={3} />
                    <Face points={pts([[OFFICE.x + OFFICE.dx, OFFICE.y, 0], [OFFICE.x + OFFICE.dx, OFFICE.y + OFFICE.dy, 0], [OFFICE.x + OFFICE.dx, OFFICE.y + OFFICE.dy, OFFICE.dz], [OFFICE.x + OFFICE.dx, OFFICE.y, OFFICE.dz]])} fill="url(#clay-wall-r)" stroke="#D6E0F0" width={6} />
                    <Face points={pts([[OFFICE.x + OFFICE.dx, OFFICE.y + 0.35, 0.5], [OFFICE.x + OFFICE.dx, OFFICE.y + 1.15, 0.5], [OFFICE.x + OFFICE.dx, OFFICE.y + 1.15, 0.9], [OFFICE.x + OFFICE.dx, OFFICE.y + 0.35, 0.9]])} fill={BRAND} width={3} />
                    <g>
                        <Face points={pts([[OFFICE.x - 0.08, OFFICE.y - 0.08, OFFICE.dz], [OFFICE.x + OFFICE.dx + 0.08, OFFICE.y - 0.08, OFFICE.dz], [OFFICE.x + OFFICE.dx + 0.08, OFFICE.y + OFFICE.dy + 0.08, OFFICE.dz], [OFFICE.x - 0.08, OFFICE.y + OFFICE.dy + 0.08, OFFICE.dz]])} fill="url(#clay-roof)" width={6} />
                    </g>
                    <path d={path([[OFFICE.x, OFFICE.y + OFFICE.dy, 0], [OFFICE.x, OFFICE.y + OFFICE.dy, OFFICE.dz], [OFFICE.x + OFFICE.dx, OFFICE.y + OFFICE.dy, OFFICE.dz], [OFFICE.x + OFFICE.dx, OFFICE.y + OFFICE.dy, 0]])} fill="none" stroke={SHADE} strokeWidth="5" strokeLinejoin="round" strokeLinecap="round" />
                </g>

                {/* Survey stakes */}
                {STAKES.map(([x, y]) => {
                    const [bx, by] = project(x, y, 0);
                    const [tx, ty] = project(x, y, 0.85);
                    return (
                        <g key={`s${x}${y}`}>
                            <ellipse cx={bx + 4} cy={by + 3} rx="8" ry="3" fill={DARK} opacity="0.15" />
                            <line x1={bx} y1={by} x2={tx} y2={ty} stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" />
                            <circle cx={tx} cy={ty - 2} r="7" fill="url(#clay-ball)" />
                        </g>
                    );
                })}

                {/* Stage 1 at work: a drone hovers over the lot, a surveyor sights at a levelling staff */}
                <g ref={bind('w0b')} style={{ opacity: 0, pointerEvents: 'none' }}>
                    <g transform={at(3.4, 0.7, 2.6)}>
                        <g className="drone-bob">
                            <path d="M-14 -3 L-8 0 M14 -3 L8 0" stroke={DEEP} strokeWidth="2.4" strokeLinecap="round" />
                            <ellipse cx="-15" cy="-5" rx="8" ry="2" fill={DEEP} className="rotor" style={FIT} />
                            <ellipse cx="15" cy="-5" rx="8" ry="2" fill={DEEP} className="rotor" style={{ ...FIT, animationDelay: '0.05s' }} />
                            <rect x="-10" y="-4" width="20" height="9" rx="4.5" fill="url(#clay-top)" stroke={SHADE} strokeWidth="2" />
                            <circle cx="0" cy="1" r="2.6" fill="url(#clay-ball)" />
                        </g>
                    </g>
                </g>
                <g ref={bind('w0')} style={{ opacity: 0, pointerEvents: 'none' }}>
                    <g transform={at(4, 2.3, 0)}>
                        <rect x="-2" y="-32" width="4" height="32" rx="2" fill="#FFFFFF" />
                        <rect x="-2" y="-32" width="4" height="7" rx="2" fill={RED} />
                        <rect x="-2" y="-18" width="4" height="5" fill={RED} opacity="0.85" />
                    </g>
                    <path d={`M${project(1.9, 1.3, 0)[0] + 5} ${project(1.9, 1.3, 0)[1] - 26} L${project(4, 2.3, 0)[0]} ${project(4, 2.3, 0)[1] - 27}`} fill="none" stroke={RED} strokeWidth="1.6" strokeDasharray="4 5" strokeLinecap="round" className="iso-flow" />
                    <g transform={at(1.9, 1.3, 0)}>
                        <path d="M0 -22 L-9 0 M0 -22 L9 0 M0 -22 L0 5" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" fill="none" />
                        <g className="survey-sweep" style={FIT}>
                            <rect x="-8" y="-30" width="16" height="9" rx="4.5" fill={LIGHT} stroke={SHADE} strokeWidth="2" />
                            <circle cx="7" cy="-25.5" r="3.2" fill="url(#clay-ball)" />
                        </g>
                    </g>
                    <g transform={at(0.9, 1.3, 0)}>
                        <Worker arm="survey-reach" nod />
                    </g>
                </g>

                {/* Stage 4 at work: a concrete mixer and a builder pouring concrete */}
                <g ref={bind('w3b')} style={{ opacity: 0 }}>
                    <g>
                        <g transform={at(L + 0.75, -0.1, 0)}>
                            <ellipse cx="2" cy="2" rx="16" ry="4.5" fill={DARK} opacity="0.16" />
                            <path d="M-9 0 L-4 -14 M9 0 L4 -14" stroke={DEEP} strokeWidth="4" strokeLinecap="round" />
                            <g transform="rotate(-18 0 -22)">
                                <ellipse cx="0" cy="-22" rx="13" ry="11" fill={RED} />
                                <path d="M-12 -24 Q0 -12 12 -24 L10 -12 Q0 -2 -10 -12z" fill="#B71A0F" opacity="0.5" />
                                <g className="mixer-spin" style={FIT}>
                                    <path d="M-9 -26 Q0 -16 9 -26 M-7 -20 Q0 -12 7 -20" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" fill="none" opacity="0.85" />
                                </g>
                                <path d="M10 -18 L19 -10 L14 -7 Z" fill={DEEP} />
                            </g>
                        </g>
                    </g>
                </g>
                <g ref={bind('w3')} style={{ opacity: 0, pointerEvents: 'none' }}>
                    <g transform={at(L + 0.5, W + 0.5, 0)}>
                        <rect x="22" y="-7" width="26" height="8" rx="3" fill={LIGHT} stroke={SHADE} strokeWidth="2" />
                        <rect x="24.5" y="-5.5" width="21" height="5" rx="2" fill={DEEP} className="pour-fill" style={FIT} />
                        <rect x="33" y="-26" width="3" height="20" rx="1.5" fill={DEEP} className="pour-stream" style={FIT} />
                        <Worker arm="pour-tilt">
                            <path d="M16 -31 h13 l-2 10 h-9 z" fill={SHADE} stroke={DEEP} strokeWidth="1.5" strokeLinejoin="round" />
                        </Worker>
                    </g>
                </g>

                {/* The warehouse: ghost while designed, then walls and roof */}
                <g>
                    <g ref={bind('ghost')} style={layer}>
                        <Face points={pts([[0, W, 0], [L, W, 0], [L, W, H], [0, W, H]])} fill={BRAND} opacity={0.2} width={9} />
                        <Face points={pts([[L, 0, 0], [L, W, 0], [L, W, H], [L, W / 2, H + R], [L, 0, H]])} fill={BRAND} opacity={0.14} width={9} />
                        <Face points={pts([[0, W / 2, H + R], [L, W / 2, H + R], [L, W, H], [0, W, H]])} fill={BRAND} opacity={0.3} width={9} />
                    </g>
                    <g ref={bind('built')} style={layer}>
                        <Face points={pts([[0, W, 0], [L, W, 0], [L, W, H], [0, W, H]])} fill="url(#clay-wall-l)" stroke={LIGHT} width={8} />
                        {SEAMS.map((x) => (
                            <polyline key={x} points={pts([[x, W, 0.08], [x, W, H - 0.05]])} fill="none" stroke={DEEP} strokeOpacity="0.22" strokeWidth="1" />
                        ))}
                        {BAYS.map((i) =>
                            i % 4 === 2 ? (
                                <Face key={i} points={pts([[i + 0.28, W, 0], [i + 0.72, W, 0], [i + 0.72, W, 1], [i + 0.28, W, 1]])} fill={RED} width={3} />
                            ) : (
                                <Face key={i} points={pts([[i + 0.25, W, 0.7], [i + 0.75, W, 0.7], [i + 0.75, W, 1.1], [i + 0.25, W, 1.1]])} fill={BRAND} width={3} />
                            ),
                        )}
                        <Face points={pts([[L, 0, 0], [L, W, 0], [L, W, H], [L, W / 2, H + R], [L, 0, H]])} fill="url(#clay-wall-r)" stroke="#D6E0F0" width={8} />
                        <Face points={pts([[L, 0.5, 0], [L, 2.5, 0], [L, 2.5, 1.15], [L, 0.5, 1.15]])} fill="#FFFFFF" stroke={SHADE} width={5} />
                        {[0.3, 0.6, 0.9].map((z) => (
                            <polyline key={z} points={pts([[L, 0.55, z], [L, 2.45, z]])} fill="none" stroke={DEEP} strokeOpacity="0.5" strokeWidth="1.4" />
                        ))}
                        <Face points={pts([[L, 0.45, 1.15], [L, 2.55, 1.15], [L, 2.55, 1.3], [L, 0.45, 1.3]])} fill={RED} width={3} />
                    </g>
                    <g ref={bind('roof')} style={{ opacity: 0 }}>
                        <Face points={pts([[0, 0, H], [L, 0, H], [L, W / 2, H + R], [0, W / 2, H + R]])} fill="url(#clay-roof-far)" width={7} />
                        <Face points={pts([[0, W / 2, H + R], [L, W / 2, H + R], [L, W, H], [0, W, H]])} fill="url(#clay-roof)" width={8} />
                        {SEAMS.map((x) => (
                            <polyline key={x} points={pts([[x, W / 2 + 0.05, H + R - 0.02], [x, W - 0.05, H + 0.02]])} fill="none" stroke="#FFFFFF" strokeOpacity="0.2" strokeWidth="1" />
                        ))}
                        <polyline points={pts([[0.05, W / 2, H + R + 0.03], [L - 0.05, W / 2, H + R + 0.03]])} fill="none" stroke="#FFFFFF" strokeOpacity="0.6" strokeWidth="4" strokeLinecap="round" />
                        <polyline points={pts([[-0.05, W, H], [L + 0.05, W, H]])} fill="none" stroke={SHADE} strokeWidth="4" strokeLinecap="round" />
                    </g>
                </g>
                <g ref={bind('blocks')} style={{ opacity: 0 }}>
                    <g>
                        <Block iso={iso} x={-0.95} y={W - 0.75} dx={0.55} dy={0.55} dz={0.5} {...WHITE_BLOCK} />
                        <Block iso={iso} x={-0.95} y={W - 0.15} dx={0.55} dy={0.55} dz={0.5} {...WHITE_BLOCK} />
                        <Block iso={iso} x={-0.95} y={W - 0.45} z={0.5} dx={0.55} dy={0.55} dz={0.5} {...RED_BLOCK} />
                    </g>
                </g>

                {/* Tower crane beside the lot, clear of the building */}
                <g ref={bind('crane')} style={{ opacity: 0 }}>
                    <g>
                        <Block iso={iso} x={-2.9} y={0.8} dx={1.1} dy={1.1} dz={0.28} {...STEEL_BLOCK} />
                        <Block iso={iso} x={-2.55} y={1.15} z={0.28} dx={0.4} dy={0.4} dz={3.95} {...RED_BLOCK} width={6} />
                        <Block iso={iso} x={-3.4} y={1.2} z={4.2} dx={5.9} dy={0.3} dz={0.3} {...RED_BLOCK} width={6} />
                        <Block iso={iso} x={-3.5} y={1.1} z={3.55} dx={0.6} dy={0.5} dz={0.55} {...STEEL_BLOCK} />
                        <g className="crane-lift">
                            <g className="crane-swing" style={{ transformOrigin: `${hook[0]}px ${hook[1]}px` }}>
                                <path d={path([[1.9, 1.3, 4.2], [1.9, 1.3, 3.1]])} fill="none" stroke={DARK} strokeOpacity="0.55" strokeWidth="2.5" strokeLinecap="round" />
                                <path d={`M${project(1.9, 1.3, 3.1)[0] - 9} ${project(1.9, 1.3, 3.1)[1] + 2} h18 l-3 14 h-12 z`} fill={SHADE} stroke={DEEP} strokeWidth="2" strokeLinejoin="round" />
                                <rect x={project(1.9, 1.3, 3.1)[0] - 9} y={project(1.9, 1.3, 3.1)[1] + 2} width="18" height="4" rx="2" fill={RED} />
                            </g>
                        </g>
                    </g>
                </g>
            </g>
        </svg>
        </>
    );
}
