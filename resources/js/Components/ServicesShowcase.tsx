import { useState } from 'react';
import type { BuildingTypeOption, Service } from '../types';
import BudgetMeeting from './BudgetMeeting';
import BuildingTypes from './BuildingTypes';
import ConstructionStages from './ConstructionStages';
import DesignStudio from './DesignStudio';
import DashedFrame from './DashedFrame';
import Icon from './Icon';
import ServiceAccordion from './ServiceAccordion';

/**
 * Services in one frame: the four-stage accordion on the left and a building site on the right that follows the
 * stage that is open. Opening Survei Lokasi shows the plot, Desain draws the frame, Anggaran adds the measurements,
 * and Pelaksanaan raises the building under a working crane.
 */
export default function ServicesShowcase({ services, buildingTypes }: { services: Service[]; buildingTypes: BuildingTypeOption[] }) {
    const [stage, setStage] = useState(0);
    const [openIndex, setOpenIndex] = useState<number | null>(0);
    const [swipeStart, setSwipeStart] = useState<number | null>(null);
    const last = services.length - 1;

    const goTo = (index: number) => {
        const next = Math.min(Math.max(index, 0), last);
        setStage(next);
        setOpenIndex(next);
    };
    const toggle = (index: number | null) => {
        setOpenIndex(index);
        if (index !== null) setStage(index);
    };
    const endSwipe = (x: number) => {
        if (swipeStart !== null && Math.abs(x - swipeStart) > 48) goTo(stage + (x < swipeStart ? 1 : -1));
        setSwipeStart(null);
    };
    const indoor = stage === 1 || stage === 2;

    return (
        <DashedFrame className="mt-12">
            <div className="grid grid-cols-1 lg:grid-cols-12">
                <div className="min-w-0 lg:col-span-7">
                    <ServiceAccordion services={services} openIndex={openIndex} onToggle={toggle} />
                </div>
                <div
                    className="relative min-h-[380px] touch-pan-y overflow-hidden border-t border-dashed border-brand-light bg-soft/40 lg:col-span-5 lg:border-l lg:border-t-0"
                    onTouchStart={(e) => setSwipeStart(e.touches[0].clientX)}
                    onTouchEnd={(e) => endSwipe(e.changedTouches[0].clientX)}
                >
                    <ConstructionStages stage={stage} paused={indoor} className={`absolute inset-x-0 top-0 bottom-24 h-[calc(100%-6rem)] w-full transition-opacity duration-500 ${indoor ? 'pointer-events-none opacity-0' : 'opacity-100'}`} />
                    {stage === 1 && <DesignStudio className="scene-in absolute inset-x-0 top-0 bottom-24 h-[calc(100%-6rem)] w-full" />}
                    {stage === 2 && <BudgetMeeting className="scene-in absolute inset-x-0 top-0 bottom-24 h-[calc(100%-6rem)] w-full" />}
                    {stage > 0 && (
                        <button type="button" aria-label="Tahap sebelumnya" onClick={() => goTo(stage - 1)} className="absolute left-2 top-[40%] z-10 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-sm bg-white/60 text-brand lg:hidden">
                            <Icon name="left" className="h-5 w-5" />
                        </button>
                    )}
                    {stage < last && (
                        <button type="button" aria-label="Tahap berikutnya" onClick={() => goTo(stage + 1)} className="absolute right-2 top-[40%] z-10 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-sm bg-white/60 text-brand lg:hidden">
                            <Icon name="right" className="h-5 w-5" />
                        </button>
                    )}
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 px-5 pb-4">
                        <div className="flex items-center gap-3" aria-hidden="true">
                            {services.map((service, i) => (
                                <span key={service.slug} className={`h-0.5 flex-1 transition-colors duration-500 ${i <= stage ? 'bg-accent' : 'bg-brand-light'}`} />
                            ))}
                        </div>
                        <p className="mt-3 text-small font-semibold text-ink">
                            {String(stage + 1).padStart(2, '0')} <span className="ml-2 text-muted">{services[stage]?.title}</span>
                        </p>
                    </div>
                </div>
            </div>
            <BuildingTypes types={buildingTypes} />
        </DashedFrame>
    );
}
