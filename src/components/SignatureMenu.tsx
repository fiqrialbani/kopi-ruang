import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FEATURED_MENU_ITEMS, MENU_ITEMS } from '../data/landing';

const EASE = [0.22, 1, 0.36, 1] as const;

export function SignatureMenu() {
  const [heroItem, ...supportingItems] = FEATURED_MENU_ITEMS;

  return (
    <section id="menu" className="py-16 md:py-24 lg:py-28">
      <div className="site-container">
        <div className="flex flex-col gap-6 border-b border-border pb-8 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <p className="eyebrow text-caramel-text">Menu Andalan</p>
            <h2 className="section-title mt-3 text-espresso">
              Lima favorit dari meja bar dan dapur pagi.
            </h2>
            <p className="mt-4 text-base text-muted">
              Cuplikan singkat menu yang paling sering dipesan. Daftar lengkap dan harga resmi
              tersedia di halaman menu atau langsung di kafe.
            </p>
          </div>

          <Link
            to="/menu"
            className="inline-flex min-h-12 shrink-0 items-center justify-center rounded-full bg-espresso px-6 text-sm font-medium text-ivory transition-colors duration-200 hover:bg-coffee active:scale-[0.98]"
          >
            Lihat Menu Lengkap ({MENU_ITEMS.length})
          </Link>
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-12">
          <motion.article
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: EASE }}
            className="group lg:col-span-5"
          >
            <Link to="/menu" className="block">
              <div className="overflow-hidden rounded-2xl bg-beige">
                <img
                  src={heroItem.image}
                  alt={heroItem.alt}
                  width={heroItem.width}
                  height={heroItem.height}
                  loading="lazy"
                  className="aspect-square w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <div className="mt-5 flex items-baseline justify-between gap-3">
                <span className="text-xs font-medium uppercase tracking-[0.12em] text-caramel-text">
                  {heroItem.note}
                </span>
                <span className="text-xs text-muted">{heroItem.category}</span>
              </div>
              <h3 className="mt-2 font-display text-3xl font-bold tracking-[-0.02em] text-espresso transition-colors group-hover:text-caramel-text md:text-[2.1rem]">
                {heroItem.name}
              </h3>
              <p className="mt-2.5 max-w-md text-[0.96875rem] leading-relaxed text-muted">
                {heroItem.description}
              </p>
            </Link>
          </motion.article>

          <div className="flex flex-col divide-y divide-border lg:col-span-7">
            {supportingItems.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.42, delay: idx * 0.05, ease: EASE }}
                className="group py-6 first:pt-0 last:pb-0"
              >
                <Link
                  to="/menu"
                  className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6"
                >
                  <div className="w-24 shrink-0 overflow-hidden rounded-[14px] bg-beige sm:w-28">
                    <img
                      src={item.image}
                      alt={item.alt}
                      width={item.width}
                      height={item.height}
                      loading="lazy"
                      className="aspect-square w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.05]"
                    />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="card-title text-espresso transition-colors group-hover:text-caramel-text">
                        {item.name}
                      </h3>
                      <span className="shrink-0 text-[11px] font-medium uppercase tracking-[0.11em] text-muted">
                        {item.note}
                      </span>
                    </div>
                    <p className="mt-2 max-w-lg text-sm leading-relaxed text-muted">
                      {item.description}
                    </p>
                  </div>
                </Link>
              </motion.article>
            ))}

            <div className="pt-7">
              <Link
                to="/menu"
                className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-espresso underline decoration-caramel-text underline-offset-4 transition-colors hover:text-caramel-text"
              >
                Jelajahi {MENU_ITEMS.length} menu Kopi, Non-Kopi, &amp; Pastry
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                  <path
                    d="M3 7H11M7.5 3.5L11 7L7.5 10.5"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
