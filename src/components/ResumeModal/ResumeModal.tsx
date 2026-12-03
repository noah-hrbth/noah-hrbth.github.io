import { useEffect, useRef } from 'react';
import Download from '../../assets/images/icons/download/Download';
import Times from '../../assets/images/icons/times/Times';
import './ResumeModal.scss';

interface ResumeModalProps {
	isOpen: boolean;
	onClose: () => void;
	src: string;
	downloadSrc: string;
}

const ResumeModal = ({
	isOpen,
	onClose,
	src,
	downloadSrc,
}: ResumeModalProps) => {
	const dialogRef = useRef<HTMLDialogElement>(null);
	const closeButtonRef = useRef<HTMLButtonElement>(null);
	const iframeRef = useRef<HTMLIFrameElement>(null);
	const pressedOutsideRef = useRef(false);

	useEffect(() => {
		const dialog = dialogRef.current;
		if (!isOpen || !dialog) return;

		const trigger = document.activeElement;
		const previousOverflow = document.body.style.overflow;
		dialog.showModal();
		document.body.classList.add('modal-open');
		document.body.style.overflow = 'hidden';
		closeButtonRef.current?.focus();

		return () => {
			dialog.close();
			document.body.classList.remove('modal-open');
			document.body.style.overflow = previousOverflow;
			if (trigger instanceof HTMLElement && trigger.isConnected) {
				trigger.focus({ preventScroll: true });
			}
		};
	}, [isOpen]);

	useEffect(() => {
		const iframe = iframeRef.current;
		if (!isOpen || !iframe) return;

		let previewDocument: Document | null = null;
		const handlePreviewKey = (event: KeyboardEvent) => {
			if (event.key === 'Escape') {
				event.preventDefault();
				onClose();
			}
		};
		const listenToPreview = () => {
			previewDocument?.removeEventListener('keydown', handlePreviewKey);
			previewDocument = iframe.contentDocument;
			previewDocument?.addEventListener('keydown', handlePreviewKey);
		};
		listenToPreview();
		iframe.addEventListener('load', listenToPreview);
		return () => {
			iframe.removeEventListener('load', listenToPreview);
			previewDocument?.removeEventListener('keydown', handlePreviewKey);
		};
	}, [isOpen, onClose]);

	return (
		<dialog
			ref={dialogRef}
			className='resume-modal__content'
			aria-labelledby='resume-title'
			onCancel={(event) => {
				event.preventDefault();
				onClose();
			}}
			onPointerDown={(event) => {
				pressedOutsideRef.current = event.target === event.currentTarget;
			}}
			onClick={(event) => {
				if (pressedOutsideRef.current && event.target === event.currentTarget) {
					onClose();
				}
				pressedOutsideRef.current = false;
			}}
		>
			{isOpen && (
				<div className='resume-modal__panel'>
					<div className='resume-modal__toolbar'>
						<h2 id='resume-title' className='resume-modal__title'>
							Resume
						</h2>
						<div className='resume-modal__actions'>
							<a href={downloadSrc} target='_blank' rel='noopener noreferrer'>
								Open PDF
								<span className='resume-modal__sr-only'> in a new tab</span>
							</a>
							<a
								className='resume-modal__icon-button'
								href={downloadSrc}
								download='NoahHarborthResume.pdf'
								aria-label='Download resume'
							>
								<Download size={18} />
							</a>
							<button
								ref={closeButtonRef}
								className='resume-modal__icon-button'
								type='button'
								onClick={onClose}
								aria-label='Close resume'
							>
								<Times size={18} />
							</button>
						</div>
					</div>
					<iframe
						ref={iframeRef}
						src={src}
						title='Resume preview'
						className='resume-modal__iframe'
					/>
				</div>
			)}
		</dialog>
	);
};

export default ResumeModal;
