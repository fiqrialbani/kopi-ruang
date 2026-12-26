import { useEffect, useRef, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

interface ReservationModalProps {
  open: boolean;
  onClose: () => void;
}

interface FormState {
  name: string;
  email: string;
  date: string;
  guests: string;
  notes: string;
}

const INITIAL_FORM: FormState = {
  name: '',
  email: '',
  date: '',
  guests: '2',
  notes: '',
};

export function ReservationModal({ open, onClose }: ReservationModalProps) {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const nameRef = useRef<HTMLInputElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);

  const handleClose = () => {
    setError('');
    setSubmitted(false);
    setForm(INITIAL_FORM);
    onClose();
  };

  useEffect(() => {
    if (!open) return;
    openerRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const focusTimer = window.setTimeout(() => nameRef.current?.focus(), 40);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
      openerRef.current?.focus();
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setError('');
        setSubmitted(false);
        setForm(INITIAL_FORM);
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose, open]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!form.name.trim()) {
      setError('Mohon isi nama Anda terlebih dahulu.');
      return;
    }
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setError('Mohon masukkan alamat email yang valid.');
      return;
    }
    if (!form.date) {
      setError('Mohon pilih tanggal kunjungan.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="reservation-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={handleClose}
          className="fixed inset-0 z-50 flex items-end justify-center bg-espresso/60 p-0 sm:items-center sm:p-6"
        >
          {/* Elevation shadow separates the modal sheet from the dimmed page background. */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            onClick={(event) => event.stopPropagation()}
            className="max-h-[92dvh] w-full max-w-lg overflow-y-auto rounded-t-2xl bg-ivory p-6 shadow-[0_24px_60px_rgba(48,35,29,0.28)] sm:rounded-2xl sm:p-8"
          >
            <div className="flex items-start justify-between gap-4 border-b border-border pb-4">
              <div>
                <p className="eyebrow text-caramel-text">Permintaan Meja</p>
                <h2 id="reservation-title" className="mt-1 font-display text-3xl text-espresso">
                  Pesan meja
                </h2>
              </div>
              <button
                type="button"
                aria-label="Tutup dialog reservasi"
                onClick={handleClose}
                className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-border text-espresso transition-colors hover:border-coffee hover:bg-beige"
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path
                    d="M4 4L12 12M12 4L4 12"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
            </div>

            {submitted ? (
              <div className="py-8">
                <h3 className="font-display text-2xl text-espresso">Pratinjau permintaan siap</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  Terima kasih, {form.name.trim()}. Permintaan meja untuk {form.guests} tamu pada{' '}
                  {form.date} hanya ditampilkan sebagai pratinjau di browser ini. Kopi Ruang adalah
                  kafe fiktif untuk proyek portofolio, jadi data tidak dikirim ke mana pun dan bukan
                  reservasi nyata.
                </p>
                <button
                  type="button"
                  onClick={handleClose}
                  className="mt-7 inline-flex min-h-11 items-center justify-center rounded-full bg-espresso px-6 text-sm font-medium text-ivory transition-colors hover:bg-coffee"
                >
                  Tutup pratinjau
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                <p className="text-xs leading-relaxed text-muted">
                  Formulir demo untuk kafe fiktif: data divalidasi di browser dan tidak dikirim ke
                  mana pun.
                </p>

                {error && (
                  <p
                    role="alert"
                    className="rounded-[10px] border border-caramel-text/50 bg-caramel-soft/45 px-4 py-3 text-sm text-espresso"
                  >
                    {error}
                  </p>
                )}

                <div>
                  <label htmlFor="res-name" className="block text-sm font-medium text-espresso">
                    Nama
                  </label>
                  <input
                    ref={nameRef}
                    id="res-name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(event) => setForm((prev) => ({ ...prev, name: event.target.value }))}
                    placeholder="Nama Anda"
                    className="mt-1.5 min-h-11 w-full rounded-[10px] border border-border bg-cream px-3.5 text-sm text-espresso placeholder:text-muted/80"
                  />
                </div>

                <div>
                  <label htmlFor="res-email" className="block text-sm font-medium text-espresso">
                    Email
                  </label>
                  <input
                    id="res-email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(event) => setForm((prev) => ({ ...prev, email: event.target.value }))}
                    placeholder="email@contoh.com"
                    className="mt-1.5 min-h-11 w-full rounded-[10px] border border-border bg-cream px-3.5 text-sm text-espresso placeholder:text-muted/80"
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="res-date" className="block text-sm font-medium text-espresso">
                      Tanggal kunjungan
                    </label>
                    <input
                      id="res-date"
                      type="date"
                      required
                      value={form.date}
                      onChange={(event) => setForm((prev) => ({ ...prev, date: event.target.value }))}
                      className="mt-1.5 min-h-11 w-full rounded-[10px] border border-border bg-cream px-3.5 text-sm text-espresso"
                    />
                  </div>
                  <div>
                    <label htmlFor="res-guests" className="block text-sm font-medium text-espresso">
                      Jumlah tamu
                    </label>
                    <select
                      id="res-guests"
                      value={form.guests}
                      onChange={(event) =>
                        setForm((prev) => ({ ...prev, guests: event.target.value }))
                      }
                      className="mt-1.5 min-h-11 w-full rounded-[10px] border border-border bg-cream px-3.5 text-sm text-espresso"
                    >
                      <option value="1">1 tamu</option>
                      <option value="2">2 tamu</option>
                      <option value="3">3 tamu</option>
                      <option value="4">4 tamu</option>
                      <option value="5+">5 tamu atau lebih</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="res-notes" className="block text-sm font-medium text-espresso">
                    Catatan (opsional)
                  </label>
                  <textarea
                    id="res-notes"
                    rows={2}
                    value={form.notes}
                    onChange={(event) => setForm((prev) => ({ ...prev, notes: event.target.value }))}
                    placeholder="Area dekat jendela taman atau catatan alergi"
                    className="mt-1.5 w-full rounded-[10px] border border-border bg-cream px-3.5 py-2.5 text-sm text-espresso placeholder:text-muted/80"
                  />
                </div>

                <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end">
                  <button
                    type="button"
                    onClick={handleClose}
                    className="inline-flex min-h-11 items-center justify-center rounded-full border border-border px-5 text-sm font-medium text-espresso transition-colors hover:border-coffee"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    className="inline-flex min-h-11 items-center justify-center rounded-full bg-espresso px-6 text-sm font-medium text-ivory transition-colors hover:bg-coffee active:scale-[0.98]"
                  >
                    Pratinjau permintaan
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
