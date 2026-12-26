import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { VISIT_INFO } from '../data/landing';

const EASE = [0.22, 1, 0.36, 1] as const;

const FAQ_ITEMS = [
  {
    question: 'Apakah Kopi Ruang kafe nyata?',
    answer:
      'Tidak. Kopi Ruang adalah proyek konsep fiktif untuk portofolio desain. Alamat, jam buka, kontak, dan harga di situs ini hanya contoh dan bukan layanan nyata.',
  },
  {
    question: 'Apakah bisa memesan meja lewat situs ini?',
    answer:
      'Belum. Formulir reservasi di halaman ini hanya pratinjau di browser. Data tidak dikirim ke mana pun dan bukan reservasi nyata.',
  },
  {
    question: 'Apakah ada pilihan non-kopi?',
    answer:
      'Ada. Selain kopi, menu mencakup matcha ceremonial dan cokelat hitam hangat. Daftar lengkapnya bisa dilihat di halaman Menu.',
  },
  {
    question: 'Apakah Kopi Ruang menjual produk secara online?',
    answer:
      'Tidak. Situs ini bukan toko online dan tidak memiliki keranjang atau pembayaran. Halaman Menu hanya untuk melihat pilihan sebelum berkunjung.',
  },
  {
    question: 'Apakah pilihan menu bisa berubah?',
    answer:
      'Dalam konsepnya, menu mengikuti musim dan ketersediaan bahan. Biji kopi berganti mengikuti panen, sementara pastry menyesuaikan buah dan rempah terbaik.',
  },
] as const;

interface ContactPageProps {
  onOpenReservation: () => void;
}

