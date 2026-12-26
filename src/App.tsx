import { useEffect, useState } from 'react';
import { Link, Route, Routes, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { SignatureMenu } from './components/SignatureMenu';
import { ReservationModal } from './components/ReservationModal';
import { GalleryLightbox } from './components/GalleryLightbox';
import { GalleryPage } from './pages/GalleryPage';
import { MenuPage } from './pages/MenuPage';
import { StoryPage } from './pages/StoryPage';
import { ContactPage } from './pages/ContactPage';
import {
  ALL_GALLERY_ITEMS,
  CONCEPT_DISCLAIMER,
  GALLERY_ITEMS,
  HIGHLIGHTS,
  VISIT_INFO,
} from './data/landing';

const EASE = [0.22, 1, 0.36, 1] as const;

function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash]);

  return null;
}

interface HomePageProps {
  onOpenReservation: () => void;
}

function HomePage({ onOpenReservation }: HomePageProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  return (
    <>
      <Hero />

      <section aria-label="Keunggulan kafe" className="border-y border-border py-10 md:py-12">
        <div className="site-container grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
          {HIGHLIGHTS.map((item, idx) => (
            <motion.div
              key={item.number}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, delay: idx * 0.06, ease: EASE }}
              className="flex flex-col gap-2"
            >
              <span className="font-display text-lg font-bold text-caramel-text">
                {item.number}
              </span>
              <h2 className="font-display text-2xl font-semibold text-espresso">{item.title}</h2>
              <p className="text-sm leading-relaxed text-muted">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <SignatureMenu />

      <section id="story" className="bg-beige py-16 md:py-24 lg:py-28">
        <div className="site-container grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: EASE }}
            className="lg:col-span-5"
          >
            <div className="overflow-hidden rounded-2xl bg-sand/50">
              <img
                src="/story/kitchen-bake.webp"
                alt="Tangan pembuat roti berlumur tepung membentuk adonan sourdough di atas meja kayu oak"
                width={864}
                height={1152}
                loading="lazy"
                className="aspect-3/4 w-full object-cover"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, delay: 0.1, ease: EASE }}
            className="lg:col-span-7"
          >
            <p className="eyebrow text-coffee">Dari Dapur Kami</p>
            <h2 className="section-title mt-3 max-w-xl text-espresso">
              Batch kecil yang dibentuk sebelum pintu dibuka.
            </h2>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-beige md:text-[1.0625rem]">
              Kopi Ruang memadukan kehangatan kafe lingkungan sekitar dengan ketelitian dapur roti
              kecil. Adonan dilaminasi dan dipanggang untuk pagi hari, sementara biji kopi berganti
              mengikuti panen yang terasa paling bersih di cangkir.
            </p>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-beige">
              Saat ruangan mulai terisi cahaya dan aroma mentega hangat, meja bar kami tetap
              sederhana: roti yang baik, seduhan yang terjaga, dan ruang yang cukup untuk
              berlama-lama.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/gallery"
                className="inline-flex min-h-11 items-center justify-center rounded-full bg-coffee px-6 text-sm font-medium text-ivory transition-colors hover:bg-espresso active:scale-[0.98]"
              >
                Lihat Semua Galeri
              </Link>
              <Link
                to="/menu"
                className="inline-flex min-h-11 items-center text-sm font-medium text-espresso underline decoration-coffee/60 underline-offset-4 transition-colors hover:text-coffee"
              >
                Lihat Menu Lengkap
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="gallery" className="py-16 md:py-24 lg:py-28">
        <div className="site-container">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-xl">
              <p className="eyebrow text-caramel-text">Suasana Kafe</p>
              <h2 className="section-title mt-3 text-espresso">
                Sudut tenang berbingkai kayu, linen, dan cahaya.
              </h2>
              <p className="mt-4 text-base text-muted">
                Pilih foto mana saja untuk melihat ukuran penuh dengan navigasi keyboard atau
                sentuh.
              </p>
            </div>
            <Link
              to="/gallery"
              className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-full border border-coffee/40 bg-ivory px-6 text-sm font-medium text-espresso transition-colors hover:border-espresso hover:bg-beige/60"
            >
              Lihat Semua Galeri ({ALL_GALLERY_ITEMS.length})
            </Link>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-12 md:gap-6">
            {GALLERY_ITEMS.map((item, index) => (
              <motion.figure
                key={item.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: index * 0.08, ease: EASE }}
                className={item.layoutClass}
              >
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
                    loading="lazy"
                    className={`${item.aspectClass} h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.025]`}
                  />
                </button>
                <figcaption className="mt-2.5 text-sm text-muted">{item.caption}</figcaption>
              </motion.figure>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="surface-dark bg-espresso py-16 text-ivory md:py-24">
        <div className="site-container grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="lg:col-span-6">
            <p className="eyebrow text-caramel-soft">Kunjungan &amp; Reservasi</p>
            <h2 className="section-title mt-3 text-ivory">
              Rencanakan pagi yang tenang di Kopi Ruang.
            </h2>
            <p className="mt-5 max-w-md text-base leading-relaxed text-sand">
              Pengunjung langsung selalu kami sambut, dan permintaan meja dapat dicoba melalui
              pratinjau di bawah. Kopi Ruang adalah kafe fiktif untuk proyek portofolio; alamat,
              jam buka, dan kontak di situs ini adalah contoh.
            </p>
            <button
              type="button"
              onClick={onOpenReservation}
              className="mt-8 inline-flex min-h-12 items-center justify-center rounded-full bg-ivory px-7 text-sm font-medium text-espresso transition-colors hover:bg-caramel-soft active:scale-[0.98]"
            >
              Pesan Meja
            </button>
          </div>

          <div className="border-t border-sand/25 pt-8 lg:col-span-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-12">
            <dl className="divide-y divide-sand/20">
              {VISIT_INFO.map((detail) => (
                <div
                  key={detail.label}
                  className="flex flex-col gap-1 py-4 first:pt-0 last:pb-0 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
                >
                  <dt className="text-xs font-medium uppercase tracking-[0.12em] text-caramel-soft">
                    {detail.label}
                  </dt>
                  <dd className="text-sm text-ivory/90">{detail.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <GalleryLightbox
        items={GALLERY_ITEMS}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </>
  );
}

export default function App() {
  const [reservationOpen, setReservationOpen] = useState(false);

  return (
    <div className="min-h-screen bg-cream text-espresso">
      <ScrollManager />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-espresso focus:px-5 focus:py-3 focus:text-sm focus:font-medium focus:text-ivory"
      >
        Loncat ke konten utama
      </a>

      <Header onOpenReservation={() => setReservationOpen(true)} />

      <main id="main-content">
        <Routes>
          <Route path="/" element={<HomePage onOpenReservation={() => setReservationOpen(true)} />} />
          <Route
            path="/menu"
            element={<MenuPage onOpenReservation={() => setReservationOpen(true)} />}
          />
          <Route
            path="/gallery"
            element={<GalleryPage onOpenReservation={() => setReservationOpen(true)} />}
          />
          <Route
            path="/story"
            element={<StoryPage onOpenReservation={() => setReservationOpen(true)} />}
          />
          <Route
            path="/contact"
            element={<ContactPage onOpenReservation={() => setReservationOpen(true)} />}
          />
          <Route path="*" element={<HomePage onOpenReservation={() => setReservationOpen(true)} />} />
        </Routes>
      </main>

      <footer className="surface-dark border-t border-sand/20 bg-espresso py-10 text-ivory">
        <div className="site-container flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-display text-2xl font-bold tracking-[0.02em] text-ivory">
              KOPI RUANG
            </p>
            <p className="mt-1 text-sm text-sand">
              Jurnal kafe hangat dan patiseri lingkungan sekitar.
            </p>
          </div>

          <p className="text-xs text-sand">© 2026 Kopi Ruang</p>
        </div>

        <div className="site-container mt-6 border-t border-sand/20 pt-5">
          <p className="max-w-3xl text-xs leading-relaxed text-sand">{CONCEPT_DISCLAIMER}</p>
        </div>
      </footer>

      <ReservationModal open={reservationOpen} onClose={() => setReservationOpen(false)} />
    </div>
  );
}
