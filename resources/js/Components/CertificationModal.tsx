import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import type { CertificationData } from '../types';
import Button from './Button';
import CertificationStatus from './CertificationStatus';
import Icon from './Icon';

const detailLabels: Record<string, string> = { scope: 'Cakupan', kbli: 'KBLI', scale: 'Skala usaha', subclassification: 'Subklasifikasi', lpjk_registration: 'No. registrasi LPJK' };

const focusable = 'a[href], button:not([disabled]), iframe, [tabindex]:not([tabindex="-1"])';

/**
 * The document as page images, stacked, for viewing inside the page only. There is no PDF, no download link and no
 * separate tab; saving, dragging and the long-press menu are switched off, and the pages carry a watermark.
 */
function Preview({ certification }: { certification: CertificationData }) {
    const { pages, name } = certification;

    if (pages.length === 0) {
        return null;
    }

    return (
        <div className="max-h-[52svh] overflow-y-auto p-3 lg:max-h-none lg:p-6" onContextMenu={(event) => event.preventDefault()}>
            <div className="flex flex-col gap-3 lg:gap-4">
                {pages.map((src, index) => (
                    <figure key={src}>
                        {pages.length > 1 && (
                            <figcaption className="mb-1.5 text-caption text-muted">
                                Halaman {index + 1} dari {pages.length}
                            </figcaption>
                        )}
                        <img
                            src={src}
                            alt={`${name}, halaman ${index + 1} dari ${pages.length}`}
                            draggable={false}
                            loading={index === 0 ? 'eager' : 'lazy'}
                            className="w-full select-none rounded-sm bg-white shadow-soft [-webkit-touch-callout:none]"
                        />
                    </figure>
                ))}
            </div>
        </div>
    );
}

interface CertificationModalProps {
    certification: CertificationData | null;
    onClose: () => void;
}

/**
 * Modal dokumen legal. Dengan berkas: pratinjau di kiri (atas di ponsel), metadata dan aksi di kanan, penuh layar di
 * ponsel. Tanpa berkas: kartu ringkas satu kolom, tanpa panel pratinjau kosong, naik dari bawah di ponsel.
 */
