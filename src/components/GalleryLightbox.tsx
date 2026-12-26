import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import type { GalleryItem } from '../data/landing';

interface GalleryLightboxProps {
  items: GalleryItem[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (nextIndex: number) => void;
}

export function GalleryLightbox({
  items,
  activeIndex,
  onClose,
  onChangeIndex,
}: GalleryLightboxProps) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);
  const isOpen = activeIndex !== null;

  useEffect(() => {
    if (!isOpen) return;
    openerRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    closeRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = prevOverflow;
      openerRef.current?.focus();
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight' && activeIndex !== null) {
        onChangeIndex((activeIndex + 1) % items.length);
      } else if (event.key === 'ArrowLeft' && activeIndex !== null) {
        onChangeIndex((activeIndex - 1 + items.length) % items.length);
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeIndex, isOpen, items.length, onChangeIndex, onClose]);

  const current = activeIndex !== null ? items[activeIndex] : null;

  return (
    <AnimatePresence>
      {current && activeIndex !== null && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Penampil foto galeri"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="surface-dark fixed inset-0 z-50 flex items-center justify-center bg-espresso/92 p-4 sm:p-8"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onClick={(event) => event.stopPropagation()}
            className="w-full max-w-4xl"
          >
            <div className="mb-4 flex items-center justify-between text-ivory">
              <span className="text-xs font-medium tracking-[0.12em] uppercase text-sand">
                {activeIndex + 1} / {items.length}
              </span>
              <button
                ref={closeRef}
                type="button"
                aria-label="Tutup penampil galeri"
                onClick={onClose}
                className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-sand/40 text-ivory transition-colors hover:border-ivory hover:bg-coffee"
              >
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                  <path
                    d="M4.5 4.5L13.5 13.5M13.5 4.5L4.5 13.5"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
            </div>

            <div className="overflow-hidden rounded-2xl bg-coffee">
              <img
                src={current.image}
                alt={current.alt}
                width={current.width}
                height={current.height}
                className="max-h-[68dvh] w-full object-contain"
              />
            </div>

            <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-ivory/90">{current.caption}</p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Foto sebelumnya"
                  onClick={() => onChangeIndex((activeIndex - 1 + items.length) % items.length)}
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-sand/40 px-4 text-sm font-medium text-ivory transition-colors hover:border-ivory hover:bg-coffee"
                >
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                    <path
                      d="M8.5 3.5L5 7L8.5 10.5"
                      stroke="currentColor"
                      strokeWidth="1.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  Sebelumnya
                </button>
                <button
                  type="button"
                  aria-label="Foto berikutnya"
                  onClick={() => onChangeIndex((activeIndex + 1) % items.length)}
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-sand/40 px-4 text-sm font-medium text-ivory transition-colors hover:border-ivory hover:bg-coffee"
                >
                  Berikutnya
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                    <path
                      d="M5.5 3.5L9 7L5.5 10.5"
                      stroke="currentColor"
                      strokeWidth="1.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
