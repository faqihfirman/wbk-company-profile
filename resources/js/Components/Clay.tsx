/**
 * Shared pieces for the clay-style isometric illustrations (Beranda services, Tentang statement).
 * Clay look = every face is filled, then stroked again in a fat rounded line of the same colour, so corners look
 * pressed out of soft clay; light comes from the top left through gentle gradients; shadows are soft and blurred.
 */

import type { CSSProperties, ReactNode } from 'react';

export type Point3 = [number, number, number];

export const BRAND = '#00419A';
export const DARK = '#002455';
export const LIGHT = '#E0E8F3';
export const SOFT = '#F4F8FF';
export const RED = '#E52013';
export const SHADE = '#C7D4E8';
export const DEEP = '#9FB3D4';

export const FIT: CSSProperties = { transformBox: 'fill-box' };

/**
 * Isometric projection helpers for one drawing: x runs right-down, y runs left-down, z runs up.
 *
 * @param {number} scale  pixels per unit
 * @param {[number, number]} origin  screen position of (0, 0, 0)
 */
export function isometric(scale: number, origin: [number, number]) {
    const project = (x: number, y: number, z: number): [number, number] => [origin[0] + (x - y) * 0.866 * scale, origin[1] + (x + y) * 0.5 * scale - z * scale];
    const pts = (list: Point3[]): string => list.map(([x, y, z]) => project(x, y, z).map((n) => n.toFixed(1)).join(',')).join(' ');
    const path = (list: Point3[]): string => `M${list.map(([x, y, z]) => project(x, y, z).map((n) => n.toFixed(1)).join(' ')).join(' L')}`;
    const at = (x: number, y: number, z: number): string => `translate(${project(x, y, z).map((n) => n.toFixed(1)).join(' ')})`;
    return { project, pts, path, at };
}

export type Iso = ReturnType<typeof isometric>;

/** One clay face. */
interface FaceProps {
    points: string;
    fill: string;
    stroke?: string;
    width?: number;
    opacity?: number;
}

export function Face({ points, fill, stroke = fill, width = 7, opacity = 1 }: FaceProps) {
    return <polygon points={points} fill={fill} stroke={stroke} strokeWidth={width} strokeLinejoin="round" opacity={opacity} />;
}

/** A clay box with its three visible faces: top, front-left (y + dy plane) and front-right (x + dx plane). */
interface BlockProps {
    iso: Iso;
    x: number;
    y: number;
    z?: number;
    dx: number;
    dy: number;
    dz: number;
    top: string;
    left: string;
    right: string;
    width?: number;
}

export function Block({ iso, x, y, z = 0, dx, dy, dz, top, left, right, width = 5 }: BlockProps) {
    const { pts } = iso;
    return (
        <g>
            <Face points={pts([[x, y + dy, z], [x + dx, y + dy, z], [x + dx, y + dy, z + dz], [x, y + dy, z + dz]])} fill={left} width={width} />
            <Face points={pts([[x + dx, y, z], [x + dx, y + dy, z], [x + dx, y + dy, z + dz], [x + dx, y, z + dz]])} fill={right} width={width} />
            <Face points={pts([[x, y, z + dz], [x + dx, y, z + dz], [x + dx, y + dy, z + dz], [x, y + dy, z + dz]])} fill={top} width={width} />
        </g>
    );
}

/** Ready-made colour sets for blocks. */
export const WHITE_BLOCK = { top: '#FFFFFF', left: LIGHT, right: SHADE };
export const RED_BLOCK = { top: '#FF7A6E', left: RED, right: '#B71A0F' };
export const STEEL_BLOCK = { top: LIGHT, left: SHADE, right: DEEP };

/** Gradients and the shadow blur used by every clay drawing. Ids are shared, so the drawings stay identical. */
export function ClayDefs() {
    return (
        <defs>
            <linearGradient id="clay-top" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#FFFFFF" />
                <stop offset="1" stopColor={LIGHT} />
            </linearGradient>
            <linearGradient id="clay-side" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor={LIGHT} />
                <stop offset="1" stopColor={SHADE} />
            </linearGradient>
            <linearGradient id="clay-wall-l" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#FFFFFF" />
                <stop offset="1" stopColor={LIGHT} />
            </linearGradient>
            <linearGradient id="clay-wall-r" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor={SOFT} />
                <stop offset="1" stopColor="#CFDAEC" />
            </linearGradient>
            <linearGradient id="clay-roof" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#2F6BC9" />
                <stop offset="1" stopColor={BRAND} />
            </linearGradient>
            <linearGradient id="clay-roof-far" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor={BRAND} />
                <stop offset="1" stopColor="#0A3478" />
            </linearGradient>
            <radialGradient id="clay-head" cx="35%" cy="30%" r="75%">
                <stop offset="0" stopColor="#FFFFFF" />
                <stop offset="1" stopColor={SHADE} />
            </radialGradient>
            <radialGradient id="clay-ball" cx="35%" cy="30%" r="70%">
                <stop offset="0" stopColor="#FF7A6E" />
                <stop offset="0.55" stopColor={RED} />
                <stop offset="1" stopColor="#B71A0F" />
            </radialGradient>
        </defs>
    );
}

