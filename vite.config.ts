import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { NOT_FOUND_META, PAGE_META, SITE_URL } from './src/pageMeta';

export default defineConfig({
	base: '/',
	plugins: [
		react(),
		{
			name: 'static-page-entrypoints',
			apply: 'build',
			async writeBundle(options) {
				const out = options.dir ?? 'dist';
				const shell = await readFile(resolve(out, 'index.html'), 'utf8');
				for (const [path, meta] of [
					...Object.entries(PAGE_META),
					['/404.html', NOT_FOUND_META] as const,
				]) {
					const notFound = path === '/404.html';
					const file = notFound
						? resolve(out, '404.html')
						: resolve(out, '.' + path, 'index.html');
					const html = shell
						.replace(/<title>[^<]*<\/title>/, `<title>${meta.title}</title>`)
						.replace(
							/<meta name="description" content="[^"]*"\s*\/?>/,
							`<meta name="description" content="${meta.description}">`,
						)
						.replace(
							'</head>',
							notFound
								? '<meta name="robots" content="noindex">\n</head>'
								: `<link rel="canonical" href="${SITE_URL}${path}">\n</head>`,
						);
					await mkdir(resolve(file, '..'), { recursive: true });
					await writeFile(file, html);
				}
			},
		},
	],
});
