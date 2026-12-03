import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router';
import { APP_ROUTES } from '../../constants';
import { getPagePath } from '../../pageMeta';
import NoahsLogo from '../../assets/images/noah_logo.png';
import CaretDown from '../../assets/images/icons/caret-down/CaretDown';
import ColorShuffleButton from '../ColorShuffleButton/ColorShuffleButton';
import './Header.scss';

function HeaderNavigation({ pathname }: { pathname: string }) {
	const [isOpen, setIsOpen] = useState(false);
	const disclosure = useRef<HTMLDivElement>(null);
	const trigger = useRef<HTMLButtonElement>(null);
	const currentPath = getPagePath(pathname);
	const label =
		APP_ROUTES.find(({ route }) => route === currentPath)?.name ?? 'pages';

	useEffect(() => {
		if (!isOpen) return;
		const dismiss = (event: PointerEvent) => {
			if (
				event.target instanceof Node &&
				!disclosure.current?.contains(event.target)
			) {
				setIsOpen(false);
			}
		};
		const escape = (event: KeyboardEvent) => {
			if (event.key !== 'Escape') return;
			event.preventDefault();
			setIsOpen(false);
			trigger.current?.focus();
		};
		document.addEventListener('pointerdown', dismiss);
		document.addEventListener('keydown', escape);
		return () => {
			document.removeEventListener('pointerdown', dismiss);
			document.removeEventListener('keydown', escape);
		};
	}, [isOpen]);

	return (
		<div
			className='header__container'
			ref={disclosure}
			onBlur={(event) => {
				if (
					event.relatedTarget &&
					!event.currentTarget.contains(event.relatedTarget)
				)
					setIsOpen(false);
			}}
		>
			<button
				type='button'
				className='header__trigger'
				ref={trigger}
				aria-label={`Navigation, current page: ${label}`}
				aria-expanded={isOpen}
				aria-controls='site-navigation'
				onClick={() => setIsOpen((open) => !open)}
			>
				{label}
				<span className='header__caret' aria-hidden='true'>
					<CaretDown size={10} />
				</span>
			</button>
			<nav
				id='site-navigation'
				className='header__nav'
				aria-label='Main navigation'
				hidden={!isOpen}
			>
				<ul>
					{APP_ROUTES.map(({ route, name }) => (
						<li key={route}>
							<Link
								to={route}
								aria-current={route === currentPath ? 'page' : undefined}
								onClick={(event) => {
									if (
										route === currentPath &&
										!event.metaKey &&
										!event.ctrlKey &&
										!event.shiftKey &&
										!event.altKey
									)
										trigger.current?.focus();
									setIsOpen(false);
								}}
							>
								{name}
							</Link>
						</li>
					))}
				</ul>
			</nav>
		</div>
	);
}

function Header() {
	const { key, pathname } = useLocation();

	return (
		<header className='header'>
			<NavLink
				end
				className='header__logo'
				to='/'
				aria-label='Noah Harborth, home'
			>
				<svg
					className='header__logo-img'
					viewBox='0 0 36 36'
					width={36}
					height={36}
					aria-hidden='true'
				>
					<defs>
						{/* Use the existing white line art as an alpha matte, without changing the favicon. */}
						<filter id='header-logo-alpha' colorInterpolationFilters='sRGB'>
							<feColorMatrix
								type='matrix'
								values='0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  .222 .749 .076 0 -.047'
							/>
						</filter>
					</defs>
					<image
						href={NoahsLogo}
						width={36}
						height={36}
						filter='url(#header-logo-alpha)'
					/>
				</svg>
			</NavLink>
			<span aria-hidden='true'>/</span>
			<HeaderNavigation key={key} pathname={pathname} />
			<ColorShuffleButton />
		</header>
	);
}

export default Header;
