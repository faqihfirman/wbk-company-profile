import { Head, usePage } from '@inertiajs/react';

const SITE = 'PT Wira Baja Konstruksi';
const DEFAULT_DESC =
    'Kontraktor gedung dan sipil di Jakarta Barat untuk bangunan industri, pabrik, dan pergudangan. Legal dengan NIB dan SBU.';

/** Title, description, canonical, Open Graph (for WhatsApp previews) and optional JSON-LD. */
interface SeoProps {
    title?: string;
    description?: string;
    image?: string | null;
    type?: string;
    jsonLd?: Record<string, unknown> | null;
}

export default function Seo({ title, description = DEFAULT_DESC, image, type = 'website', jsonLd }: SeoProps) {
    const { props, url } = usePage<{ appUrl?: string }>();
    const base = (props.appUrl || '').replace(/\/$/, '');
    const canonical = base + url.split('?')[0];
    const fullTitle = title ? `${title} | ${SITE}` : SITE;
    const img = image ? (image.startsWith('http') ? image : base + image) : `${base}/images/logo-wbk-hd.png`;

    return (
        <Head>
            <title>{fullTitle}</title>
            <meta name="description" content={description} />
            <link rel="canonical" href={canonical} />
            <meta property="og:site_name" content={SITE} />
            <meta property="og:type" content={type} />
            <meta property="og:title" content={fullTitle} />
            <meta property="og:description" content={description} />
            <meta property="og:url" content={canonical} />
            <meta property="og:image" content={img} />
            <meta name="twitter:card" content="summary_large_image" />
            {jsonLd && (
                <script type="application/ld+json" key="ld">
                    {JSON.stringify(jsonLd)}
                </script>
            )}
        </Head>
    );
}
