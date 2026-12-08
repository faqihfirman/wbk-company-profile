/** Shapes of the props the Laravel controllers send to the Inertia pages. */

export interface PaginatorLink {
    url: string | null;
    label: string;
    active: boolean;
}

/** Inertia serialises a Laravel paginator as `data`, cursor `links` and a `meta` block that holds the page links. */
export interface Paginated<T> {
    data: T[];
    links: { first: string | null; last: string | null; prev: string | null; next: string | null };
    meta: {
        links: PaginatorLink[];
        current_page: number;
        last_page: number;
        per_page: number;
        total: number;
    };
}

export interface Service {
    slug: string;
    title: string;
    summary: string;
}

export interface BuildingTypeOption {
    value: string;
    label: string;
}

export interface ProjectCardData {
    id: number;
    name: string;
    slug: string;
    type: string;
    type_label: string;
    location: string | null;
    year: number | null;
    summary: string;
    cover: string | null;
    cover_alt: string;
}

export interface ProjectImage {
    id: number;
    url: string | null;
    alt: string;
    caption?: string | null;
}

export interface ProjectDetail extends ProjectCardData {
    description: string | null;
    area_sqm: string | null;
    client: string | null;
    images: ProjectImage[];
}

export interface ArticleCardData {
    id: number;
    title: string;
    slug: string;
    excerpt: string | null;
    cover: string | null;
    published_at: string | null;
    published_iso: string | null;
    read_minutes: number;
}

export interface ArticleDetail extends ArticleCardData {
    body: string;
    meta_title: string | null;
    meta_description: string | null;
    project: { name: string; slug: string } | null;
}

export interface ClientLogo {
    id: number;
    name: string;
    logo: string | null;
}

export interface PartnerClient extends ClientLogo {
    type: string;
    projects: { name: string; slug: string }[];
}

export interface CertificationData {
    id: number;
    name: string;
    number: string | null;
    issuer: string | null;
    qualification: string | null;
    issued_at: string | null;
    valid_until: string | null;
    status: 'active' | 'expiring' | 'expired';
    status_label: string;
    details: Record<string, string>;
    /** Page images of the document, in order. View only: the document is never offered as a download. */
    pages: string[];
    verification_url: string | null;
}

/** Props shared by every page through HandleInertiaRequests. */
export type SharedProps = {
    site: Record<string, string | null>;
    flash: { success?: string | null };
    appUrl: string;
};
