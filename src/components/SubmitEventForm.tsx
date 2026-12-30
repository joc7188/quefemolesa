import { useState } from 'preact/hooks';
import type { CategoryId, Locale, Venue } from '../types/events';
import { CATEGORY_META } from '../i18n/translations';

interface Props {
  venues: Venue[];
  locale: Locale;
}

const FORM_TEXT: Record<Locale, Record<string, string>> = {
  ca: {
    title: 'Títol de l’acte',
    category: 'Categoria',
    date: 'Data i hora',
    venue: 'Espai',
    price: 'Preu',
    link: 'Enllaç o font (web / Instagram / cartell)',
    send: 'Enviar proposta',
    doneTitle: 'Proposta rebuda!',
    doneDesc: 'Gràcies per ajudar a fer créixer QueFemOlesa.cat. Revisarem les dades i les publicarem molt aviat.',
  },
  es: {
    title: 'Título del acto',
    category: 'Categoría',
    date: 'Fecha y hora',
    venue: 'Espacio',
    price: 'Precio',
    link: 'Enlace o fuente (web / Instagram / cartel)',
    send: 'Enviar propuesta',
    doneTitle: '¡Propuesta recibida!',
    doneDesc: 'Gracias por ayudar a hacer crecer QueFemOlesa.cat. Revisaremos los datos y los publicaremos muy pronto.',
  },
  en: {
    title: 'Event title',
    category: 'Category',
    date: 'Date & time',
    venue: 'Venue',
    price: 'Price',
    link: 'Link or source (website / Instagram / poster)',
    send: 'Submit event',
    doneTitle: 'Submission received!',
    doneDesc: 'Thanks for contributing to QueFemOlesa.cat. We will review and publish it shortly.',
  },
};

export default function SubmitEventForm({ venues, locale }: Props) {
  const f = FORM_TEXT[locale];
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = (e: Event) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div class="rounded-2xl border border-olive-300 bg-olive-50 p-8 text-center space-y-2">
        <p class="text-3xl">🫒</p>
        <h3 class="font-display text-xl font-bold text-olive-900">{f.doneTitle}</h3>
        <p class="text-sm text-olive-800">{f.doneDesc}</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} class="rounded-2xl border border-olive-200 bg-white p-6 shadow-xs space-y-4">
      <div>
        <label class="block text-xs font-bold uppercase text-olive-800 mb-1">{f.title}</label>
        <input
          required
          type="text"
          class="w-full rounded-xl border border-olive-200 bg-cream/50 px-3.5 py-2.5 text-sm focus:border-olive-500 focus:bg-white focus:outline-none"
        />
      </div>

      <div class="grid gap-4 sm:grid-cols-2">
        <div>
          <label class="block text-xs font-bold uppercase text-olive-800 mb-1">{f.category}</label>
          <select class="w-full rounded-xl border border-olive-200 bg-cream/50 px-3.5 py-2.5 text-sm focus:border-olive-500 focus:bg-white focus:outline-none">
            {(Object.keys(CATEGORY_META) as CategoryId[]).map((cat) => (
              <option key={cat} value={cat}>
                {CATEGORY_META[cat].icon} {CATEGORY_META[cat].labels[locale]}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label class="block text-xs font-bold uppercase text-olive-800 mb-1">{f.date}</label>
          <input
            required
            type="datetime-local"
            class="w-full rounded-xl border border-olive-200 bg-cream/50 px-3.5 py-2.5 text-sm focus:border-olive-500 focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      <div class="grid gap-4 sm:grid-cols-2">
        <div>
          <label class="block text-xs font-bold uppercase text-olive-800 mb-1">{f.venue}</label>
          <select class="w-full rounded-xl border border-olive-200 bg-cream/50 px-3.5 py-2.5 text-sm focus:border-olive-500 focus:bg-white focus:outline-none">
            {venues.map((v) => (
              <option key={v.id} value={v.id}>
                {v.name}
              </option>
            ))}
            <option value="other">Altres / Carrer / Barri</option>
          </select>
        </div>

        <div>
          <label class="block text-xs font-bold uppercase text-olive-800 mb-1">{f.price}</label>
          <input
            type="text"
            placeholder="Gratuït / 10 €"
            class="w-full rounded-xl border border-olive-200 bg-cream/50 px-3.5 py-2.5 text-sm focus:border-olive-500 focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label class="block text-xs font-bold uppercase text-olive-800 mb-1">{f.link}</label>
        <input
          type="url"
          placeholder="https://..."
          class="w-full rounded-xl border border-olive-200 bg-cream/50 px-3.5 py-2.5 text-sm focus:border-olive-500 focus:bg-white focus:outline-none"
        />
      </div>

      <button
        type="submit"
        class="w-full rounded-xl bg-olive-700 py-3 text-sm font-bold text-white hover:bg-olive-900 transition-colors cursor-pointer"
      >
        {f.send}
      </button>
    </form>
  );
}
