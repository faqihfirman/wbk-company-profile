import type { Service } from '../types';
import Icon from './Icon';

interface ServiceAccordionProps {
    services: Service[];
    openIndex: number | null;
    onToggle: (index: number | null) => void;
}

/** Single-open accordion, controlled by the parent: `openIndex` is the open row (or null) and `onToggle` receives the next one. */
export default function ServiceAccordion({ services, openIndex, onToggle }: ServiceAccordionProps) {
    const openSlug = openIndex === null ? null : (services[openIndex]?.slug ?? null);

    return (
        <div>
            {services.map((service, index) => {
                const open = openSlug === service.slug;
                const panelId = `layanan-${service.slug}`;

                return (
                    <div
                        key={service.slug}
                        className="group/row relative overflow-hidden border-b border-dashed border-brand-light first:border-t-0"
                        onPointerMove={(e) => {
                            const box = e.currentTarget.getBoundingClientRect();
                            e.currentTarget.style.setProperty('--mx', `${e.clientX - box.left}px`);
                            e.currentTarget.style.setProperty('--my', `${e.clientY - box.top}px`);
                        }}
                    >
                        <span
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover/row:opacity-100"
                            style={{ background: 'radial-gradient(260px circle at var(--mx, 50%) var(--my, 50%), rgb(229 32 19 / 0.07), transparent 70%)' }}
                        />
                        <h3>
                            <button
                                type="button"
                                aria-expanded={open}
                                aria-controls={panelId}
                                onClick={() => onToggle(open ? null : index)}
                                className="group flex w-full items-center gap-4 px-6 py-6 text-left transition-colors duration-200 hover:bg-soft md:gap-8 md:px-8"
                            >
                                <span className="text-h3 w-12 shrink-0 text-brand/40 tabular-nums md:w-24">{String(index + 1).padStart(2, '0')}</span>
                                <span className={`text-title flex-1 transition-colors duration-200 group-hover:text-brand ${open ? '!text-brand' : ''}`}>
                                    {service.title}
                                </span>
                                <span
                                    className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border transition-all duration-200 ease-wbk ${
                                        open ? 'border-brand bg-brand text-white' : 'border-brand-light text-brand group-hover:border-brand'
                                    }`}
                                >
                                    <Icon name="down" className={`h-5 w-5 transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
                                </span>
                            </button>
                        </h3>
                        <div id={panelId} role="region" className={`grid transition-[grid-template-rows] duration-300 ease-wbk ${open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
                            <div className="overflow-hidden">
                                <div className="grid gap-6 px-6 pb-8 md:grid-cols-[96px_1fr] md:gap-8 md:px-8">
                                    <div className="hidden md:block" />
                                    <p className="max-w-xl text-lead text-muted">{service.summary}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                );
            })}
        </div>
    );
}
