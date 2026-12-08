import type { CSSProperties } from 'react';
import CountUp from '../Components/CountUp';
import DashedFrame from '../Components/DashedFrame';
import DotK from '../Components/DotK';
import GlowBackdrop from '../Components/GlowBackdrop';
import DotMap from '../Components/DotMap';
import InkFill from '../Components/InkFill';
import IsoWarehouse from '../Components/IsoWarehouse';
import LongTimeline from '../Components/LongTimeline';
import Layout from '../Components/Layout';
import Reveal from '../Components/Reveal';
import ScrollRuler from '../Components/ScrollRuler';
import Seo from '../Components/Seo';
import VisiMisi from '../Components/VisiMisi';

const timeline = [
    { when: 'Awal', title: 'Berawal dari industri besi dan baja', text: 'Pengalaman di industri besi dan baja melalui PT Wira Baja Makmur Mandiri menjadi dasar langkah ke bidang konstruksi.' },
    { when: '29 Juli 2022', title: 'Akta pendirian', text: 'PT Wira Baja Konstruksi didirikan melalui Akta No. 15.' },
    { when: 'Agustus 2022', title: 'Badan hukum dan NIB', text: 'Pengesahan Kemenkumham terbit pada 3 Agustus, disusul Nomor Induk Berusaha pada 4 Agustus dengan KBLI 41019, 41012, 41013, dan 42101.' },
    { when: 'Mei 2026', title: 'SBU Konstruksi dan HJKI', text: 'Sertifikat Badan Usaha BG009 Konstruksi Gedung Lainnya, kualifikasi Kecil, berlaku sampai 4 Mei 2029, serta keanggotaan Himpunan Jasa Konstruksi Indonesia.' },
    { when: 'Kini', title: 'Gedung dan bangunan sipil jalan', text: 'Menangani gedung industri, perkantoran, dan gedung lainnya, serta bangunan sipil jalan, dari survei lokasi hingga pelaksanaan.' },
];

const profile = 'PT Wira Baja Konstruksi adalah perusahaan jasa konstruksi berbadan hukum Perseroan Terbatas di Cengkareng, Jakarta Barat.';

const scope = ['Gedung industri', 'Perkantoran dan gedung lainnya', 'Bangunan sipil jalan'];

const profileHighlights = ['perusahaan jasa konstruksi', 'Perseroan Terbatas'];

const visiHighlights = ['jasa konstruksi yang terpercaya', 'gedung industri', 'gedung perkantoran', 'bangunan sipil jalan', 'mutu terjaga', 'penyelesaian tepat waktu'];

interface AboutProps {
    about: { sejarah?: string; visi?: string; misi?: string };
    stats: { projects: number; founded: number; years: number };
}

