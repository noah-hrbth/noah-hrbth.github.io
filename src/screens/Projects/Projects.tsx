import './Projects.scss';
import { useLayoutEffect, useRef } from 'react';
import {
	PROJECTS,
	DEFAULT_GRID_SPAN,
	SPARKLE_COUNT_PER_SPAN,
} from '../../constants';
import ProjectCard from './ProjectCard';

const Projects = () => {
	const listRef = useRef<HTMLUListElement>(null);

	useLayoutEffect(() => {
		const list = listRef.current;
		if (
			!list ||
			typeof IntersectionObserver !== 'function' ||
			!window.matchMedia('(prefers-reduced-motion: no-preference)').matches
		) {
			return;
		}

		const cards = Array.from(list.children) as HTMLLIElement[];
		const observer = new IntersectionObserver(
			(entries) => {
				for (const { isIntersecting, target } of entries) {
					if (!isIntersecting || !(target instanceof HTMLLIElement)) continue;
					if (target.dataset.entrance === 'waiting') {
						target.dataset.entrance = 'revealed';
					}
					observer.unobserve(target);
				}
			},
			{ threshold: 0.06 },
		);

		const showFocusedCard = (event: FocusEvent) => {
			const card =
				event.target instanceof Element
					? event.target.closest<HTMLLIElement>('.projects__cell')
					: null;
			if (!card || card.parentElement !== list) return;
			// A tabbed-to card is immediately visible and won't animate on a later scroll.
			delete card.dataset.entrance;
			observer.unobserve(card);
		};

		list.addEventListener('focusin', showFocusedCard);
		for (const card of cards) {
			if (!card.matches(':focus-within')) {
				observer.observe(card);
				card.dataset.entrance = 'waiting';
			}
		}
		return () => {
			observer.disconnect();
			list.removeEventListener('focusin', showFocusedCard);
			for (const card of cards) delete card.dataset.entrance;
		};
	}, []);

	return (
		<main className='projects'>
			<h1 className='fade-slide-in--top'>projects</h1>
			<ul ref={listRef} className='projects__list' role='list'>
				{PROJECTS.map((project) => (
					<ProjectCard
						key={project.id}
						project={project}
						sparkleCount={
							(project.gridSpan ?? DEFAULT_GRID_SPAN) * SPARKLE_COUNT_PER_SPAN
						}
					/>
				))}
			</ul>
		</main>
	);
};

export default Projects;