export function ContactPage({ onOpenReservation }: ContactPageProps) {
  useEffect(() => {
    document.title = 'Kontak | Kopi Ruang';
    return () => {
      document.title = 'Kopi Ruang | Kafe & Patiseri';
    };
  }, []);

  return (
    <div className="pt-10 pb-20 md:pt-16 md:pb-28">
      <div className="site-container">
        <header className="border-b border-border pb-10">
          <p className="eyebrow text-caramel-text">Kunjungan &amp; Kontak</p>
          <h1 className="hero-title mt-4 max-w-3xl text-espresso">
            Rencanakan kunjungan ke <em className="italic font-semibold">Kopi Ruang.</em>
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted">
            Pengunjung langsung selalu kami sambut. Kopi Ruang adalah kafe fiktif untuk proyek
            portofolio, jadi alamat, jam buka, dan kontak di halaman ini adalah contoh, bukan
            layanan nyata.
          </p>
        </header>

        <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-12">
          <section aria-labelledby="visit-info-title" className="lg:col-span-6">
            <h2 id="visit-info-title" className="section-title text-espresso">
              Informasi kunjungan.
            </h2>
            <dl className="mt-8 divide-y divide-border border-y border-border">
              {VISIT_INFO.map((detail) => (
                <div
                  key={detail.label}
                  className="grid gap-2 py-6 sm:grid-cols-[8rem_1fr] sm:gap-6"
                >
                  <dt className="text-xs font-medium uppercase tracking-[0.12em] text-caramel-text sm:pt-1.5">
                    {detail.label}
                  </dt>
                  <dd>
                    <p className="font-display text-2xl font-semibold tracking-[-0.02em] text-espresso">
                      {detail.value}
                    </p>
                    <p className="mt-1.5 max-w-md text-sm leading-relaxed text-muted">
                      {detail.hint}
                    </p>
                  </dd>
                </div>
              ))}
            </dl>
          </section>

          <motion.section
            aria-labelledby="reservation-info-title"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EASE }}
            className="self-start rounded-2xl border border-border bg-ivory p-6 sm:p-8 lg:col-span-5 lg:col-start-8"
          >
            <p className="eyebrow text-caramel-text">Reservasi</p>
            <h2
              id="reservation-info-title"
              className="mt-2 font-display text-3xl font-semibold tracking-[-0.02em] text-espresso sm:text-4xl"
            >
              Pesan meja
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted">
              Permintaan meja lewat situs ini masih berupa pratinjau. Formulir memeriksa nama,
              email, tanggal, dan jumlah tamu di browser, lalu menampilkan pratinjau permintaannya
              tanpa mengirim data ke mana pun.
            </p>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted">
              Siapkan tanggal kunjungan dan jumlah tamu sebelum membuka formulir.
            </p>
            <button
              type="button"
              onClick={onOpenReservation}
              className="mt-7 inline-flex min-h-12 w-full items-center justify-center rounded-full bg-espresso px-6 text-sm font-medium text-ivory transition-colors hover:bg-coffee active:scale-[0.98] sm:w-auto"
            >
              Buka formulir reservasi
            </button>
            <p className="mt-4 max-w-xl text-xs leading-relaxed text-muted">
              Ini adalah formulir demo untuk kafe fiktif, jadi pratinjau ini bukan reservasi nyata.
            </p>
            <Link
              to="/menu"
              className="mt-5 inline-flex min-h-11 items-center text-sm font-medium text-espresso underline decoration-coffee/60 underline-offset-4 transition-colors hover:text-coffee"
            >
              Lihat menu sebelum datang
            </Link>
          </motion.section>
        </div>
      </div>

      <section className="mt-16 bg-beige py-16 md:mt-24 md:py-24">
        <div className="site-container grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <motion.figure
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: EASE }}
            className="lg:col-span-6"
          >
            <div className="overflow-hidden rounded-2xl bg-sand/50">
              <img
                src="/gallery/obrolan-hangat.webp"
                alt="Dua orang memegang cangkir latte art hangat di meja kayu dengan sepiring croissant dan pastry"
                width={1200}
                height={900}
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
            <figcaption className="mt-2.5 text-sm text-muted-beige">
              Obrolan hangat ditemani dua cangkir latte dan panggangan pagi.
            </figcaption>
          </motion.figure>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: 0.08, ease: EASE }}
            className="max-w-xl lg:col-span-5 lg:col-start-8 lg:max-w-none"
          >
            <p className="eyebrow text-coffee">Sebelum datang</p>
            <h2 className="section-title mt-3 text-espresso">Hal yang perlu diketahui.</h2>
            <dl className="mt-7 space-y-6">
              <div>
                <dt className="font-display text-xl font-semibold text-espresso">
                  Kunjungan langsung
                </dt>
                <dd className="mt-1.5 text-sm leading-relaxed text-muted-beige">
                  Pengunjung langsung selalu kami sambut, tanpa perlu memesan lebih dulu.
                </dd>
              </div>
              <div>
                <dt className="font-display text-xl font-semibold text-espresso">
                  Permintaan meja
                </dt>
                <dd className="mt-1.5 text-sm leading-relaxed text-muted-beige">
                  Formulir reservasi di situs ini adalah pratinjau lokal. Data tidak dikirim ke mana
                  pun dan bukan reservasi nyata.
                </dd>
              </div>
              <div>
                <dt className="font-display text-xl font-semibold text-espresso">Harga menu</dt>
                <dd className="mt-1.5 text-sm leading-relaxed text-muted-beige">
                  Harga tidak dicantumkan di situs ini. Seluruh menu adalah bagian dari konsep
                  fiktif.
                </dd>
              </div>
            </dl>
          </motion.div>
        </div>
      </section>

      <section aria-labelledby="faq-title" className="site-container mt-16 md:mt-24">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: EASE }}
            className="lg:col-span-4"
          >
            <p className="eyebrow text-caramel-text">Tanya jawab</p>
            <h2 id="faq-title" className="section-title mt-3 text-espresso">
              Pertanyaan yang sering muncul.
            </h2>
            <p className="mt-5 max-w-sm text-base leading-relaxed text-muted">
              Jawaban singkat soal konsep kafe, reservasi, dan menu di situs ini.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: 0.08, ease: EASE }}
            className="border-t border-border lg:col-span-7 lg:col-start-6"
          >
            {FAQ_ITEMS.map((item) => (
              <details key={item.question} className="group border-b border-border">
                <summary className="flex min-h-14 list-none items-center justify-between gap-4 py-4 font-display text-xl font-semibold text-espresso transition-colors hover:text-coffee [&::-webkit-details-marker]:hidden">
                  <span>{item.question}</span>
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                    aria-hidden="true"
                    className="shrink-0 text-caramel-text transition-transform duration-200 group-open:rotate-45"
                  >
                    <path
                      d="M8 3v10M3 8h10"
                      stroke="currentColor"
                      strokeWidth="1.4"
                      strokeLinecap="round"
                    />
                  </svg>
                </summary>
                <p className="max-w-2xl pb-5 pr-8 text-sm leading-relaxed text-muted">
                  {item.answer}
                </p>
              </details>
            ))}
          </motion.div>
        </div>
      </section>

      <div className="site-container mt-12 md:mt-16">
        <div className="flex flex-col gap-5 border-t border-border pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-md text-sm leading-relaxed text-muted">
            Belum yakin mau duduk di mana? Lihat suasana ruang dan cerita di baliknya dulu.
          </p>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <Link
              to="/gallery"
              className="inline-flex min-h-11 items-center text-sm font-medium text-espresso underline decoration-coffee/60 underline-offset-4 transition-colors hover:text-coffee"
            >
              Lihat galeri
            </Link>
            <Link
              to="/story"
              className="inline-flex min-h-11 items-center text-sm font-medium text-espresso underline decoration-coffee/60 underline-offset-4 transition-colors hover:text-coffee"
            >
              Baca cerita kami
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
