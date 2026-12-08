import type { ReactNode } from 'react';

interface SectionHeadingProps {
    eyebrow?: string;
    title: ReactNode;
    intro?: ReactNode;
    center?: boolean;
    dark?: boolean;
}

export default function SectionHeading({ eyebrow, title, intro, center = false, dark = false }: SectionHeadingProps) {
    return (
        <div className={center ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
            {eyebrow && <p className={`eyebrow mb-4 ${dark ? '!text-brand-light' : ''}`}>{eyebrow}</p>}
            <h2 className={`text-h2 ${dark ? '!text-white' : ''}`}>{title}</h2>
            {intro && <p className={`mt-3 text-lead ${dark ? 'text-brand-light' : 'text-muted'}`}>{intro}</p>}
        </div>
    );
}
