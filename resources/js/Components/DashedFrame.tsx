/** Hairline dashed frame with a small red square on each corner, the way a selection box reads. */
import type { ReactNode } from 'react';

export default function DashedFrame({ className = '', children }: { className?: string; children?: ReactNode }) {
    return (
        <div className={`relative border border-dashed border-brand-light bg-white ${className}`}>
            {['-left-[4px] -top-[4px]', '-right-[4px] -top-[4px]', '-bottom-[4px] -left-[4px]', '-bottom-[4px] -right-[4px]'].map((position) => (
                <span key={position} aria-hidden="true" className={`absolute ${position} size-[7px] bg-accent`} />
            ))}
            {children}
        </div>
    );
}
