import { useCallback, useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { createPortal } from 'react-dom';
import type { ProjectImage } from '../types';
import Icon from './Icon';

const frame = 'h-full w-full rounded-md border border-brand-light object-cover transition-transform duration-500 ease-wbk group-hover:scale-[1.03]';
const arrow = 'absolute top-1/2 z-10 flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-ink shadow-soft backdrop-blur transition-colors hover:bg-brand-light';

/** Tampilan foto besar: panah dan tombol keyboard untuk berpindah, Esc atau klik latar untuk menutup. */
interface LightboxProps {
    images: ProjectImage[];
    index: number;
    onClose: () => void;
    onMove: (step: number) => void;
}

function Lightbox({ images, index, onClose, onMove }: LightboxProps) {
    const closeRef = useRef<HTMLButtonElement>(null);
    const handlers = useRef({ onClose, onMove });

    useEffect(() => {
        handlers.current = { onClose, onMove };
    });

    useEffect(() => {
        const previouslyFocused = document.activeElement;
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        closeRef.current?.focus();

        const onKey = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                handlers.current.onClose();
            } else if (event.key === 'ArrowLeft') {
                handlers.current.onMove(-1);
            } else if (event.key === 'ArrowRight') {
                handlers.current.onMove(1);
            }
        };
        document.addEventListener('keydown', onKey);

        return () => {
            document.removeEventListener('keydown', onKey);
            document.body.style.overflow = previousOverflow;
            (previouslyFocused as HTMLElement | null)?.focus?.();
        };
    }, []);

    const image = images[index];

    return createPortal(
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 lg:p-10" role="dialog" aria-modal="true" aria-label="Foto proyek">
            <div className="dialog-backdrop absolute inset-0 bg-ink/80 backdrop-blur-sm" onClick={onClose} aria-hidden="true" />

            <button ref={closeRef} type="button" onClick={onClose} aria-label="Tutup" className="absolute right-4 top-4 z-10 flex size-11 items-center justify-center rounded-full bg-white/90 text-ink shadow-soft transition-colors hover:bg-brand-light">
                <Icon name="close" className="h-5 w-5" />
            </button>

            <figure className="dialog-panel relative flex max-h-full max-w-5xl flex-col items-center">
                <img src={image.url ?? undefined} alt={image.alt} className="max-h-[78svh] w-auto max-w-full rounded-md bg-white object-contain" />
                <figcaption className="mt-3 text-center text-small text-white/90">
                    {image.caption && <span className="mr-3">{image.caption}</span>}
                    <span className="tabular-nums text-white/70">
                        {index + 1} / {images.length}
                    </span>
                </figcaption>
            </figure>

            {images.length > 1 && (
                <>
                    <button type="button" onClick={() => onMove(-1)} aria-label="Foto sebelumnya" className={`${arrow} left-3 lg:left-6`}>
                        <Icon name="left" className="h-5 w-5" />
                    </button>
                    <button type="button" onClick={() => onMove(1)} aria-label="Foto berikutnya" className={`${arrow} right-3 lg:right-6`}>
                        <Icon name="right" className="h-5 w-5" />
                    </button>
                </>
            )}
        </div>,
        document.body,
    );
}

/**
 * Galeri proyek yang ringkas: satu foto utama dengan foto lain bertumpuk di sampingnya, tingginya hanya sekitar 290px.
 * Satu foto tampil selebar kolom, dua foto berdampingan, tiga atau empat foto memakai susunan utama + tumpukan. Bila ada
 * lebih dari empat foto, foto keempat diberi "+N". Klik foto mana pun membuka tampilan besar dengan panah.
 */
export default function ProjectGallery({ images }: { images: ProjectImage[] }) {
    const [open, setOpen] = useState<number | null>(null);
    const shown = images.slice(0, 4);
    const extra = images.length - shown.length;
    const [main, ...side] = shown;

    const close = useCallback(() => setOpen(null), []);
    const move = useCallback((step: number) => setOpen((current) => (current === null ? null : (current + step + images.length) % images.length)), [images.length]);

    if (images.length === 0) {
        return null;
    }

    const tile = (img: ProjectImage, i: number, className = '') => (
        <button key={img.id} type="button" onClick={() => setOpen(i)} className={`group relative block min-h-0 overflow-hidden rounded-md ${className}`} aria-label={`Perbesar foto ${i + 1}`}>
            <img src={img.url ?? undefined} alt={img.alt} loading="lazy" className={frame} />
            {i === 3 && extra > 0 && (
                <span className="absolute inset-0 flex items-center justify-center rounded-md bg-ink/55 text-card text-white">+{extra}</span>
            )}
        </button>
    );

    let layout: ReactNode;
    if (images.length === 1) {
        layout = <div className="aspect-[16/7]">{tile(main, 0, 'h-full w-full')}</div>;
    } else if (images.length === 2) {
        layout = <div className="grid aspect-[16/6] grid-cols-2 gap-2">{shown.map((img, i) => tile(img, i))}</div>;
    } else {
        const rows = side.length === 2 ? 'grid-rows-2' : 'grid-rows-3';
        layout = (
            <div className={`grid aspect-[16/7] grid-cols-3 gap-2 ${rows}`}>
                {tile(main, 0, `col-span-2 ${side.length === 2 ? 'row-span-2' : 'row-span-3'}`)}
                {side.map((img, i) => tile(img, i + 1))}
            </div>
        );
    }

    return (
        <>
            {layout}
            {open !== null && <Lightbox images={images} index={open} onClose={close} onMove={move} />}
        </>
    );
}