export default function About({ about, stats }: AboutProps) {
    const misi = (about.misi ?? '').split('\n').map((line) => line.trim()).filter(Boolean);
    const [visiHeadline, ...visiTail] = (about.visi ?? '').split(/(?<=\.)\s+/);
    const visiRest = visiTail.join(' ');

    const figures: [number, string, string, boolean?][] = [
        [stats.projects, '', 'Proyek telah kami bangun'],
        [stats.founded, '', `Berdiri sejak ${stats.founded}, sudah ${stats.years} tahun berjalan`, true],
    ];

    return (
        <Layout>
            <ScrollRuler />
            <Seo title="Tentang Kami" description="Sejarah, visi, dan misi PT Wira Baja Konstruksi, perusahaan jasa konstruksi di Cengkareng, Jakarta Barat." />

            {/* Pembuka: satu layar penuh, rata tengah, latar cahaya biru dan merah */}
            <section className="relative flex min-h-svh items-center justify-center overflow-hidden bg-white pb-40 pt-32 lg:pb-60">
                <GlowBackdrop intense />
                {/* Logo titik raksasa: lebih lebar dari layar, digeser turun 30% tingginya sehingga bagian bawahnya terpotong dan sisanya tetap terbaca "WB-K" */}
                <div className="pointer-events-none absolute bottom-0 left-1/2 w-[150vw] -translate-x-1/2 translate-y-[30%] lg:w-[110vw]" aria-hidden="true">
                    <div className="[mask-image:linear-gradient(to_bottom,transparent_0%,black_30%)]">
                        <DotK src="/images/logo-wbk-hd.png" cols={110} keepRed inline hostTag="section" />
                    </div>
                </div>

                <div className="container-wbk relative w-full text-center">
                    <h1 className="whitespace-nowrap text-display text-ink">
                        <span className="mask-line">
                            <span style={{ '--i': 0 } as CSSProperties}>
                                Siapa Kami<span className="text-accent">?</span>
                            </span>
                        </span>
                    </h1>
                    <p className="reveal-hero mx-auto mt-6 max-w-3xl text-balance text-lead text-muted lg:max-w-4xl" style={{ animationDelay: '200ms' }}>
                        Berawal dari industri besi dan baja, kini kami membangun gedung dan bangunan sipil jalan.
                        <br className="hidden md:block" /> Berbadan hukum, terdaftar, dan legalitasnya dapat diverifikasi.
                    </p>
                </div>
            </section>

            {/* Siapa kami: bingkai bersih bergaya garis tipis, ilustrasi isometrik di kanan */}
            <section className="section flex items-center lg:min-h-svh">
                <div className="container-wbk">
                    <DashedFrame>
                        <div className="grid lg:grid-cols-12">
                            <div className="flex flex-col justify-center p-8 lg:col-span-5 lg:p-12">
                                <InkFill text={profile} highlight={profileHighlights} className="text-balance text-statement text-ink" />
                                <Reveal delay={150}>
                                    <p className="mt-6 max-w-md text-lead text-muted">Dari survei lokasi hingga pelaksanaan pembangunan, dengan legalitas yang dapat diverifikasi.</p>
                                </Reveal>
                            </div>
                            <Reveal variant="fade" delay={200} className="flex items-center border-t border-dashed border-brand-light lg:col-span-7 lg:border-l lg:border-t-0">
                                <IsoWarehouse className="mx-auto w-full" />
                            </Reveal>
                        </div>

                        <ul className="grid border-t border-dashed border-brand-light sm:grid-cols-3">
                            {scope.map((item, i) => (
                                <Reveal as="li" key={item} delay={250 + i * 120} className="group relative overflow-hidden p-8 transition-colors duration-300 hover:bg-soft sm:border-l sm:border-dashed sm:border-brand-light sm:first:border-l-0">
                                    <span aria-hidden="true" className="pointer-events-none absolute -bottom-16 left-1/2 h-32 w-3/4 -translate-x-1/2 rounded-full bg-accent/10 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />
                                    <span className="relative text-small font-semibold tabular-nums text-brand/40 transition-colors duration-200 group-hover:text-accent">0{i + 1}</span>
                                    <p className="relative mt-6 text-subhead text-ink">{item}</p>
                                </Reveal>
                            ))}
                        </ul>
                    </DashedFrame>
                </div>
            </section>

            {/* Rekam jejak: peta titik Indonesia di latar gelap, angka di sisi kiri */}
            <section className="bg-soft section relative flex items-center overflow-hidden lg:min-h-svh">
                <div className="container-wbk relative">
                    <Reveal>
                        <h2 className="text-h2">Rekam Jejak Kami</h2>
                    </Reveal>
                    <div className="mt-12 grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
                        <div className="space-y-10 lg:col-span-4">
                            {figures.map(([to, suffix, label, still], i) => (
                                <Reveal key={label} delay={100 + i * 120} className="border-t border-brand-light pt-6">
                                    <p className="text-stat text-brand">
                                        {still ? to : <CountUp to={to} suffix={suffix} />}
                                    </p>
                                    <p className="mt-3 text-lead text-muted">{label}</p>
                                </Reveal>
                            ))}
                        </div>
                        <Reveal variant="fade" delay={150} className="lg:col-span-8">
                            <DotMap />
                            <p className="mt-4 text-small text-muted">
                                <span className="mr-2 inline-block h-2.5 w-2.5 rounded-full bg-accent align-middle" aria-hidden="true" />
                                Kantor kami di Cengkareng, Jakarta Barat. Arahkan kursor atau klik peta.
                            </p>
                        </Reveal>
                    </div>
                </div>
            </section>

            {/* Visi dan misi: kolom kiri ditahan, misi lewat satu per satu */}
            {(about.visi || misi.length > 0) && (
                <section className="section flex items-center lg:min-h-svh">
                    <VisiMisi headline={visiHeadline} rest={visiRest} misi={misi} highlight={visiHighlights} />
                </section>
            )}

            {/* Sejarah: linimasa panjang yang mengikuti scroll */}
            <section className="bg-soft section">
                <LongTimeline title="Sejarah" story={about.sejarah} items={timeline} />
            </section>
        </Layout>
    );
}
