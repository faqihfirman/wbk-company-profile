import { useRef } from 'react';
import usePauseOffscreen from './usePauseOffscreen';
import { Block, BRAND, ClayDefs, DARK, DEEP, Face, isometric, LIGHT, RED, Room, SHADE, SOFT, STEEL_BLOCK, WHITE_BLOCK, Worker } from './Clay';

const iso = isometric(48, [259, 140]);
const { project, pts, at } = iso;

/** The tilted drawing board: point (u, v) on it, u along its width, v up the slope. */
const BOARD = { x0: 1.7, x1: 4.3, yLow: 3.05, yHigh: 2.15, zLow: 0.95, zHigh: 1.55 };
const onBoard = (u: number, v: number) => project(BOARD.x0 + (BOARD.x1 - BOARD.x0) * u, BOARD.yLow + (BOARD.yHigh - BOARD.yLow) * v, BOARD.zLow + (BOARD.zHigh - BOARD.zLow) * v);
const boardPts = (list: [number, number][]) => list.map(([u, v]) => onBoard(u, v).map((n) => n.toFixed(1)).join(',')).join(' ');
const boardPath = (list: [number, number][]) => `M${list.map(([u, v]) => onBoard(u, v).map((n) => n.toFixed(1)).join(' ')).join(' L')}`;

/** Floor plan of a warehouse, drawn line by line on the board. */
const PLAN: [[number, number][], string, number][] = [
    [[[0.1, 0.2], [0.9, 0.2], [0.9, 0.78], [0.1, 0.78], [0.1, 0.2]], BRAND, 2],
    [[[0.3, 0.2], [0.3, 0.78]], BRAND, 1.4],
    [[[0.5, 0.2], [0.5, 0.78]], BRAND, 1.4],
    [[[0.7, 0.2], [0.7, 0.78]], BRAND, 1.4],
    [[[0.1, 0.49], [0.3, 0.49]], BRAND, 1.2],
    [[[0.1, 0.9], [0.9, 0.9]], RED, 1.4],
    [[[0.1, 0.85], [0.1, 0.95]], RED, 1.4],
    [[[0.9, 0.85], [0.9, 0.95]], RED, 1.4],
];

/**
 * The design stage as its own scene: an architect's studio with a tilted drafting table where the plan of the
 * warehouse draws itself, a desk lamp, sheets pinned to the wall and a scale model on a side table.
 */
export default function DesignStudio({ className = '' }) {
    const root = useRef(null);
    usePauseOffscreen(root);
    return (
        <svg ref={root} viewBox="0 0 560 420" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Arsitek menggambar denah gudang di meja gambar" className={className}>
            <ClayDefs />
            <Room iso={iso} />

            {/* Sheets pinned on the back wall */}
            {[[1.0, 1.25], [2.4, 1.15]].map(([x, z], i) => (
                <g key={x}>
                    <Face points={pts([[x, 0, z], [x + 1.1, 0, z], [x + 1.1, 0, z + 0.8], [x, 0, z + 0.8]])} fill="#FFFFFF" stroke={SHADE} width={3} />
                    <path d={`M${project(x + 0.15, 0, z + 0.55).join(' ')} L${project(x + 0.9, 0, z + 0.55).join(' ')} M${project(x + 0.15, 0, z + 0.35).join(' ')} L${project(x + 0.7, 0, z + 0.35).join(' ')}`} stroke={i ? RED : BRAND} strokeWidth="1.6" strokeLinecap="round" opacity="0.6" />
                    <circle cx={project(x + 0.55, 0, z + 0.8)[0]} cy={project(x + 0.55, 0, z + 0.8)[1]} r="3" fill="url(#clay-ball)" />
                </g>
            ))}

            {/* Side table with a scale model of the warehouse */}
            <Block iso={iso} x={4.3} y={0.35} dx={1.3} dy={0.9} dz={0.7} {...WHITE_BLOCK} width={6} />
            <Block iso={iso} x={4.45} y={0.55} z={0.7} dx={1.0} dy={0.45} dz={0.25} top="#FFFFFF" left={SOFT} right="#D6E0F0" width={3} />
            <Face points={pts([[4.4, 0.5, 0.95], [5.5, 0.5, 0.95], [5.5, 0.775, 1.12], [4.4, 0.775, 1.12]])} fill="#0A3478" width={3} />
            <Face points={pts([[4.4, 0.775, 1.12], [5.5, 0.775, 1.12], [5.5, 1.05, 0.95], [4.4, 1.05, 0.95]])} fill="url(#clay-roof)" width={3} />

            {/* Drafting table: legs, tilted board, the plan drawing itself */}
            <polygon points={pts([[1.8, 2.2, 0], [4.4, 2.2, 0], [4.4, 3.2, 0], [1.8, 3.2, 0]])} fill={DARK} opacity="0.08" />
            {[2.0, 3.9].map((x) => (
                <Block key={x} iso={iso} x={x} y={2.45} dx={0.14} dy={0.14} dz={1.05} {...STEEL_BLOCK} width={3} />
            ))}
            <Block iso={iso} x={1.9} y={2.45} z={0.3} dx={2.25} dy={0.12} dz={0.1} {...STEEL_BLOCK} width={3} />
            <Face points={boardPts([[0, 0], [1, 0], [1, 1], [0, 1]])} fill="#FFFFFF" stroke={LIGHT} width={9} />
            <path d={boardPath([[0, 0], [1, 0]])} stroke={DEEP} strokeWidth="5" strokeLinecap="round" />
            {PLAN.map(([line, color, width], i) => (
                <path key={i} d={boardPath(line)} pathLength="1" fill="none" stroke={color} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" className="plan-draw" style={{ animationDelay: `${i * 0.3}s`, strokeDasharray: 1 }} />
            ))}

            {/* Desk lamp clamped to the board, with a soft pool of light */}
            <polygon points={`${onBoard(0.93, 1.35).join(',')} ${boardPts([[0.55, 0.15], [1, 0.15], [1, 0.95]])}`} fill="#FFFFFF" opacity="0.55" />
            <path d={`M${onBoard(1, 1).join(' ')} l10 -34 l-18 -10`} fill="none" stroke={DEEP} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            <path d={`M${onBoard(1, 1)[0] - 16} ${onBoard(1, 1)[1] - 50} l14 6 l-10 10 z`} fill="url(#clay-ball)" />

            {/* The architect, drawing */}
            <g transform={`${at(2.9, 3.75, 0)} scale(1.4)`}>
                <Worker hat={false} shirt={BRAND} arm="draw-stroke" nod flip>
                    <rect x="14" y="-26" width="3" height="9" rx="1.5" fill={RED} transform="rotate(25 15 -22)" />
                </Worker>
            </g>
        </svg>
    );
}
