import { useRef } from 'react';
import usePauseOffscreen from './usePauseOffscreen';
import { Block, BRAND, ClayDefs, Cone, DARK, DEEP, Face, isometric, LIGHT, RED, RED_BLOCK, SHADE, SOFT, STEEL_BLOCK, WHITE_BLOCK, Worker } from './Clay';

const iso = isometric(46, [335, 92]);
const { project, pts, at } = iso;

const L = 6;
const W = 3.4;
const H = 1.7;
const R = 0.75;

const SEAMS = Array.from({ length: L * 2 - 1 }, (_, i) => (i + 1) * 0.5);

const CHIPS = [
    { label: 'Gedung Industri', x: 10, y: 300, anchor: project(1.5, W, 1.0), side: 'right', delay: 0 },
    { label: 'Perkantoran', x: 580, y: 40, anchor: project(L + 0.9, 2.9, 2.5), side: 'left', delay: 1.2 },
    { label: 'Sipil Jalan', x: 580, y: 450, anchor: project(5.6, W + 1.85, 0.1), side: 'left', delay: 2.4 },
];
const chipWidth = (label: string) => label.length * 8.4 + 40;

/**
 * Clay isometric site for the About statement: a warehouse with a standing seam roof and rolling door, an office annex,
 * a service road with a truck, on a soft clay slab. Three labels point at the parts they name. The site floats gently,
 * the truck drives and the dashes flow; all of it stops under reduced motion.
 */
