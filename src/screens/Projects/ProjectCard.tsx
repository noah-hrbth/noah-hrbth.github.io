import type { CSSProperties, MouseEvent } from 'react';
import { useSparkle } from '../../hooks/useSparkle';
import { useTilt } from '../../hooks/useTilt';
import { type Project, DEFAULT_GRID_SPAN } from '../../constants';

interface ProjectCardProps {
	project: Project;
	sparkleCount: number;
}

const canAnimateHover = () =>
	window.matchMedia(
		'(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)',
	).matches;

const ProjectCard = ({ project, sparkleCount }: ProjectCardProps) => {
	const {
		sparklePositions,
		sparkleColor,
		isHovering,
		handleMouseEnter: sparkleMouseEnter,
		handleMouseLeave: sparkleMouseLeave,
	} = useSparkle(sparkleCount);
	const {
		handleMouseEnter: tiltMouseEnter,
		handleMouseMove: tiltMouseMove,
		handleMouseLeave: tiltMouseLeave,
	} = useTilt();

	const handleMouseEnter = (e: MouseEvent<HTMLElement>) => {
		if (!canAnimateHover()) return;
		tiltMouseEnter(e);
		sparkleMouseEnter();
	};

	const handleMouseLeave = (e: MouseEvent<HTMLElement>) => {
		tiltMouseLeave(e);
		sparkleMouseLeave();
	};

	const linkLabel = project.link?.startsWith('https://github.com/')
		? 'View on GitHub'
		: project.id === 'kunstpalast'
			? 'Visit the webshop'
			: 'Visit the website';

	return (
		<li
			id={project.id}
			className='projects__cell'
			style={
				{
					'--project-span': project.gridSpan ?? DEFAULT_GRID_SPAN,
				} as CSSProperties
			}
		>
			<article
				aria-labelledby={`${project.id}-title`}
				className='projects__item'
				onMouseMove={(e) => {
					if (canAnimateHover()) tiltMouseMove(e);
				}}
				onMouseEnter={handleMouseEnter}
				onMouseLeave={handleMouseLeave}
			>
				<h2 className='projects__label' id={`${project.id}-title`}>
					{project.label}
				</h2>
				{project.badge && <p className='projects__badge'>{project.badge}</p>}
				<p className='projects__description'>{project.description}</p>
				{project.tags.length > 0 && (
					<ul className='projects__tags' aria-label='Technologies' role='list'>
						{project.tags.map((tag) => (
							<li className='projects__tag' key={tag}>
								{tag}
							</li>
						))}
					</ul>
				)}
				{project.link && (
					<a
						className='projects__link'
						href={project.link}
						target='_blank'
						rel='noreferrer'
						aria-label={`${linkLabel}: ${project.label} (opens in a new tab)`}
					>
						{linkLabel}
					</a>
				)}
				{sparklePositions.map((pos, i) => (
					<span
						aria-hidden='true'
						key={i}
						className={`sparkle${isHovering ? ' sparkle--active' : ''}`}
						style={
							{
								'--sparkle-index': i,
								'--sparkle-color': sparkleColor,
								top: pos.top,
								left: pos.left,
							} as CSSProperties
						}
					/>
				))}
			</article>
		</li>
	);
};

export default ProjectCard;
