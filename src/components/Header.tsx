import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { NAV_LINKS } from '../data/landing';

interface HeaderProps {
  onOpenReservation: () => void;
}

const EASE = [0.22, 1, 0.36, 1] as const;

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
    setMenuOpen(false);
  }, [pathname, hash]);

  useEffect(() => {
    if (!menuOpen) return;
    const focusTimer = window.setTimeout(() => closeRef.current?.focus(), 40);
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
      window.clearTimeout(focusTimer);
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
    <>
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

          <div className="flex items-center gap-2.5">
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
              className="inline-flex min-h-11 items-center gap-2.5 rounded-full border border-border bg-ivory px-4 text-sm font-medium text-espresso transition-colors duration-200 hover:border-coffee active:scale-[0.97] md:hidden"
            >
              <span>{menuOpen ? 'Tutup' : 'Menu'}</span>
              <span className="relative flex h-3.5 w-4 flex-col justify-between" aria-hidden="true">
                <motion.span
                  animate={menuOpen ? { y: 6, rotate: 45 } : { y: 0, rotate: 0 }}
                  transition={{ duration: 0.2, ease: EASE }}
                  className="block h-[1.5px] w-full origin-center rounded-full bg-espresso"
                />
                <motion.span
                  animate={menuOpen ? { opacity: 0, scaleX: 0.4 } : { opacity: 1, scaleX: 1 }}
                  transition={{ duration: 0.16, ease: EASE }}
                  className="block h-[1.5px] w-3/4 self-end rounded-full bg-caramel-text"
                />
                <motion.span
                  animate={menuOpen ? { y: -6.5, rotate: -45 } : { y: 0, rotate: 0 }}
                  transition={{ duration: 0.2, ease: EASE }}
                  className="block h-[1.5px] w-full origin-center rounded-full bg-espresso"
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Rendered outside <header> so backdrop-blur on scroll never traps fixed positioning. */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-navigation"
            role="dialog"
            aria-modal="true"
            aria-label="Menu navigasi situs"
            initial={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
            animate={{ opacity: 1, clipPath: 'inset(0 0 0% 0)' }}
            exit={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.32, ease: EASE }}
            className="surface-dark fixed inset-0 z-50 flex h-dvh flex-col justify-between overflow-y-auto bg-espresso px-5 pt-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] text-ivory md:hidden"
          >
            <div className="flex h-12 items-center justify-between border-b border-sand/20 pb-4">
              <span className="font-display text-2xl font-bold tracking-[0.02em] text-ivory">
                KOPI RUANG
              </span>
              <button
                ref={closeRef}
                type="button"
                aria-label="Tutup menu navigasi"
                onClick={handleCloseMenu}
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-sand/35 bg-coffee/50 px-4 text-sm font-medium text-ivory transition-colors hover:border-ivory hover:bg-coffee active:scale-[0.97]"
              >
                <span>Tutup</span>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path
                    d="M4 4L12 12M12 4L4 12"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
            </div>

            <nav aria-label="Navigasi seluler" className="my-auto flex flex-col py-6">
              {NAV_LINKS.map((item, index) => {
                const active = isActive(item.to);
                return (
                  <motion.div
                    key={item.to}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.28, delay: 0.06 + index * 0.04, ease: EASE }}
                  >
                    <Link
                      to={item.to}
                      onClick={() => setMenuOpen(false)}
                      aria-current={active ? 'page' : undefined}
                      className="group flex items-baseline justify-between border-b border-sand/15 py-4 transition-colors"
                    >
                      <span className="flex items-baseline gap-4">
                        <span className="font-display text-sm font-semibold text-caramel-soft">
                          0{index + 1}
                        </span>
                        <span
                          className={`font-display text-[2.1rem] leading-none font-bold transition-colors ${
                            active
                              ? 'text-caramel-soft'
                              : 'text-ivory group-hover:text-caramel-soft'
                          }`}
                        >
                          {item.label}
                        </span>
                      </span>
                      {active && (
                        <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-caramel-soft">
                          Aktif
                        </span>
                      )}
                    </Link>
                  </motion.div>
                );
              })}
            </nav>

            <div className="space-y-4 border-t border-sand/20 pt-5">
              <p className="text-xs tracking-[0.06em] text-sand">
                Kafe &amp; Patiseri · Kopi Ruang
              </p>
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onOpenReservation();
                }}
                className="inline-flex min-h-12 w-full items-center justify-center rounded-full bg-ivory px-6 text-sm font-medium text-espresso transition-colors hover:bg-caramel-soft active:scale-[0.98]"
              >
                Book a Table
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
