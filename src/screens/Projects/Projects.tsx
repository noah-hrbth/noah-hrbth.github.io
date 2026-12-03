import './Projects.scss';
import {
	PROJECTS,
	DEFAULT_GRID_SPAN,
	SPARKLE_COUNT_PER_SPAN,
} from '../../constants';
import ProjectCard from './ProjectCard';

const Projects = () => (
	<main className='projects'>
		<h1>projects</h1>
		<ul className='projects__list' role='list'>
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

export default Projects;