/**
 * A little clay worker, feet at (0, 0) in screen space. `arm` is the CSS animation of the working arm, `children` is
 * the tool in the hand, `nod` makes the body bob gently. `hat` gives a red hard hat; without it the figure has hair
 * and `shirt` sets the body colour, for office scenes.
 */
interface WorkerProps {
    arm?: string;
    nod?: boolean;
    hat?: boolean;
    shirt?: string;
    flip?: boolean;
    children?: ReactNode;
}

export function Worker({ arm, nod = false, hat = true, shirt = BRAND, flip = false, children }: WorkerProps) {
    return (
        <g>
            <ellipse cx="2" cy="1" rx="10" ry="3" fill={DARK} opacity="0.16" />
            <g className={nod ? 'worker-nod' : undefined} transform={flip ? 'scale(-1 1)' : undefined}>
                <rect x="-5.5" y="-11" width="4.5" height="11" rx="2.2" fill={DEEP} />
                <rect x="1" y="-11" width="4.5" height="11" rx="2.2" fill={SHADE} />
                <rect x="-6.5" y="-27" width="13" height="19" rx="6" fill={shirt} />
                {hat && <rect x="-6.5" y="-20" width="13" height="3" fill="#FFFFFF" opacity="0.75" />}
                <circle cx="0" cy="-34" r="7" fill="url(#clay-head)" />
                {hat ? (
                    <>
                        <path d="M-7.5 -35 a7.5 7.5 0 0 1 15 0 z" fill="url(#clay-ball)" />
                        <rect x="-8.5" y="-36" width="17" height="2.6" rx="1.3" fill="#B71A0F" />
                    </>
                ) : (
                    <path d="M-7.2 -34 a7.2 7.2 0 0 1 14.4 0 q-3 -2.5 -7.2 -2 q-4.6 0.4 -7.2 2 z" fill={DARK} />
                )}
                <g style={{ ...FIT, transformOrigin: '0% 50%' }} className={arm}>
                    <rect x="3" y="-25" width="12" height="5" rx="2.5" fill={shirt} />
                    <circle cx="15.5" cy="-22.5" r="3" fill="url(#clay-head)" />
                    {children}
                </g>
            </g>
        </g>
    );
}

/** A red and white traffic cone, base at (0, 0) in screen space. */
export function Cone() {
    return (
        <g>
            <ellipse cx="1" cy="1" rx="8" ry="2.6" fill={DARK} opacity="0.16" />
            <rect x="-8" y="-3" width="16" height="4" rx="2" fill="#B71A0F" />
            <path d="M-5 -3 L-1.5 -19 Q0 -21 1.5 -19 L5 -3 Z" fill="url(#clay-ball)" />
            <path d="M-3.6 -9 L3.6 -9 L3 -12.5 L-3 -12.5 Z" fill="#FFFFFF" />
        </g>
    );
}

/**
 * A clay room 6 by 5 units with two walls, open towards the viewer like a doll's house, and a window on the side
 * wall. Used by the indoor stage scenes.
 */
export function Room({ iso }: { iso: Iso }) {
    const { pts } = iso;
    return (
        <g>
            <polygon points={pts([[0.3, 0.4, -0.4], [6.6, 0.4, -0.4], [6.6, 5.6, -0.4], [0.3, 5.6, -0.4]])} fill={DARK} opacity="0.06" stroke={DARK} strokeOpacity="0.04" strokeWidth="24" strokeLinejoin="round" />
            <Face points={pts([[0, 5, 0], [6, 5, 0], [6, 5, -0.35], [0, 5, -0.35]])} fill="url(#clay-side)" stroke={SHADE} width={8} />
            <Face points={pts([[6, 0, 0], [6, 5, 0], [6, 5, -0.35], [6, 0, -0.35]])} fill="#BCCBE3" width={8} />
            <Face points={pts([[0, 0, 0], [6, 0, 0], [6, 5, 0], [0, 5, 0]])} fill="url(#clay-top)" stroke={SOFT} width={8} />
            <Face points={pts([[0, 0, 0], [6, 0, 0], [6, 0, 2.6], [0, 0, 2.6]])} fill={SOFT} stroke={LIGHT} width={7} />
            <Face points={pts([[0, 0, 0], [0, 5, 0], [0, 5, 2.6], [0, 0, 2.6]])} fill="#E6EDF7" stroke={LIGHT} width={7} />
            <Face points={pts([[0, 1.3, 1.1], [0, 3.1, 1.1], [0, 3.1, 2.05], [0, 1.3, 2.05]])} fill={BRAND} stroke="#2F6BC9" width={5} />
            <polyline points={pts([[0, 2.2, 1.1], [0, 2.2, 2.05]])} fill="none" stroke="#FFFFFF" strokeOpacity="0.5" strokeWidth="2" />
        </g>
    );
}
