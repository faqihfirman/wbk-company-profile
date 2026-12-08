/**
 * Soft red and blue glow on white that fades out toward the bottom edge so the header never reads as a coloured block, the same wash as behind the isometric warehouse on the About page.
 * Place as the first child of a `relative overflow-hidden` section. Decorative only.
 *
 * `intense` is for full-screen heroes: one soft blue wash from the top edge (no fade at the bottom) and a thin
 * red and blue line along the bottom. Kept quiet on purpose, the dot logo carries the colour.
 */
export default function GlowBackdrop({ intense = false }: { intense?: boolean }) {
    if (intense) {
        return (
            <div aria-hidden="true" className="absolute inset-0">
                <div
                    className="absolute inset-0"
                    style={{
                        backgroundImage:
                            'radial-gradient(60% 70% at 50% 0%, rgb(0 65 154 / 0.07), transparent 70%)',
                    }}
                />
                <div className="absolute inset-x-0 bottom-0 h-px" style={{ backgroundImage: 'linear-gradient(to right, transparent, #00419A 25%, #E52013 75%, transparent)', opacity: 0.35 }} />
            </div>
        );
    }

    return (
        <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
                WebkitMaskImage: 'linear-gradient(to bottom, #000 35%, transparent 100%)',
                maskImage: 'linear-gradient(to bottom, #000 35%, transparent 100%)',
                backgroundImage:
                    'radial-gradient(55% 90% at 88% 45%, rgb(0 65 154 / 0.1), transparent 70%), radial-gradient(40% 80% at 68% 85%, rgb(229 32 19 / 0.08), transparent 70%), radial-gradient(45% 70% at 8% 0%, rgb(0 65 154 / 0.04), transparent 70%)',
            }}
        />
    );
}
