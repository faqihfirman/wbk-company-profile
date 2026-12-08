import type { ProjectCardData } from '../types';
import ContentCard from './ContentCard';
import Tilt from './Tilt';

interface ProjectCardProps {
    project: ProjectCardData;
    className?: string;
    flat?: boolean;
}

export default function ProjectCard({ project, className = '', flat = false }: ProjectCardProps) {
    const card = (
        <ContentCard
            href={`/portofolio/${project.slug}`}
            image={project.cover}
            imageAlt={project.cover_alt}
            date={String(project.year)}
            badge={project.type_label}
            title={project.name}
            summary={project.summary}
            footer={project.location}
            className={className}
            flat={flat}
        />
    );

    return flat ? card : <Tilt>{card}</Tilt>;
}
