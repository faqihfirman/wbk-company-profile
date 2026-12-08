import { Fragment } from 'react';

const escape = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/**
 * Text with the given key phrases set in bold brand blue; everything else keeps the surrounding style. Phrases that
 * do not occur in the text are ignored, so the text can change in the admin without breaking anything.
 */
export default function Highlight({ text, phrases }: { text: string; phrases: string[] }) {
    const list = phrases.filter(Boolean);
    if (list.length === 0) return <>{text}</>;

    const pattern = new RegExp(`(${list.map(escape).join('|')})`, 'gi');
    const parts = text.split(pattern);

    return (
        <>
            {parts.map((part, index) =>
                index % 2 === 1 ? (
                    <strong key={index} className="font-bold text-brand">
                        {part}
                    </strong>
                ) : (
                    <Fragment key={index}>{part}</Fragment>
                ),
            )}
        </>
    );
}
