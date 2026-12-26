import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { GalleryLightbox } from '../components/GalleryLightbox';
import { ALL_GALLERY_ITEMS, type GalleryCategory } from '../data/landing';

const CATEGORIES: GalleryCategory[] = ['Semua', 'Ruang', 'Minuman', 'Pastry'];
const EASE = [0.22, 1, 0.36, 1] as const;

interface GalleryPageProps {
  onOpenReservation: () => void;
}

export function GalleryPage({ onOpenReservation }: GalleryPageProps) {
  const [active, setActive] = useState<GalleryCategory>('Semua');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    document.title = 'Galeri | Kopi Ruang';
    return () => {
      document.title = 'Kopi Ruang | Kafe & Patiseri';
    };
  }, []);

  const visibleItems =
    active === 'Semua'
      ? ALL_GALLERY_ITEMS
      : ALL_GALLERY_ITEMS.filter((item) => item.category === active);

  const handleFilterChange = (category: GalleryCategory) => {
    setActive(category);
    setLightboxIndex(null);
  };

  return (
    <div className="pt-10 pb-20 md:pt-16 md:pb-28">
      <div className="site-container">
        <div className="border-b border-border pb-10">
          <p className="eyebrow text-caramel-text">Arsip Visual</p>
          <h1 className="hero-title mt-4 max-w-3xl text-espresso">
            Galeri <em className="italic font-semibold">Kopi Ruang.</em>
          </h1>
          <div className="mt-6 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <p className="max-w-lg text-base leading-relaxed text-muted">
              Potret ruang utama, meja bar pagi, dan panggangan segar dalam cahaya alami. Klik foto
              mana saja untuk melihat ukuran penuh dengan navigasi keyboard.
            </p>
            <div
              role="tablist"
              aria-label="Saring foto galeri berdasarkan kategori"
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
                    onClick={() => handleFilterChange(category)}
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
          </div>
        </div>

        <p className="mt-6 text-sm text-muted">
          Menampilkan {visibleItems.length} dari {ALL_GALLERY_ITEMS.length} foto.
        </p>

        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            role="tabpanel"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.24, ease: EASE }}
            className="mt-6 columns-1 gap-6 sm:columns-2 lg:columns-3"
          >
            {visibleItems.map((item, index) => (
              <figure key={item.id} className="mb-8 break-inside-avoid">
                <button
                  type="button"
                  onClick={() => setLightboxIndex(index)}
                  aria-label={`Buka foto: ${item.caption}`}
                  className="group block w-full overflow-hidden rounded-2xl bg-beige text-left"
                >
                  <img
                    src={item.image}
                    alt={item.alt}
                    width={item.width}
                    height={item.height}
                    loading={index < 3 ? 'eager' : 'lazy'}
                    fetchPriority={index === 0 ? 'high' : undefined}
                    className="h-auto w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.025]"
                  />
                </button>
                <figcaption className="mt-2.5 flex items-baseline justify-between gap-3">
                  <span className="text-sm leading-snug text-espresso/90">{item.caption}</span>
                  <span className="shrink-0 text-[11px] font-medium uppercase tracking-[0.1em] text-muted">
                    {item.category}
                  </span>
                </figcaption>
              </figure>
            ))}
          </motion.div>
        </AnimatePresence>

        <section className="mt-16 flex flex-col gap-6 border-t border-border pt-10 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="section-title text-espresso">Ingin melihat suasananya langsung?</h2>
            <p className="mt-2 text-sm text-muted">
              Pratinjau permintaan meja atau kembali menjelajahi halaman utama.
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
              to="/"
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-coffee/40 bg-ivory px-6 text-sm font-medium text-espresso transition-colors hover:border-espresso hover:bg-beige/60"
            >
              Kembali ke Beranda
            </Link>
          </div>
        </section>
      </div>

      <GalleryLightbox
        items={visibleItems}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </div>
  );
}
