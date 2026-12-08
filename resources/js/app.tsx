import '../css/app.css';

import { createInertiaApp } from '@inertiajs/react';

// Weak devices (2 cores or less, 2 GB or less, or data saver on) get a calmer page: ambient loops off, lighter canvases.
type NavigatorWithHints = Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
const nav = typeof navigator === 'undefined' ? null : (navigator as NavigatorWithHints);
if (nav && typeof document !== 'undefined' && ((nav.hardwareConcurrency && nav.hardwareConcurrency <= 2) || (nav.deviceMemory && nav.deviceMemory <= 2) || nav.connection?.saveData)) {
    document.documentElement.dataset.lite = '1';
}

createInertiaApp({
    // Seo.jsx already builds the full "Page | Site" title.
    title: (title) => title || import.meta.env.VITE_APP_NAME,
    pages: './Pages',
    // A thin red line across the top while a page loads, in the brand accent.
    progress: { color: '#E52013', delay: 100, showSpinner: false },
});
