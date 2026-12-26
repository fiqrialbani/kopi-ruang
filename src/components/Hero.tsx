import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';

const EASE = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const mainImageY = useTransform(scrollYProgress, [0, 1], [0, 26]);
  const detailImageY = useTransform(scrollYProgress, [0, 1], [0, -22]);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="pt-8 pb-16 md:pt-14 md:pb-24 lg:pt-16 lg:pb-28"
    >
      <div className="site-container grid items-start gap-10 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-5 lg:pt-10">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EASE }}
            className="eyebrow text-caramel-text"
          >
            Kafe &amp; Patiseri
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: EASE }}
            className="hero-title mt-5 text-espresso"
          >
            Ruang kecil untuk <em className="italic font-semibold">berhenti sejenak.</em>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.16, ease: EASE }}
            className="mt-6 max-w-md text-base leading-relaxed text-muted md:text-[1.0625rem]"
          >
            Kopi spesialti yang diseduh saat dipesan, pastry hangat dari panggangan pagi, dan ruang
            taman yang tenang untuk memulai hari tanpa terburu-buru.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.24, ease: EASE }}
            className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <a
              href="#menu"
              className="inline-flex min-h-12 items-center justify-center rounded-full bg-espresso px-7 text-sm font-medium text-ivory transition-colors duration-200 hover:bg-coffee active:scale-[0.98]"
            >
              Lihat Menu
            </a>
            <Link
              to="/story"
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-coffee/40 bg-ivory px-7 text-sm font-medium text-espresso transition-colors duration-200 hover:border-espresso hover:bg-beige/60 active:scale-[0.98]"
            >
              Cerita Kami
            </Link>
          </motion.div>
        </div>

        <div className="relative lg:col-span-7">
          <motion.div
            style={{ y: mainImageY }}
            className="overflow-hidden rounded-2xl bg-beige"
          >
            <motion.img
              src="/gallery/hero-garden.webp"
              alt="Interior Kopi Ruang yang terang dengan meja kayu oak, dinding plester krem, dan tanaman halaman"
              width={1152}
              height={864}
              fetchPriority="high"
              initial={{ scale: 1.04, opacity: 0.92 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.65, ease: EASE }}
              className="aspect-[4/3] w-full object-cover"
            />
          </motion.div>

          {/* Elevation shadow separates the floating detail frame from the main hero photograph. */}
          <motion.figure
            style={{ y: detailImageY }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.22, ease: EASE }}
            className="relative -mt-12 ml-auto mr-3 w-[46%] max-w-[240px] rounded-[14px] bg-ivory p-2 shadow-[0_18px_40px_rgba(48,35,29,0.14)] sm:mr-6 sm:w-[38%] lg:-mt-28 lg:-ml-14 lg:mr-auto"
          >
            <div className="overflow-hidden rounded-[10px] bg-beige">
              <img
                src="/gallery/hero-detail.webp"
                alt="Cangkir keramik cappuccino buatan tangan di samping butter croissant di atas serbet linen"
                width={720}
                height={960}
                className="aspect-[3/4] w-full object-cover"
              />
            </div>
            <figcaption className="px-1.5 pt-2.5 pb-1 text-xs font-medium text-muted">
              Kopi &amp; panggangan pagi
            </figcaption>
          </motion.figure>
        </div>
      </div>
    </section>
  );
}
