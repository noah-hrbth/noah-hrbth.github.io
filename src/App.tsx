import { useEffect, useLayoutEffect, useRef } from 'react';
import { BrowserRouter, Link, Routes, Route, useLocation } from 'react-router';
import { BlobColorsProvider } from './contexts/BlobColorsContext';
import { PAGE_META, NOT_FOUND_META, SITE_URL, getPagePath } from './pageMeta';
import Home from './screens/Home/Home';
import Projects from './screens/Projects/Projects';
import Contact from './screens/Contact/Contact';
import Header from './components/Header/Header';
import Background from './components/Background/Background';
import Cursor from './components/Cursor/Cursor';
import './styles/index.scss';

function NotFound() {
	return (
		<main className='not-found'>
			<h1>Page not found</h1>
			<p>This address doesn’t match a page on the portfolio.</p>
			<Link to='/'>Back to home</Link>
		</main>
	);
}

function Pages() {
	const { pathname } = useLocation();
	const previousPath = useRef(pathname);
	const contentRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		const path = getPagePath(pathname);
		const meta = path ? PAGE_META[path] : NOT_FOUND_META;
		document.title = meta.title;
		document
			.querySelector('meta[name="description"]')
			?.setAttribute('content', meta.description);
		let canonical = document.querySelector<HTMLLinkElement>(
			'link[rel="canonical"]',
		);
		if (path && !canonical) {
			canonical = document.createElement('link');
			canonical.rel = 'canonical';
			document.head.append(canonical);
		}
		if (path && canonical) canonical.href = SITE_URL + path;
		else canonical?.remove();

		let robots = document.querySelector<HTMLMetaElement>('meta[name="robots"]');
		if (path) robots?.remove();
		else if (!robots) {
			robots = document.createElement('meta');
			robots.name = 'robots';
			robots.content = 'noindex';
			document.head.append(robots);
		}
	}, [pathname]);

	useLayoutEffect(() => {
		const content = contentRef.current;
		const main = content?.querySelector('main');
		if (!content || !main) return;
		main.id = 'main-content';
		main.tabIndex = -1;
		if (previousPath.current !== pathname) {
			previousPath.current = pathname;
			content.scrollTop = 0;
			main.focus({ preventScroll: true });
		}
	}, [pathname]);

	return (
		<>
			<a href='#main-content' className='skip-link'>
				Skip to content
			</a>
			<Header />
			<div className='layout__content' ref={contentRef}>
				<Routes>
					<Route path='/' element={<Home />} />
					<Route path='/projects' element={<Projects />} />
					<Route path='/contact' element={<Contact />} />
					<Route path='*' element={<NotFound />} />
				</Routes>
			</div>
		</>
	);
}

function App() {
	return (
		<BrowserRouter>
			<BlobColorsProvider>
				<div className='app'>
					<Background />
					<Cursor />
					<div className='layout'>
						<Pages />
					</div>
				</div>
			</BlobColorsProvider>
		</BrowserRouter>
	);
}

export default App;
