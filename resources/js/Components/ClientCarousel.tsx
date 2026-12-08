/**
 * Endless carousel of client logos. Cards alternate high and low so the row reads as a wave, logos are grayscale
 * until hovered (then full colour, with red corner marks), and the track pauses under the pointer. Clients without a
 * logo show their name. The track is static under reduced motion.
 */
import type { ClientLogo } from '../types';

export default function ClientCarousel({ clients }: { clients: ClientLogo[] }) {
    const loop = [...clients, ...clients];

    return (
        <div className="marquee overflow-hidden pb-6 pt-6 md:pb-20 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
            <ul className="marquee-track flex w-max items-start gap-5 px-2.5">
                {loop.map((client, i) => (
                    <li
                        key={`${client.id}-${i}`}
                        aria-hidden={i >= clients.length || undefined}
                        className={`group relative flex h-28 w-56 shrink-0 items-center justify-center bg-white p-5 transition-all duration-300 ease-wbk hover:-translate-y-1 ${i % 2 === 1 ? 'md:mt-12' : ''}`}
                    >
                        {['-left-[3px] -top-[3px]', '-right-[3px] -top-[3px]', '-bottom-[3px] -left-[3px]', '-bottom-[3px] -right-[3px]'].map((position) => (
                            <span key={position} aria-hidden="true" className={`absolute ${position} size-[6px] bg-accent opacity-0 transition-opacity duration-300 group-hover:opacity-100`} />
                        ))}
                        {client.logo ? (
                            <div className="flex flex-col items-center gap-2">
                                <img src={client.logo} alt="" loading="lazy" className="max-h-12 w-auto object-contain opacity-55 grayscale transition duration-300 group-hover:opacity-100 group-hover:grayscale-0" />
                                <span className="text-center text-caption font-semibold text-muted transition-colors duration-300 group-hover:text-ink">{client.name}</span>
                            </div>
                        ) : (
                            <span className="text-center text-small font-semibold text-muted grayscale transition-colors duration-300 group-hover:text-brand">{client.name}</span>
                        )}
                    </li>
                ))}
            </ul>
        </div>
    );
}
