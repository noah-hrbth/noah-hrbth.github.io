export const SITE_URL = 'https://noah-hrbth.dev';

export const PAGE_META = {
	'/': {
		title: 'Noah Harborth | Software Developer',
		description:
			'Noah Harborth, software developer. View his résumé, explore selected projects, or get in touch.',
	},
	'/projects': {
		title: 'Projects | Noah Harborth',
		description: 'Selected software development projects by Noah Harborth.',
	},
	'/contact': {
		title: 'Contact | Noah Harborth',
		description: 'Get in touch with software developer Noah Harborth.',
	},
} as const;

export const NOT_FOUND_META = {
	title: 'Page not found | Noah Harborth',
	description:
		'This page does not exist. Find the homepage, projects, and contact information.',
};

export function getPagePath(
	pathname: string,
): keyof typeof PAGE_META | undefined {
	const path = (pathname.replace(/\/+$/, '') || '/').toLowerCase();
	return Object.hasOwn(PAGE_META, path)
		? (path as keyof typeof PAGE_META)
		: undefined;
}