export default function CertificationModal({ certification, onClose }: CertificationModalProps) {
    const panelRef = useRef<HTMLDivElement>(null);
    const closeRef = useRef<HTMLButtonElement>(null);
    const onCloseRef = useRef(onClose);
    const [copied, setCopied] = useState(false);

    useEffect(() => {
        onCloseRef.current = onClose;
    });

    useEffect(() => {
        if (!certification) {
            return undefined;
        }

        const previouslyFocused = document.activeElement;
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        closeRef.current?.focus();

        const onKey = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                onCloseRef.current();
                return;
            }
            if (event.key !== 'Tab' || !panelRef.current) {
                return;
            }
            const items = [...panelRef.current.querySelectorAll<HTMLElement>(focusable)].filter((el) => el.offsetParent !== null);
            if (items.length === 0) {
                return;
            }
            const first = items[0];
            const last = items[items.length - 1];
            if (event.shiftKey && document.activeElement === first) {
                event.preventDefault();
                last.focus();
            } else if (!event.shiftKey && document.activeElement === last) {
                event.preventDefault();
                first.focus();
            }
        };

        document.addEventListener('keydown', onKey);

        return () => {
            document.removeEventListener('keydown', onKey);
            document.body.style.overflow = previousOverflow;
            (previouslyFocused as HTMLElement | null)?.focus?.();
            setCopied(false);
        };
    }, [certification]);

    if (!certification) {
        return null;
    }

    const c = certification;
    const rows = ([
        c.issuer && ['Penerbit', c.issuer],
        c.qualification && ['Kualifikasi', c.qualification],
        c.issued_at && ['Terbit', c.issued_at],
        ['Berlaku sampai', c.valid_until ?? 'Tanpa masa berlaku'],
        ...Object.entries(c.details).map(([k, v]) => [detailLabels[k] ?? k, v]),
    ] as (false | null | '' | [string, string])[]).filter((row): row is [string, string] => Boolean(row));

    const copyNumber = async () => {
        try {
            await navigator.clipboard.writeText(c.number ?? '');
            setCopied(true);
            setTimeout(() => setCopied(false), 1800);
        } catch {
            setCopied(false);
        }
    };

    const hasFile = c.pages.length > 0;

    return createPortal(
        <div className="fixed inset-0 z-[100] flex items-end justify-center lg:items-center lg:p-8" role="dialog" aria-modal="true" aria-labelledby="certification-title">
            <div className="dialog-backdrop absolute inset-0 bg-ink/60 backdrop-blur-sm" onClick={onClose} aria-hidden="true" />

            <div
                ref={panelRef}
                className={`dialog-panel relative flex w-full flex-col overflow-hidden bg-white lg:shadow-lift ${
                    hasFile ? 'h-dvh lg:h-auto lg:max-h-[88svh] lg:max-w-5xl lg:rounded-md' : 'max-h-[92dvh] rounded-t-lg lg:max-w-lg lg:rounded-md'
                }`}
            >
                <button ref={closeRef} type="button" onClick={onClose} aria-label="Tutup" className="absolute right-3 top-3 z-10 flex size-10 items-center justify-center rounded-full bg-white/90 text-ink shadow-soft backdrop-blur transition-colors hover:bg-brand-light">
                    <Icon name="close" className="h-5 w-5" />
                </button>

                <div className={`flex min-h-0 flex-1 flex-col overflow-y-auto ${hasFile ? 'lg:grid lg:grid-cols-12 lg:overflow-hidden' : ''}`}>
                    {hasFile && (
                        <div className="bg-soft lg:col-span-7 lg:overflow-y-auto">
                            <Preview key={c.id} certification={c} />
                        </div>
                    )}

                    <div className={`flex flex-col ${hasFile ? 'lg:col-span-5 lg:overflow-y-auto' : ''}`}>
                        <div className="p-5 pb-3 lg:p-6 lg:pb-4">
                            <CertificationStatus status={c.status} label={c.status_label} />
                            <h2 id="certification-title" className="text-card mt-2 text-balance pr-10">
                                {c.name}
                            </h2>

                            <dl className="mt-3 text-small">
                                {c.number && (
                                    <div className="border-b border-dashed border-brand-light py-2">
                                        <div className="flex items-center justify-between gap-2">
                                            <dt className="text-muted">Nomor</dt>
                                            <dd>
                                                <button type="button" onClick={copyNumber} aria-label={copied ? 'Nomor tersalin' : 'Salin nomor'} title={copied ? 'Tersalin' : 'Salin nomor'} className="-my-1 inline-flex size-7 items-center justify-center rounded-sm text-brand transition-colors hover:bg-brand-light">
                                                    <Icon name={copied ? 'check' : 'copy'} className="h-4 w-4" />
                                                </button>
                                            </dd>
                                        </div>
                                        <p className="font-semibold tabular-nums text-ink [overflow-wrap:anywhere]">{c.number}</p>
                                    </div>
                                )}
                                {rows.map(([label, value]) => (
                                    <div key={label} className="grid grid-cols-[6.5rem_1fr] gap-x-4 border-b border-dashed border-brand-light py-2 last:border-b-0 sm:grid-cols-[8rem_1fr]">
                                        <dt className="text-muted">{label}</dt>
                                        <dd className="text-ink">{value}</dd>
                                    </div>
                                ))}
                            </dl>
                        </div>

                        <div className="mt-auto space-y-4 px-5 pb-5 pt-2 lg:px-6">
                            <p className="flex gap-2.5 rounded-sm bg-soft p-3 text-caption text-muted">
                                <Icon name="shield" className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                                <span>Salinan ini hanya untuk verifikasi dan bisa dilihat di situs ini saja. Keaslian dokumen dapat diperiksa lewat kode QR pada dokumen atau di lembaga penerbit.</span>
                            </p>
                        </div>

                        <div className={`flex-col gap-2.5 border-t border-dashed border-brand-light bg-white p-5 lg:px-8 lg:py-5 ${c.verification_url || !hasFile ? 'flex' : 'hidden'}`}>
                            {c.verification_url && (
                                <Button variant="secondary" href={c.verification_url} external className="!h-11 w-full">
                                    <Icon name="external" className="h-5 w-5" /> Verifikasi LPJK
                                </Button>
                            )}
                            {!hasFile && !c.verification_url && (
                                <>
                                    <p className="text-small text-muted">Berkas digital belum tersedia. Hubungi kami untuk salinan dokumen ini.</p>
                                    <Button variant="secondary" href="/kontak" className="!h-11 w-full" onClick={onClose}>
                                        Hubungi kami
                                    </Button>
                                </>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>,
        document.body,
    );
}
