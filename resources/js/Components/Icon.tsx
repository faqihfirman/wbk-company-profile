import type { SVGProps } from 'react';

const paths = {
    building: 'M4 21V6l8-3 8 3v15M9 21v-5h6v5M8 9h.01M12 9h.01M16 9h.01M8 13h.01M12 13h.01M16 13h.01',
    factory: 'M3 21V10l6 3V10l6 3V6h3v15H3zM7 17h2M12 17h2',
    warehouse: 'M3 10l9-6 9 6v11H3V10zM8 21v-7h8v7M8 17.5h8',
    shield: 'M12 3l8 3v6c0 4.5-3.2 8-8 9-4.8-1-8-4.5-8-9V6l8-3zM8.5 12l2.5 2.5L16 9.5',
    mail: 'M3 6h18v12H3V6zm0 0l9 7 9-7',
    phone: 'M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z',
    pin: 'M12 21s7-6.2 7-11a7 7 0 10-14 0c0 4.8 7 11 7 11zm0-8.5a2.5 2.5 0 100-5 2.5 2.5 0 000 5z',
    check: 'M5 12.5l4.5 4.5L19 7.5',
    arrow: 'M5 12h14M13 6l6 6-6 6',
    calendar: 'M4 7a2 2 0 012-2h12a2 2 0 012 2v12a2 2 0 01-2 2H6a2 2 0 01-2-2V7zM4 10h16M8 3v4M16 3v4',
    upright: 'M7 17L17 7M8 7h9v9',
    down: 'M6 9l6 6 6-6',
    left: 'M15 6l-6 6 6 6',
    right: 'M9 6l6 6-6 6',
    menu: 'M4 7h16M4 12h16M4 17h16',
    chat: 'M21 11.5a8.5 8.5 0 01-12.6 7.4L3 20l1.2-5.2A8.5 8.5 0 1121 11.5z',
    close: 'M6 6l12 12M18 6L6 18',
    download: 'M12 4v11m0 0l-4-4m4 4l4-4M5 20h14',
    copy: 'M9 9h10v11H9V9zM5 15V4h10',
    external: 'M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 01-1 1H5a1 1 0 01-1-1V7a1 1 0 011-1h5',
};

interface IconProps extends Omit<SVGProps<SVGSVGElement>, 'name'> {
    name: keyof typeof paths;
}

export default function Icon({ name, className = 'h-6 w-6', ...props }: IconProps) {
    return (
        <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={className}
            aria-hidden="true"
            {...props}
        >
            <path d={paths[name]} />
        </svg>
    );
}
