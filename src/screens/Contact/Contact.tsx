import { useEffect, useRef, useState } from 'react';
import { DELAY, getDelay, hasEntrancePlayed } from '../../constants.ts';
import Github from '../../assets/images/icons/github/Github.tsx';
import Linkedin from '../../assets/images/icons/linkedin/Linkedin.tsx';
import HuggingFace from '../../assets/images/icons/hugging-face/HuggingFace.tsx';
import Heart from '../../assets/images/icons/heart/Heart.tsx';
import { useSparkle } from '../../hooks/useSparkle';
import './Contact.scss';

const SOCIAL_LINKS = [
	{
		label: 'GitHub',
		url: 'https://github.com/noah-hrbth',
		IconComponent: Github,
	},
	{
		label: 'LinkedIn',
		url: 'https://www.linkedin.com/in/noah-harborth-5b91541a1/',
		IconComponent: Linkedin,
	},
	{
		label: 'HuggingFace',
		url: 'https://huggingface.co/noah-hrbth',
		IconComponent: HuggingFace,
	},
];

const WEB3FORMS_ACCESS_KEY = '57fd0d01-bd28-41e8-a6f8-8bd113d17eb0';

const LABEL_DELAY_OFFSET = 0.3;

type SubmitState = 'idle' | 'submitting' | 'success' | 'error';

const SUBMIT_TIMEOUT_MS = 15_000;
const STATUS_TEXT = {
	idle: '',
	submitting: 'Sending your message…',
	success: 'Message sent. Thanks for getting in touch!',
	error:
		'Couldn’t send your message. Your draft is still here; please try again.',
} satisfies Record<SubmitState, string>;

function Contact() {
	const skipEntrance = hasEntrancePlayed();
	const pending = useRef<AbortController | null>(null);
	const [submitState, setSubmitState] = useState<SubmitState>('idle');

	useEffect(
		() => () => {
			const request = pending.current;
			pending.current = null;
			request?.abort();
		},
		[],
	);

	const {
		sparklePositions,
		sparkleColor,
		isHovering,
		handleMouseEnter,
		handleMouseLeave,
	} = useSparkle(4);

	const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
		e.preventDefault();
		if (pending.current) return;
		const form = e.currentTarget;
		const data = new FormData(form);
		const message = String(data.get('message') ?? '').trim();
		if (!message) {
			const textarea = form.elements.namedItem(
				'message',
			) as HTMLTextAreaElement;
			textarea.setCustomValidity('Please enter a message.');
			textarea.reportValidity();
			return;
		}
		data.set('message', message);

		const request = new AbortController();
		pending.current = request;
		const timeout = window.setTimeout(() => request.abort(), SUBMIT_TIMEOUT_MS);
		setSubmitState('submitting');

		try {
			const response = await fetch('https://api.web3forms.com/submit', {
				method: 'POST',
				body: data,
				signal: request.signal,
			});
			const result: unknown = await response.json();
			if (
				!response.ok ||
				!result ||
				typeof result !== 'object' ||
				!('success' in result) ||
				result.success !== true
			) {
				throw new Error('Message was not accepted');
			}
			if (pending.current === request) {
				form.reset();
				setSubmitState('success');
			}
		} catch {
			if (pending.current === request) setSubmitState('error');
		} finally {
			window.clearTimeout(timeout);
			if (pending.current === request) pending.current = null;
		}
	};

	return (
		<main className='contact'>
			<h1
				className='contact__heading fade-slide-in--top'
				style={{
					animationDelay: getDelay(DELAY.CONTACT_HEADING, skipEntrance),
				}}
			>
				contact me
			</h1>

			<div className='contact__socials'>
				{SOCIAL_LINKS.map((social, i) => (
					<a
						key={social.label}
						href={social.url}
						target='_blank'
						rel='noreferrer noopener'
						className='contact__social-link fade-scale-in'
						style={{
							animationDelay: getDelay(
								DELAY.CONTACT_ICONS_BASE,
								skipEntrance,
								i * 0.15,
							),
						}}
						aria-label={social.label}
					>
						<social.IconComponent size={32} />
					</a>
				))}
			</div>

			<form className='contact__form' onSubmit={(e) => void handleSubmit(e)}>
				<input type='hidden' name='access_key' value={WEB3FORMS_ACCESS_KEY} />

				<div className='contact__field'>
					<label
						htmlFor='email'
						className='contact__label fade-in'
						style={{
							animationDelay: getDelay(
								DELAY.CONTACT_EMAIL,
								skipEntrance,
								LABEL_DELAY_OFFSET,
							),
						}}
					>
						email
					</label>
					<input
						id='email'
						type='email'
						autoComplete='email'
						readOnly={submitState === 'submitting'}
						name='email'
						className='contact__input fade-slide-in--bottom'
						style={{
							animationDelay: getDelay(DELAY.CONTACT_EMAIL, skipEntrance),
						}}
						required
						placeholder='your@email.com'
					/>
				</div>

				<div className='contact__field'>
					<label
						htmlFor='message'
						className='contact__label fade-in'
						style={{
							animationDelay: getDelay(
								DELAY.CONTACT_MESSAGE,
								skipEntrance,
								LABEL_DELAY_OFFSET,
							),
						}}
					>
						message
					</label>
					<textarea
						id='message'
						name='message'
						className='contact__textarea fade-slide-in--bottom'
						style={{
							animationDelay: getDelay(DELAY.CONTACT_MESSAGE, skipEntrance),
						}}
						required
						placeholder='say hi...'
						rows={5}
						readOnly={submitState === 'submitting'}
						onInput={(event) => event.currentTarget.setCustomValidity('')}
					/>
				</div>

				<button
					type='submit'
					className='contact__submit fade-slide-in--bottom'
					style={{
						animationDelay: getDelay(DELAY.CONTACT_SUBMIT, skipEntrance),
					}}
					aria-disabled={submitState === 'submitting'}
					onMouseEnter={handleMouseEnter}
					onMouseLeave={handleMouseLeave}
					onFocus={handleMouseEnter}
					onBlur={handleMouseLeave}
				>
					<span>send message</span>
					{sparklePositions.map((pos, i) => (
						<span
							key={i}
							className={`sparkle${isHovering ? ' sparkle--active' : ''}`}
							style={
								{
									'--sparkle-index': i,
									'--sparkle-color': sparkleColor,
									top: pos.top,
									left: pos.left,
								} as React.CSSProperties
							}
						/>
					))}
				</button>
				<p className='contact__status' role='status' data-state={submitState}>
					{STATUS_TEXT[submitState]}
				</p>
			</form>
			<p
				className='contact__footer fade-in'
				style={{
					animationDelay: getDelay(DELAY.CONTACT_FOOTER, skipEntrance),
				}}
			>
				made with <Heart size={14} /> by me
			</p>
		</main>
	);
}

export default Contact;
