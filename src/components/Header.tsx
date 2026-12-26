import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { NAV_LINKS } from '../data/landing';

interface HeaderProps {
  onOpenReservation: () => void;
}

export function Header({ onOpenReservation }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname, hash } = useLocation();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    closeRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        triggerRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  const handleCloseMenu = () => {
    setMenuOpen(false);
    triggerRef.current?.focus();
  };

  const isActive = (to: string) => {
    if (to === '/') return pathname === '/' && !hash;
    if (to.startsWith('/#')) return pathname === '/' && hash === to.slice(1);
    return pathname === to;
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'border-b border-border bg-cream/92 backdrop-blur-md'
          : 'border-b border-transparent bg-cream'
      }`}
    >
      <div className="site-container flex h-20 items-center justify-between gap-4">
        <Link
          to="/"
          className="font-display text-2xl font-bold tracking-[0.02em] text-espresso whitespace-nowrap"
        >
          KOPI RUANG
        </Link>

        <nav aria-label="Navigasi utama" className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((item) => {
            const active = isActive(item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                aria-current={active ? 'page' : undefined}
                className={`relative py-2 text-sm font-medium transition-colors duration-200 after:absolute after:bottom-1 after:left-0 after:h-px after:bg-caramel-text after:transition-[width] after:duration-200 ${
                  active
                    ? 'text-espresso after:w-full'
                    : 'text-espresso/80 hover:text-espresso after:w-0 hover:after:w-full'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenReservation}
            className="hidden min-h-11 items-center rounded-full bg-espresso px-5 text-sm font-medium text-ivory transition-colors duration-200 hover:bg-coffee active:scale-[0.98] sm:inline-flex"
          >
            Book a Table
          </button>

          <button
            ref={triggerRef}
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border bg-ivory px-4 text-sm font-medium text-espresso transition-colors duration-200 hover:border-coffee md:hidden"
          >
            <span>Menu</span>
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              aria-hidden="true"
              className="shrink-0"
            >
              <path
                d="M2.5 5H13.5M2.5 11H13.5"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-navigation"
            role="dialog"
            aria-modal="true"
            aria-label="Menu navigasi situs"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-50 flex flex-col justify-between bg-cream px-5 py-6 md:hidden"
          >
            <div className="flex items-center justify-between">
              <span className="font-display text-2xl font-bold tracking-[0.02em] text-espresso">
                KOPI RUANG
              </span>
              <button
                ref={closeRef}
                type="button"
                aria-label="Tutup menu navigasi"
                onClick={handleCloseMenu}
                className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-border bg-ivory text-espresso transition-colors hover:border-coffee"
              >
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                  <path
                    d="M4.5 4.5L13.5 13.5M13.5 4.5L4.5 13.5"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
            </div>

            <nav aria-label="Navigasi seluler" className="flex flex-col gap-2 py-8">
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setMenuOpen(false)}
                  aria-current={isActive(item.to) ? 'page' : undefined}
                  className="border-b border-border/70 py-4 font-display text-4xl font-semibold text-espresso transition-colors hover:text-caramel-text"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="pb-4">
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onOpenReservation();
                }}
                className="inline-flex min-h-12 w-full items-center justify-center rounded-full bg-espresso px-6 text-sm font-medium text-ivory transition-colors hover:bg-coffee active:scale-[0.98]"
              >
                Book a Table
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
