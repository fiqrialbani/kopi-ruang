import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const EASE = [0.22, 1, 0.36, 1] as const;

interface StoryPageProps {
  onOpenReservation: () => void;
}

export function StoryPage({ onOpenReservation }: StoryPageProps) {
  useEffect(() => {
    document.title = 'Cerita | Kopi Ruang';
    return () => {
      document.title = 'Kopi Ruang | Kafe & Patiseri';
    };
  }, []);

  return (
    <div className="pt-10 pb-20 md:pt-16 md:pb-28">
      <div className="site-container">
        <header className="border-b border-border pb-10">
          <p className="eyebrow text-caramel-text">Cerita Kopi Ruang</p>
          <h1 className="hero-title mt-4 max-w-3xl text-espresso">
            Dapur pagi di balik <em className="italic font-semibold">secangkir Kopi Ruang.</em>
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted">
            Kopi Ruang adalah kafe dan patiseri bernuansa taman. Ceritanya berjalan dari satu
            rutinitas pagi: memanggang dalam batch kecil, menyeduh saat dipesan, lalu membuka pintu
            untuk siapa saja yang ingin duduk sebentar.
          </p>
        </header>

        <motion.figure
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: EASE }}
          className="mt-10 md:mt-12"
        >
          <div className="overflow-hidden rounded-2xl bg-beige">
            <img
              src="/gallery/hero-garden.webp"
              alt="Interior Kopi Ruang bernuansa taman dengan meja kayu oak, dinding plester krem, dan tanaman pot"
              width={1152}
              height={864}
              fetchPriority="high"
              className="aspect-[4/3] w-full object-cover md:aspect-[16/9]"
            />
          </div>
          <figcaption className="mt-3 flex flex-col gap-1 text-sm text-muted sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
            <span>Dinding krem hangat, kayu oak, dan tanaman di ruang utama.</span>
            <span className="shrink-0 text-xs font-medium uppercase tracking-[0.12em] text-caramel-text">
              Ruang utama
            </span>
          </figcaption>
        </motion.figure>
      </div>

      <section className="pt-16 pb-16 md:pt-24 md:pb-24">
        <div className="site-container grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: EASE }}
            className="lg:col-span-5"
          >
            <p className="eyebrow text-caramel-text">Ide</p>
            <h2 className="section-title mt-3 max-w-lg text-espresso">
              Kafe lingkungan dengan dapur roti kecil.
            </h2>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-muted md:text-[1.0625rem]">
              Kopi Ruang memadukan kehangatan kafe lingkungan sekitar dengan ketelitian dapur roti
              kecil. Dua hal itu berjalan bersamaan setiap hari: memanggang, menyeduh, lalu
              menyiapkan meja untuk pengunjung pertama.
            </p>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-muted">
              Saat ruangan mulai terisi cahaya dan aroma mentega hangat, meja bar tetap sederhana:
              roti yang baik, seduhan yang terjaga, dan ruang yang cukup untuk berlama-lama.
            </p>
          </motion.div>

          <motion.figure
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08, ease: EASE }}
            className="lg:col-span-6 lg:col-start-7"
          >
            <div className="overflow-hidden rounded-2xl bg-beige">
              <img
                src="/gallery/obrolan-hangat.webp"
                alt="Dua orang memegang cangkir latte art hangat di meja kayu dengan sepiring croissant dan pastry"
                width={1200}
                height={900}
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
            <figcaption className="mt-2.5 text-sm text-muted">
              Obrolan sore ditemani dua cangkir latte dan panggangan pagi.
            </figcaption>
          </motion.figure>
        </div>
      </section>

      <section className="bg-beige py-16 md:py-24">
        <div className="site-container grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <motion.figure
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: EASE }}
            className="max-w-xl lg:col-span-5 lg:max-w-none"
          >
            <div className="overflow-hidden rounded-2xl bg-sand/50">
              <img
                src="/gallery/sangrai-segar.webp"
                alt="Biji kopi panggang di mangkuk keramik krem di samping sendok ukur kuningan dan kain linen"
                width={900}
                height={900}
                loading="lazy"
                className="aspect-square w-full object-cover"
              />
            </div>
            <figcaption className="mt-2.5 text-sm text-muted-beige">
              Biji kopi panggang siap digiling untuk seduhan hari ini.
            </figcaption>
          </motion.figure>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: 0.08, ease: EASE }}
            className="lg:col-span-6 lg:col-start-7"
          >
            <p className="eyebrow text-coffee">Bahan</p>
            <h2 className="section-title mt-3 max-w-lg text-espresso">
              Bahan dipilih mengikuti panen dan musim.
            </h2>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-beige md:text-[1.0625rem]">
              Biji kopi berganti mengikuti panen yang terasa paling bersih di cangkir. Espresso
              panggang medium menjadi dasar racikan susu dan kopi dingin harian, sementara seduh
              manual single-origin disajikan untuk rasa buah yang bersih dan aroma floral ringan.
            </p>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-beige">
              Di dapur, mentega, kayu manis, dan kapulaga masuk ke roti pilin hangat. Pilihan
              non-kopi memakai matcha ceremonial dan cokelat hitam, sementara menu pastry
              menyesuaikan ketersediaan buah dan rempah terbaik.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="site-container grid items-center gap-12 lg:grid-cols-12 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: EASE }}
            className="lg:col-span-5"
          >
            <p className="eyebrow text-caramel-text">Adonan pagi</p>
            <h2 className="section-title mt-3 max-w-lg text-espresso">
              Dilaminasi dan dipanggang sebelum pintu dibuka.
            </h2>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-muted md:text-[1.0625rem]">
              Adonan dilaminasi dan dipanggang untuk pagi hari dalam batch kecil. Mentega, kayu
              manis, dan kapulaga masuk ke roti pilin hangat, sementara croissant dipanggang sampai
              renyah berlapis di luar dan lembut di dalam.
            </p>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-muted">
              Aroma mentega hangat dari dapur itu yang pertama menyambut saat pintu dibuka.
            </p>
          </motion.div>

          <motion.figure
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08, ease: EASE }}
            className="relative max-w-xl lg:col-span-6 lg:col-start-7 lg:max-w-none"
          >
            <div className="overflow-hidden rounded-2xl bg-beige">
              <img
                src="/story/kitchen-bake.webp"
                alt="Tangan pembuat roti berlumur tepung membentuk adonan sourdough di atas meja kayu oak"
                width={864}
                height={1152}
                loading="lazy"
                className="aspect-[4/5] w-full object-cover"
              />
            </div>
            {/* Offset detail frame repeats the homepage hero motif: single photo sits inside ivory border with soft elevation. */}
            <div className="absolute top-1/2 -left-4 hidden w-36 -translate-y-1/2 rounded-[14px] bg-ivory p-2 shadow-[0_18px_40px_rgba(48,35,29,0.14)] sm:block lg:-left-5 lg:w-44">
              <div className="overflow-hidden rounded-[10px] bg-beige">
                <img
                  src="/gallery/galeri-croissant-mentega.webp"
                  alt="Dua butter croissant keemasan di atas piring keramik lonjong dengan mangkuk kecil mentega"
                  width={900}
                  height={1200}
                  loading="lazy"
                  className="aspect-square w-full object-cover"
                />
              </div>
            </div>
            <figcaption className="mt-2.5 text-sm text-muted">
              Sourdough dibentuk di meja kayu, lalu dipanggang bersama pastry pagi lainnya.
            </figcaption>
          </motion.figure>
        </div>
      </section>

      <section className="pb-16 md:pb-24">
        <div className="site-container grid gap-10 lg:grid-cols-12 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: EASE }}
            className="lg:col-span-4 lg:pt-8"
          >
            <p className="eyebrow text-caramel-text">Ruang</p>
            <h2 className="section-title mt-3 text-espresso">
              Cahaya, kayu, dan tanaman hijau.
            </h2>
            <p className="mt-6 text-base leading-relaxed text-muted md:text-[1.0625rem]">
              Cahaya alami masuk lewat jendela, meja kayu oak dan tanaman hijau menemani setiap
              sudut duduk. Pilih bangku dekat jendela taman untuk pagi yang tenang, atau meja bundar
              untuk obrolan sore yang panjang.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-8 lg:col-start-5">
            <motion.figure
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, ease: EASE }}
            >
              <div className="overflow-hidden rounded-2xl bg-beige">
                <img
                  src="/gallery/sudut-ruang-nyaman.webp"
                  alt="Sudut duduk bundar kayu dengan dua kursi rotan dan lampu gantung krem di samping jendela"
                  width={900}
                  height={1200}
                  loading="lazy"
                  className="aspect-[3/4] w-full object-cover"
                />
              </div>
              <figcaption className="mt-2.5 text-sm text-muted">
                Sudut meja bundar di bawah bayangan cahaya pagi.
              </figcaption>
            </motion.figure>

            <motion.figure
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.1, ease: EASE }}
              className="sm:mt-12"
            >
              <div className="overflow-hidden rounded-2xl bg-beige">
                <img
                  src="/gallery/seduhan-dekat-jendela.webp"
                  alt="Dua gelas es kopi susu berdampingan di ambang jendela kayu berlatar dedaunan taman"
                  width={1200}
                  height={900}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
              <figcaption className="mt-2.5 text-sm text-muted">
                Dua gelas es kopi susu di tepi jendela taman.
              </figcaption>
            </motion.figure>
          </div>
        </div>
      </section>

      <section className="surface-dark bg-espresso py-16 text-ivory md:py-20">
        <div className="site-container flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="eyebrow text-caramel-soft">Berkunjung</p>
            <h2 className="section-title mt-3 text-ivory">Mampir dulu, kenali ruangnya.</h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-sand">
              Datang saat pagi untuk roti yang baru dipanggang, atau sore untuk seduhan yang lebih
              tenang. Pratinjau permintaan meja tersedia lewat tombol Pesan Meja, dan pengunjung
              langsung selalu disambut.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={onOpenReservation}
              className="inline-flex min-h-12 items-center justify-center rounded-full bg-ivory px-6 text-sm font-medium text-espresso transition-colors hover:bg-caramel-soft active:scale-[0.98]"
            >
              Pesan Meja
            </button>
            <Link
              to="/menu"
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-sand/40 px-6 text-sm font-medium text-ivory transition-colors hover:border-ivory hover:bg-coffee"
            >
              Lihat Menu
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
