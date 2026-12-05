export const APP_ROUTES = [
	{ route: '/', name: 'home' },
	{ route: '/projects', name: 'projects' },
	{ route: '/contact', name: 'contact' },
];

export interface Project {
	id: string;
	label: string;
	description: string;
	badge?: string;
	link?: string;
	tags: string[];
	/** Desktop width in the six-column bento grid. Defaults to half a row. */
	gridSpan?: 2 | 3 | 4;
}

export const SPARKLE_COUNT_PER_SPAN = 2;
export const DEFAULT_GRID_SPAN = 3;

export const PROJECTS: Project[] = [
	{
		id: 'bachelor-thesis',
		gridSpan: 4,
		label: 'Bachelor Thesis',
		description:
			'I evaluated how keyword dictionaries and a local Phi-4 mini model can work together to detect political content in Instagram screen text. In an offline study of 364 distinct screens from one session, sending only keyword matches to the model cut the required calls to 30 or 80, depending on the dictionary, but missed more political content than using the model alone.',
		tags: ['LLM', 'Political Content Detection', 'Python'],
	},
	{
		id: 'token-saver',
		gridSpan: 2,
		label: 'LLM Token Saver',
		description:
			'A Rust CLI wrapper that strips unnecessary stuff from some command outputs to save tokens when used by agents',
		link: 'https://github.com/noah-hrbth/token-saver',
		tags: ['AI', 'CLI', 'Rust'],
	},
	{
		id: 'agentsync',
		gridSpan: 3,
		label: 'Agent Tool Sync',
		description:
			'A TUI that helps you keep multiple AI tools like Claude Code, Codex, Gemini CLI etc. in sync. You can add, remove and edit rules, subagents, skills and sync them from the tool to your chosen AI tools',
		link: 'https://github.com/noah-hrbth/agent-tool-sync',
		tags: ['AI', 'TUI', 'Go'],
	},
	/*
	{
		id: 'zed-claude-code',
		label: 'Zed Claude Code',
		description:
			"A Rust CLI (zcc - downloadable via homebrew) that bridges Zed and Claude Code, letting you set a keybinding in Zed to send the current selection to a Claude Code session running in Zed's integrated terminal",
		link: 'https://github.com/noah-hrbth/zed-claude-code',
		tags: ['Zed', 'Claude Code', 'Rust'],
	},
	*/
	{
		id: 'kunstpalast',
		gridSpan: 3,
		label: 'Kunstpalast Webshop',
		description:
			'The website and webshop for the Kunstpalast museum, the biggest art museum in Düsseldorf',
		link: 'https://www.kunstpalast.de/de/shop/',
		tags: ['Web Dev', 'Wordpress', 'PHP', 'React'],
	},
	{
		id: 'evkk',
		gridSpan: 2,
		label: 'EVKK Website',
		description: 'The website of the EVKK, a hospital in Cologne',
		link: 'https://www.evkk.de',
		tags: ['Web Dev', 'Wordpress', 'PHP', 'React'],
	},
	{
		id: 'hovercube-42',
		gridSpan: 4,
		label: 'HoverCube 42',
		description:
			'An uni project where we programmed a movement based racing game for a 1x1x1m wooden cube with a screen on top that had gyroscopes and a raspberry pi inside',
		link: 'https://github.com/jbg-1/hovercar-42',
		tags: ['Game Dev', 'Unity', 'C#'],
	},
	{
		id: 'nextmuseum-sacred-pixels',
		gridSpan: 4,
		label: 'NextMuseum: Sacred Pixels',
		description:
			'An uni project for the Museum Ulm where we created a 3 split screen altar, that took pictures of the visitors and transformed them into various art styles with the help of AI',
		tags: ['AI', 'Computer Vision', 'Python'],
	},
	{
		id: 'css-flex-grid-game',
		gridSpan: 2,
		label: 'CSS Flex & Grid Game',
		description: 'An uni project game to practice CSS layout skills',
		badge: 'archived',
		tags: ['Web Dev', 'Vue.js'],
	},
	{
		id: 'git-work-tracker',
		label: 'Git Work Tracker',
		description:
			'A tool to keep track of your work and to filter & search for your tickets/branches you worked on',
		badge: 'internal tool',
		tags: ['Web Dev', 'Python', 'SQLite'],
	},
	{
		id: 'slack-bot',
		label: 'Slack Bot',
		description:
			'A bot that ~annoys~ helps reminding your team to check the tickets you are waiting for',
		badge: 'internal tool',
		tags: ['Slack', 'TypeScript'],
	},
];

export const ENTRANCE_SESSION_KEY = 'portfolioBlobEntrancePlayed';

/** Check whether the entrance animation has already played this session. */
export const hasEntrancePlayed = (): boolean => {
	try {
		return sessionStorage.getItem(ENTRANCE_SESSION_KEY) === 'true';
	} catch {
		return false;
	}
};

/**
 * Centralized animation delay pairs (in seconds).
 * Each entry defines the delay for skip-entrance (return visit) vs first-visit entrance.
 * All animation timing lives here to keep sequencing coordinated.
 */
export const DELAY = {
	LAYOUT: { skip: 0, entrance: 0 },
	HEADER_LOGO: { skip: 0, entrance: 0 },
	HEADER_SLASH: { skip: 0, entrance: 0 },
	HEADER_ACTIVE_PAGE: { skip: 0, entrance: 0 },
	HEADER_NAV_BUTTON: { skip: 0, entrance: 0 },
	COLOR_SHUFFLE: { skip: 0, entrance: 0 },
	HOME_TITLE_BASE: { skip: 0, entrance: 0 },
	HOME_SUBTITLE_BASE: { skip: 0.12, entrance: 0.12 },
	HOME_DOWNLOAD: { skip: 0.24, entrance: 0.24 },
	PROJECTS_HEADLINE: { skip: 0, entrance: 0 },
	PROJECTS_CARD_BASE: { skip: 0.08, entrance: 0.08 },
	CONTACT_HEADING: { skip: 0, entrance: 0 },
	CONTACT_ICONS_BASE: { skip: 0.05, entrance: 0.05 },
	CONTACT_EMAIL: { skip: 0.1, entrance: 0.1 },
	CONTACT_MESSAGE: { skip: 0.16, entrance: 0.16 },
	CONTACT_SUBMIT: { skip: 0.22, entrance: 0.22 },
	CONTACT_FOOTER: { skip: 0.24, entrance: 0.24 },
} as const;

/** Get animation delay CSS string based on entrance state, with optional per-item offset. */
export const getDelay = (
	delays: { skip: number; entrance: number },
	skipEntrance: boolean,
	offsetS = 0,
): string => `${(skipEntrance ? delays.skip : delays.entrance) + offsetS}s`;