export default function IsoWarehouse({ className = '' }: { className?: string }) {
    const root = useRef<SVGSVGElement>(null);
    usePauseOffscreen(root);
    return (
        <svg ref={root} viewBox="0 0 760 520" role="img" aria-label="Ilustrasi kawasan industri dengan gudang baja, kantor, dan jalan akses" className={className}>
            <ClayDefs />
            <defs>
                <radialGradient id="iso-glow" cx="50%" cy="50%" r="52%">
                    <stop offset="0" stopColor={RED} stopOpacity="0.08" />
                    <stop offset="0.5" stopColor={BRAND} stopOpacity="0.06" />
                    <stop offset="1" stopColor={BRAND} stopOpacity="0" />
                </radialGradient>
            </defs>
            <rect width="760" height="520" fill="url(#iso-glow)" />

            <g className="iso-float">
                {/* Clay slab with a soft shadow */}
                <polygon points={pts([[-1.1, -0.6, -0.5], [L + 2.6, -0.6, -0.5], [L + 2.6, W + 2.9, -0.5], [-1.1, W + 2.9, -0.5]])} fill={DARK} opacity="0.06" stroke={DARK} strokeOpacity="0.04" strokeWidth="26" strokeLinejoin="round" />
                <Face points={pts([[-1.4, W + 2.5, 0], [L + 2.3, W + 2.5, 0], [L + 2.3, W + 2.5, -0.4], [-1.4, W + 2.5, -0.4]])} fill="url(#clay-side)" stroke={SHADE} width={9} />
                <Face points={pts([[L + 2.3, -1, 0], [L + 2.3, W + 2.5, 0], [L + 2.3, W + 2.5, -0.4], [L + 2.3, -1, -0.4]])} fill="#BCCBE3" width={9} />
                <Face points={pts([[-1.4, -1, 0], [L + 2.3, -1, 0], [L + 2.3, W + 2.5, 0], [-1.4, W + 2.5, 0]])} fill="url(#clay-top)" stroke={SOFT} width={9} />

                {/* Service road along the front */}
                <Face points={pts([[-1.2, W + 1.2, 0.02], [L + 2.1, W + 1.2, 0.02], [L + 2.1, W + 2.3, 0.02], [-1.2, W + 2.3, 0.02]])} fill={LIGHT} stroke={SHADE} width={5} />
                <polyline points={pts([[-1.0, W + 1.75, 0.03], [L + 1.9, W + 1.75, 0.03]])} className="iso-flow" fill="none" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" strokeDasharray="10 9" />

                {/* Warehouse: far roof, walls, near roof */}
                <Face points={pts([[0, 0, H], [L, 0, H], [L, W / 2, H + R], [0, W / 2, H + R]])} fill="url(#clay-roof-far)" width={7} />
                <Face points={pts([[0, W, 0], [L, W, 0], [L, W, H], [0, W, H]])} fill="url(#clay-wall-l)" stroke={LIGHT} width={8} />
                {SEAMS.map((x) => (
                    <polyline key={`w${x}`} points={pts([[x, W, 0.08], [x, W, H - 0.05]])} fill="none" stroke={DEEP} strokeOpacity="0.2" strokeWidth="1" />
                ))}
                {[0, 1, 2, 3, 4, 5].map((i) =>
                    i === 2 ? (
                        <Face key={i} points={pts([[i + 0.3, W, 0], [i + 0.7, W, 0], [i + 0.7, W, 1.05], [i + 0.3, W, 1.05]])} fill={RED} width={3} />
                    ) : (
                        <Face key={i} points={pts([[i + 0.25, W, 0.75], [i + 0.75, W, 0.75], [i + 0.75, W, 1.2], [i + 0.25, W, 1.2]])} fill={BRAND} width={3} />
                    ),
                )}
                <Face points={pts([[L, 0, 0], [L, W, 0], [L, W, H], [L, W / 2, H + R], [L, 0, H]])} fill="url(#clay-wall-r)" stroke="#D6E0F0" width={8} />
                <Face points={pts([[L, 0.35, 0], [L, 1.7, 0], [L, 1.7, 1.25], [L, 0.35, 1.25]])} fill="#FFFFFF" stroke={SHADE} width={5} />
                {[0.35, 0.7, 1.0].map((z) => (
                    <polyline key={z} points={pts([[L, 0.4, z], [L, 1.65, z]])} fill="none" stroke={DEEP} strokeOpacity="0.5" strokeWidth="1.4" />
                ))}
                <Face points={pts([[L, 0.3, 1.25], [L, 1.75, 1.25], [L, 1.75, 1.42], [L, 0.3, 1.42]])} fill={RED} width={3} />
                <Face points={pts([[0, W / 2, H + R], [L, W / 2, H + R], [L, W, H], [0, W, H]])} fill="url(#clay-roof)" width={8} />
                {SEAMS.map((x) => (
                    <polyline key={`r${x}`} points={pts([[x, W / 2 + 0.05, H + R - 0.02], [x, W - 0.05, H + 0.02]])} fill="none" stroke="#FFFFFF" strokeOpacity="0.22" strokeWidth="1" />
                ))}
                <polyline points={pts([[0.05, W / 2, H + R + 0.03], [L - 0.05, W / 2, H + R + 0.03]])} fill="none" stroke="#FFFFFF" strokeOpacity="0.6" strokeWidth="4" strokeLinecap="round" />
                <polyline points={pts([[-0.05, W, H], [L + 0.05, W, H]])} fill="none" stroke={SHADE} strokeWidth="4" strokeLinecap="round" />

                {/* Office annex */}
                <Block iso={iso} x={L + 0.15} y={1.9} dx={1.7} dy={1.5} dz={2.3} {...WHITE_BLOCK} width={7} />
                <Face points={pts([[L + 0.15, W, 2.05], [L + 1.85, W, 2.05], [L + 1.85, W, 2.3], [L + 0.15, W, 2.3]])} fill={RED} width={3} />
                {[0.4, 1.25].map((z) => (
                    <Face key={z} points={pts([[L + 0.35, W, z], [L + 1.65, W, z], [L + 1.65, W, z + 0.55], [L + 0.35, W, z + 0.55]])} fill={BRAND} width={3} />
                ))}
                {[0.4, 1.25].map((z) => (
                    <Face key={`s${z}`} points={pts([[L + 1.85, 2.2, z], [L + 1.85, 3.1, z], [L + 1.85, 3.1, z + 0.55], [L + 1.85, 2.2, z + 0.55]])} fill={BRAND} width={3} />
                ))}
                <Block iso={iso} x={L + 0.55} y={2.25} z={2.3} dx={0.5} dy={0.45} dz={0.25} {...STEEL_BLOCK} width={4} />

                {/* Flag on the office roof */}
                <g transform={at(L + 1.55, 2.2, 2.3)}>
                    <rect x="-1.5" y="-40" width="3" height="40" rx="1.5" fill={DEEP} />
                    <path d="M1.5 -40 q10 -4 20 0 q-10 4 -20 9 z" fill="url(#clay-ball)" className="flag-wave" style={{ transformBox: 'fill-box', transformOrigin: '0% 50%' }} />
                </g>

                {/* A worker checks the door, another walks along the front */}
                <g transform={at(L + 0.45, 1.05, 0)}>
                    <Worker arm="count-tick" nod>
                        <rect x="9" y="-31" width="13" height="17" rx="3" fill="#FFFFFF" stroke={SHADE} strokeWidth="2" />
                        <path d="M12 -26 h7 M12 -22 h7 M12 -18 h4" stroke={RED} strokeWidth="1.6" strokeLinecap="round" />
                    </Worker>
                </g>
                <g transform={at(0.5, W + 0.55, 0)}>
                    <g className="walk-x">
                        <Worker arm="talk-arm" />
                    </g>
                </g>
                {[[-1.0, W + 1.05], [L + 1.9, W + 1.05]].map(([x, y]) => (
                    <g key={x} transform={at(x, y, 0)}>
                        <Cone />
                    </g>
                ))}
            </g>

            {/* Truck on the road, wheels on the ground */}
            <g className="iso-drive">
                <Block iso={iso} x={-1.4} y={W + 1.4} z={0.15} dx={1.5} dy={0.7} dz={0.85} {...WHITE_BLOCK} width={5} />
                <Block iso={iso} x={0.1} y={W + 1.4} z={0.15} dx={0.6} dy={0.7} dz={0.65} {...RED_BLOCK} width={5} />
                <Face points={pts([[0.62, W + 1.55, 0.45], [0.62, W + 1.95, 0.45], [0.62, W + 1.95, 0.68], [0.62, W + 1.55, 0.68]])} fill={BRAND} width={2} />
                {[-1.1, -0.35, 0.4].map((x) => {
                    const [cx, cy] = project(x, W + 2.1, 0.15);
                    return <ellipse key={x} cx={cx} cy={cy} rx="6.5" ry="6" fill={DARK} stroke={DEEP} strokeWidth="2" />;
                })}
            </g>

            {/* Connectors and labels */}
            {CHIPS.map(({ label, x, y, anchor, side }) => {
                const startX = side === 'right' ? x + chipWidth(label) : x;
                return (
                    <g key={`line-${label}`}>
                        <path d={`M${startX} ${y + 18} L${anchor[0].toFixed(1)} ${anchor[1].toFixed(1)}`} className="iso-flow" fill="none" stroke={RED} strokeWidth="1.5" strokeDasharray="4 6" strokeLinecap="round" opacity="0.75" />
                        <circle cx={anchor[0]} cy={anchor[1]} r="5" fill="url(#clay-ball)" />
                    </g>
                );
            })}
            {CHIPS.map(({ label, x, y, delay }) => (
                <g key={label} className="iso-chip" style={{ animationDelay: `${delay}s` }}>
                    <rect x={x} y={y} width={chipWidth(label)} height="36" rx="12" fill="#FFFFFF" stroke={LIGHT} strokeWidth="2" />
                    <circle cx={x + 18} cy={y + 18} r="4.5" fill="url(#clay-ball)" />
                    <text x={x + 31} y={y + 23} fontSize="15" fontWeight="600" fill="#0F1B2E">
                        {label}
                    </text>
                </g>
            ))}
        </svg>
    );
}
