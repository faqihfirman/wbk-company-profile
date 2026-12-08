import { Link } from '@inertiajs/react';
import type { AnchorHTMLAttributes, ComponentProps, ButtonHTMLAttributes, MouseEvent, ReactNode } from 'react';

const variants = {
    primary: 'bg-brand text-white hover:bg-brand-dark',
    cta: 'bg-accent text-white hover:bg-accent-dark',
    secondary: 'border border-brand text-brand hover:bg-brand-light',
    light: 'bg-white text-brand hover:bg-brand-light',
};

/** Poppins 600, 8px radius. Mobile first: 44px tall with 14px text, 48px tall with 16px text from tablet up. `cta` (red) is for one element per screen. */
type SharedAttributes = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'onClick' | 'className' | 'children'> &
    Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'onClick' | 'className' | 'children' | 'type'>;

interface ButtonProps extends SharedAttributes {
    onClick?: (event: MouseEvent<Element>) => void;
    type?: 'button' | 'submit' | 'reset';
    variant?: keyof typeof variants;
    href?: string;
    external?: boolean;
    className?: string;
    children?: ReactNode;
}

export default function Button({ variant = 'primary', href, external, className = '', children, ...props }: ButtonProps) {
    const cls = `inline-flex h-11 items-center justify-center gap-2 rounded-sm px-5 text-small font-semibold md:h-12 md:px-6 md:text-body transition-colors duration-200 ease-wbk disabled:opacity-60 ${variants[variant]} ${className}`;

    if (href && external) {
        return (
            <a href={href} className={cls} target="_blank" rel="noopener noreferrer" {...(props as AnchorHTMLAttributes<HTMLAnchorElement>)}>
                {children}
            </a>
        );
    }
    if (href) {
        return (
            <Link href={href} className={cls} {...(props as ComponentProps<typeof Link>)}>
                {children}
            </Link>
        );
    }
    return (
        <button className={cls} {...(props as ButtonHTMLAttributes<HTMLButtonElement>)}>
            {children}
        </button>
    );
}
