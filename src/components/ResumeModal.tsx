import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, Printer, X } from 'lucide-react';

const RESUME_URL = '/assets/resume/Amr_Khalafalla.pdf';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  const closeButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const previousFocus = document.activeElement;
    closeButton.current?.focus({ preventScroll: true });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      if (previousFocus instanceof HTMLElement) previousFocus.focus({ preventScroll: true });
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-2 backdrop-blur-md sm:p-6"
        >
          <motion.section
            role="dialog"
            aria-modal="true"
            aria-labelledby="portfolio-resume-title"
            data-lenis-prevent
            initial={{ opacity: 0, scale: 0.97, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 12 }}
            transition={{ duration: 0.2 }}
            onClick={(event) => event.stopPropagation()}
            className="flex h-[min(90dvh,54rem)] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-stroke bg-surface text-text-primary shadow-2xl sm:rounded-3xl"
          >
            <header className="flex shrink-0 flex-wrap items-center justify-between gap-x-6 gap-y-3 border-b border-stroke px-4 py-4 sm:px-6">
              <h2 id="portfolio-resume-title" className="font-display text-3xl italic sm:text-4xl">
                Resume
              </h2>
              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={RESUME_URL}
                  download
                  className="inline-flex items-center gap-1.5 rounded-full bg-text-primary px-3.5 py-2 text-xs font-medium text-bg transition-opacity hover:opacity-90"
                >
                  <Download className="size-4" aria-hidden="true" />
                  Download PDF
                </a>
                <a
                  href={RESUME_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Open PDF to print in a new tab"
                  className="inline-flex items-center gap-1.5 rounded-full border border-stroke bg-bg px-3.5 py-2 text-xs font-medium transition-colors hover:border-[#89AACC]"
                >
                  <Printer className="size-4" aria-hidden="true" />
                  Open / Print PDF
                </a>
                <button
                  ref={closeButton}
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume"
                  className="flex size-9 cursor-pointer items-center justify-center rounded-full border border-stroke bg-bg text-muted transition-colors hover:border-[#89AACC] hover:text-text-primary"
                >
                  <X className="size-4" aria-hidden="true" />
                </button>
              </div>
            </header>
            <iframe
              src={RESUME_URL}
              title="Amr's original resume PDF"
              className="block min-h-0 w-full flex-1 bg-bg"
            />
          </motion.section>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
