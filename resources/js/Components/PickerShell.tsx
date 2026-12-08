import { useEffect, useId, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { createPortal } from 'react-dom';
import Icon from './Icon';

const PANEL_WIDTH = 256;

interface PickerShellProps {
    /** Accessible name of the trigger and the panel. */
    label: string;
    /** The chosen value as text, or null when nothing is chosen. */
    value: string | null;
    /** Shown on the trigger while nothing is chosen. */
    placeholder: string;
    className?: string;
    /** The panel content. Call the given function to close the panel after a choice. */
    children: (close: () => void) => ReactNode;
}

/**
 * Trigger button plus popover panel shared by the year and month pickers. The trigger looks like the site's inputs;
 * the panel is drawn in a portal so a header with `overflow-hidden` cannot clip it. Esc, a click outside, scrolling
 * or resizing closes it.
 */
export default function PickerShell({ label, value, placeholder, className = '', children }: PickerShellProps) {
    const [open, setOpen] = useState(false);
    const [position, setPosition] = useState({ left: 0, top: 0 });
    const root = useRef<HTMLDivElement>(null);
    const panel = useRef<HTMLDivElement>(null);
    const panelId = useId();

    useEffect(() => {
        if (!open) return undefined;

        const closeOnOutside = (event: PointerEvent) => {
            const target = event.target as Node;
            if (!root.current?.contains(target) && !panel.current?.contains(target)) setOpen(false);
        };
        const closeOnEscape = (event: KeyboardEvent) => {
            if (event.key === 'Escape') setOpen(false);
        };
        const close = () => setOpen(false);
        document.addEventListener('pointerdown', closeOnOutside);
        document.addEventListener('keydown', closeOnEscape);
        window.addEventListener('scroll', close, { passive: true });
        window.addEventListener('resize', close);

        return () => {
            document.removeEventListener('pointerdown', closeOnOutside);
            document.removeEventListener('keydown', closeOnEscape);
            window.removeEventListener('scroll', close);
            window.removeEventListener('resize', close);
        };
    }, [open]);

    const toggle = () => {
        if (!open && root.current) {
            const box = root.current.getBoundingClientRect();
            const width = Math.min(PANEL_WIDTH, window.innerWidth - 32);
            setPosition({ left: Math.min(Math.max(box.left, 16), window.innerWidth - width - 16), top: box.bottom + 8 });
        }
        setOpen((current) => !current);
    };

    return (
        <div ref={root} className={`relative ${className}`}>
            <button
                type="button"
                className="input-wbk flex items-center gap-2 text-left text-small font-semibold"
                aria-haspopup="dialog"
                aria-expanded={open}
                aria-controls={panelId}
                aria-label={`${label}: ${value ?? placeholder}`}
                onClick={toggle}
            >
                <Icon name="calendar" className="h-4 w-4 shrink-0 text-brand" />
                <span className={`flex-1 truncate ${value === null ? 'text-muted' : ''}`}>{value ?? placeholder}</span>
                <Icon name="down" className={`h-4 w-4 shrink-0 text-muted transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
            </button>

            {open &&
                createPortal(
                    <div
                        ref={panel}
                        id={panelId}
                        role="dialog"
                        aria-label={label}
                        className="dialog-panel fixed z-[60] rounded-md border border-brand-light bg-white p-3 shadow-lift"
                        style={{ left: position.left, top: position.top, width: Math.min(PANEL_WIDTH, window.innerWidth - 32) }}
                    >
                        {children(() => setOpen(false))}
                    </div>,
                    document.body,
                )}
        </div>
    );
}

/** Cell style shared by the picker panels. */
export const pickerCell = (active: boolean, disabled = false) =>
    `h-10 rounded-sm text-small font-semibold transition-colors duration-200 ${
        disabled ? 'cursor-not-allowed text-muted/40' : active ? 'bg-brand text-white' : 'text-ink hover:bg-brand-light'
    }`;
