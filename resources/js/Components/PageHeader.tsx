import type { ReactNode } from 'react';
import DotK from './DotK';
import GlowBackdrop from './GlowBackdrop';

/** Opening band for inner pages: the red and blue glow with the K of the logo drawn in dots on the right, title and one-line intro on the left. */
interface PageHeaderProps {
    title: ReactNode;
    intro?: ReactNode;
    children?: ReactNode;
}

export default function PageHeader({ title, intro, children }: PageHeaderProps) {
    return (
        <section className="relative overflow-hidden bg-white pb-12 pt-28 lg:pb-14 lg:pt-32">
            <GlowBackdrop />
            <DotK className="hidden sm:block" />
            <div className="container-wbk relative">
                <h1 className="text-h1 reveal-hero max-w-3xl text-balance">{title}</h1>
                {intro && (
                    <p className="reveal-hero prose-width mt-3 text-lead text-muted" style={{ animationDelay: '120ms' }}>
                        {intro}
                    </p>
                )}
                {children}
            </div>
        </section>
    );
}
