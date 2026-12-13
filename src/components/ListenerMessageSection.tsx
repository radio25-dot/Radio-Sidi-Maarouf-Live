import { CheckCircle2, Copy, Check, Send } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { STREAM_URL } from '../data/radioContent';

interface ListenerNote {
  id: string;
  author: string;
  location: string;
  message: string;
  createdAt: string;
}

const NOTES_STORAGE_KEY = 'rsm_listener_notes_v1';

function readStoredNotes(): ListenerNote[] {
  try {
    const raw = window.localStorage.getItem(NOTES_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as ListenerNote[];
    return Array.isArray(parsed) ? parsed.slice(0, 3) : [];
  } catch {
    return [];
  }
}

export function ListenerMessageSection() {
  const [author, setAuthor] = useState('');
  const [location, setLocation] = useState('');
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [submittedNote, setSubmittedNote] = useState<ListenerNote | null>(null);
  const [recentNotes, setRecentNotes] = useState<ListenerNote[]>(() => readStoredNotes());
  const [copiedStreamUrl, setCopiedStreamUrl] = useState(false);

  const handleCopyStream = async () => {
    try {
      await navigator.clipboard.writeText(STREAM_URL);
      setCopiedStreamUrl(true);
      window.setTimeout(() => setCopiedStreamUrl(false), 2400);
    } catch {
      // Ignore restricted clipboard environments
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanAuthor = author.trim();
    const cleanLocation = location.trim() || 'Casablanca';
    const cleanMessage = message.trim();

    if (cleanAuthor.length < 2) {
      setFormError('Merci d’indiquer votre prénom ou nom (au moins 2 caractères).');
      return;
    }
    if (cleanMessage.length < 6) {
      setFormError('Votre message ou dédicace doit contenir au moins 6 caractères.');
      return;
    }

    setFormError(null);

    const nextNote: ListenerNote = {
      id: `${Date.now()}`,
      author: cleanAuthor,
      location: cleanLocation,
      message: cleanMessage,
      createdAt: new Intl.DateTimeFormat('fr-FR', {
        hour: '2-digit',
        minute: '2-digit',
      }).format(new Date()),
    };

    const updated = [nextNote, ...recentNotes].slice(0, 3);
    setRecentNotes(updated);
    setSubmittedNote(nextNote);
    setAuthor('');
    setLocation('');
    setMessage('');

    try {
      window.localStorage.setItem(NOTES_STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage failures
    }
  };

  return (
    <section
      id="ecrire"
      aria-labelledby="ecrire-heading"
      className="border-t border-slate-200 bg-slate-100/70 py-16 sm:py-24"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Left Column: Multi-platform Access & Direct Stream URL */}
        <div className="lg:col-span-5">
          <p className="text-xs font-medium tracking-wider text-blue-700">
            Accessible partout grâce à Internet
          </p>
          <h2
            id="ecrire-heading"
            className="mt-2 font-display text-3xl font-semibold tracking-tight text-slate-900"
          >
            Sur tous vos appareils, à Casablanca et dans le monde entier
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            Depuis un téléphone portable, une tablette ou un ordinateur, chacun peut accéder à
            l’univers de la radio et profiter de son contenu en ligne. Que vous soyez à
            Casablanca, dans une autre ville du Maroc ou à l’étranger, Radio Sidi Maârouf vous
            invite à partager cette expérience radiophonique.
          </p>

          <div className="mt-8 rounded-xl border border-slate-200 bg-white p-5">
            <p className="text-xs font-medium text-slate-500">
              Adresse directe du flux audio (VLC, lecteurs externes, autoradio)
            </p>
            <div className="mt-2 flex items-center justify-between gap-3">
              <code className="truncate font-mono text-xs text-slate-800">{STREAM_URL}</code>
              <button
                type="button"
                onClick={handleCopyStream}
                className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 text-xs font-medium text-slate-800 transition-colors hover:bg-slate-100 whitespace-nowrap"
              >
                {copiedStreamUrl ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-blue-700" aria-hidden="true" />
                    Copié
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    Copier
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-4 text-sm text-slate-600">
            <div className="border-t border-slate-200 pt-3">
              <p className="font-medium text-slate-900">Mobile & Tablette</p>
              <p className="mt-1 text-xs text-slate-500">
                iOS Safari, Android Chrome et installation sur écran d’accueil.
              </p>
            </div>
            <div className="border-t border-slate-200 pt-3">
              <p className="font-medium text-slate-900">Ordinateur & Voiture</p>
              <p className="mt-1 text-xs text-slate-500">
                Commandes multimédias clavier, Bluetooth et écran verrouillé.
              </p>
            </div>
          </div>
        </div>

        {/* Right Column: Listener Message & Dedication Form */}
        <div className="lg:col-span-7">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
            <h3 className="font-display text-2xl font-semibold text-slate-900">
              Messages et échanges avec les auditeurs
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Laissez un mot d’amitié, une dédicace musicale ou une initiative locale du quartier
              Sidi Maârouf.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="listener-author"
                    className="block text-xs font-medium text-slate-700"
                  >
                    Votre prénom ou nom
                  </label>
                  <input
                    id="listener-author"
                    type="text"
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                    placeholder="Ex. Salma Benali"
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
                    required
                  />
                </div>

                <div>
                  <label
                    htmlFor="listener-location"
                    className="block text-xs font-medium text-slate-700"
                  >
                    Quartier ou ville
                  </label>
                  <input
                    id="listener-location"
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="Ex. Sidi Maârouf, Casablanca"
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="listener-message"
                  className="block text-xs font-medium text-slate-700"
                >
                  Votre message ou dédicace
                </label>
                <textarea
                  id="listener-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Partagez un salut, une suggestion d’émission ou une actualité du quartier..."
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
                  required
                />
              </div>

              {formError && (
                <p role="alert" className="text-xs font-medium text-rose-600">
                  {formError}
                </p>
              )}

              {submittedNote && (
                <div
                  role="status"
                  className="flex items-start gap-2.5 rounded-lg border border-blue-200 bg-blue-50 p-3.5 text-xs leading-relaxed text-blue-950"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-blue-700"
                    aria-hidden="true"
                  />
                  <span>
                    Merci <strong>{submittedNote.author}</strong> — votre message a bien été
                    enregistré dans votre carnet d’écoute local.
                  </span>
                </div>
              )}

              <div className="pt-1">
                <button
                  type="submit"
                  className="inline-flex h-11 items-center gap-2 rounded-lg bg-slate-900 px-6 text-sm font-medium text-white transition-colors hover:bg-slate-800 whitespace-nowrap"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  Envoyer mon message
                </button>
              </div>
            </form>

            {recentNotes.length > 0 && (
              <div className="mt-8 border-t border-slate-200 pt-6">
                <p className="text-xs font-medium text-slate-500">
                  Vos derniers messages enregistrés sur cet appareil
                </p>
                <ul className="mt-3 space-y-3">
                  {recentNotes.map((note) => (
                    <li
                      key={note.id}
                      className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm"
                    >
                      <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                        <span className="font-semibold text-slate-900">{note.author}</span>
                        <span>
                          {note.location} · {note.createdAt}
                        </span>
                      </div>
                      <p className="mt-1.5 text-slate-700">{note.message}</p>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
