import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { MENU_ITEMS, type MenuCategory, type MenuItem } from '../data/landing';

const CATEGORIES: MenuCategory[] = ['Semua', 'Kopi', 'Non-Kopi', 'Pastry'];
const GROUP_ORDER: Array<{ key: Exclude<MenuCategory, 'Semua'>; number: string; lead: string }> = [
  {
    key: 'Kopi',
    number: '01',
    lead: 'Espresso panggang medium, seduh manual single-origin, dan racikan dingin harian.',
  },
  {
    key: 'Non-Kopi',
    number: '02',
    lead: 'Pilihan tenang berbasis matcha ceremonial dan cokelat hitam hangat.',
  },
  {
    key: 'Pastry',
    number: '03',
    lead: 'Dipanggang dalam batch kecil setiap pagi dari mentega dan rempah pilihan.',
  },
];

const EASE = [0.22, 1, 0.36, 1] as const;

interface MenuPageProps {
  onOpenReservation: () => void;
}

function MenuRow({ item }: { item: MenuItem }) {
  return (
    <article className="group flex items-start gap-4 border-b border-border pb-6 sm:gap-5">
      <div className="w-24 shrink-0 overflow-hidden rounded-[14px] bg-beige sm:w-28">
        <img
          src={item.image}
          alt={item.alt}
          width={item.width}
          height={item.height}
          loading="lazy"
          className="aspect-square w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
        />
      </div>
      <div className="min-w-0 flex-1 pt-0.5">
        <span className="text-[11px] font-medium uppercase tracking-[0.11em] text-caramel-text">
          {item.note}
        </span>
        <h3 className="card-title mt-1 text-espresso">{item.name}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">{item.description}</p>
      </div>
    </article>
  );
}

export function MenuPage({ onOpenReservation }: MenuPageProps) {
  const [active, setActive] = useState<MenuCategory>('Semua');
  const [query, setQuery] = useState('');

  useEffect(() => {
    document.title = 'Menu | Kopi Ruang';
    return () => {
      document.title = 'Kopi Ruang | Kafe & Patiseri';
    };
  }, []);

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return MENU_ITEMS.filter((item) => {
      const matchCategory = active === 'Semua' || item.category === active;
      if (!matchCategory) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.note.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
      );
    });
  }, [active, query]);

  const groups = useMemo(() => {
    return GROUP_ORDER.filter((group) => active === 'Semua' || group.key === active)
      .map((group) => ({
        ...group,
        items: filteredItems.filter((item) => item.category === group.key),
      }))
      .filter((group) => group.items.length > 0);
  }, [active, filteredItems]);

  const handleReset = () => {
    setQuery('');
    setActive('Semua');
  };

  return (
    <div className="pt-10 pb-20 md:pt-16 md:pb-28">
      <div className="site-container">
        <header className="border-b border-border pb-10">
          <p className="eyebrow text-caramel-text">Buku Menu</p>
          <h1 className="hero-title mt-4 max-w-3xl text-espresso">
            Menu <em className="italic font-semibold">Kopi Ruang.</em>
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted">
            Seluruh pilihan minuman dan panggangan pagi kami disiapkan segar setiap hari. Harga
            resmi tercantum langsung di meja bar kafe.
          </p>

          <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div
              role="tablist"
              aria-label="Saring menu berdasarkan kategori"
              className="flex items-center gap-2 overflow-x-auto pb-1"
            >
              {CATEGORIES.map((category) => {
                const selected = active === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActive(category)}
                    className={`min-h-11 shrink-0 rounded-full px-5 text-sm font-medium transition-colors duration-200 ${
                      selected
                        ? 'bg-espresso text-ivory'
                        : 'border border-border bg-ivory text-espresso hover:border-coffee'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:max-w-xs">
              <label htmlFor="menu-search" className="sr-only">
                Cari menu kopi, matcha, atau pastry
              </label>
              <input
                id="menu-search"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Cari menu (mis. oat, matcha)..."
                className="min-h-11 w-full rounded-full border border-border bg-ivory py-2 pl-4 pr-10 text-sm text-espresso placeholder:text-muted/85"
              />
              {query && (
                <button
                  type="button"
                  aria-label="Hapus pencarian"
                  onClick={() => setQuery('')}
                  className="absolute right-1.5 top-1/2 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full text-espresso/75 transition-colors hover:bg-beige hover:text-espresso"
                >
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                    <path
                      d="M3.5 3.5L10.5 10.5M10.5 3.5L3.5 10.5"
                      stroke="currentColor"
                      strokeWidth="1.4"
                      strokeLinecap="round"
                    />
                  </svg>
                </button>
              )}
            </div>
          </div>
        </header>

        <p className="mt-6 text-sm text-muted">
          Menampilkan {filteredItems.length} dari {MENU_ITEMS.length} menu.
        </p>

        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            role="tabpanel"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: EASE }}
            className="mt-10"
          >
            {groups.length === 0 ? (
              <div className="rounded-2xl border border-border bg-ivory px-6 py-14 text-center">
                <h2 className="font-display text-2xl font-semibold text-espresso">
                  Menu tidak ditemukan
                </h2>
                <p className="mt-2 text-sm text-muted">
                  Tidak ada item yang cocok dengan &ldquo;{query.trim()}&rdquo; pada kategori{' '}
                  {active}.
                </p>
                <button
                  type="button"
                  onClick={handleReset}
                  className="mt-6 inline-flex min-h-11 items-center justify-center rounded-full bg-espresso px-6 text-sm font-medium text-ivory transition-colors hover:bg-coffee"
                >
                  Reset filter
                </button>
              </div>
            ) : (
              <div className="space-y-16 md:space-y-20">
                {groups.map((group) => (
                  <section key={group.key} aria-labelledby={`menu-group-${group.key}`}>
                    <div className="mb-8 flex flex-col gap-3 border-b border-espresso/20 pb-5 sm:flex-row sm:items-end sm:justify-between">
                      <div>
                        <span className="font-display text-lg font-bold text-caramel-text">
                          {group.number}
                        </span>
                        <h2
                          id={`menu-group-${group.key}`}
                          className="section-title mt-1 text-espresso"
                        >
                          {group.key}
                        </h2>
                      </div>
                      <p className="max-w-md text-sm leading-relaxed text-muted">{group.lead}</p>
                    </div>

                    <div className="grid gap-x-12 gap-y-8 md:grid-cols-2">
                      {group.items.map((item) => (
                        <MenuRow key={item.id} item={item} />
                      ))}
                    </div>
                  </section>
                ))}
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        <section className="mt-20 flex flex-col gap-6 rounded-2xl bg-beige px-6 py-10 sm:px-10 md:flex-row md:items-center md:justify-between">
          <div className="max-w-lg">
            <p className="eyebrow text-coffee">Kunjungan</p>
            <h2 className="section-title mt-2 text-espresso">
              Siap mencoba langsung di meja bar?
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-beige">
              Cek foto suasana ruang kami atau kirim pratinjau permintaan meja sebelum berkunjung.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={onOpenReservation}
              className="inline-flex min-h-12 items-center justify-center rounded-full bg-espresso px-6 text-sm font-medium text-ivory transition-colors hover:bg-coffee active:scale-[0.98]"
            >
              Pesan Meja
            </button>
            <Link
              to="/gallery"
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-coffee/40 bg-ivory px-6 text-sm font-medium text-espresso transition-colors hover:border-espresso"
            >
              Lihat Galeri
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
