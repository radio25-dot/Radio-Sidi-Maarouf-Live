import { Menu, Play, Pause, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { ListenerMessageSection } from './components/ListenerMessageSection';
import { OfflineIndicator } from './components/OfflineIndicator';
import { ProgramGridSection } from './components/ProgramGridSection';
import { PWAInstallButton } from './components/PWAInstallButton';
import { RadioPlayerConsole } from './components/RadioPlayerConsole';
import { ResilientImage } from './components/ResilientImage';
import { StickyMiniPlayer } from './components/StickyMiniPlayer';
import {
  FOUNDER_NAME,
  LOCATION_LABEL,
  STATION_NAME,
  getCasablancaLiveContext,
} from './data/radioContent';
import { useRadioPlayer } from './hooks/useRadioPlayer';

export default function App() {
  const [liveContext, setLiveContext] = useState(() => getCasablancaLiveContext());
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  // Refresh Casablanca local clock & active program slot every 30 seconds
  useEffect(() => {
    const interval = window.setInterval(() => {
      setLiveContext(getCasablancaLiveContext());
    }, 30000);
    return () => window.clearInterval(interval);
  }, []);

  const player = useRadioPlayer(liveContext.title);

  const handlePrimaryListenAction = () => {
    const consoleEl = document.getElementById('ecouter');
    if (consoleEl) {
      consoleEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    if (player.status !== 'playing' && player.status !== 'connecting') {
      player.togglePlay();
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900">
      <OfflineIndicator />

      {/* Top Bar Contract: 3 clean zones separated by gap-8 */}
      <header className="relative z-30 border-b border-slate-200/90 bg-[#F8FAFC]/95 backdrop-blur-md md:sticky md:top-0">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
          {/* Zone 1: Single-line Wordmark */}
          <a
            href="#accueil"
            className="font-display text-lg font-semibold tracking-tight text-slate-900 whitespace-nowrap shrink-0 sm:text-xl"
          >
            {STATION_NAME}
          </a>

          {/* Zone 2: 4 concise single-line nav links */}
          <nav
            aria-label="Navigation principale"
            className="hidden items-center gap-7 text-sm font-medium text-slate-600 md:flex"
          >
            <a
              href="#ecouter"
              className="transition-colors hover:text-slate-900 hover:underline hover:underline-offset-4 whitespace-nowrap shrink-0"
            >
              Écouter
            </a>
            <a
              href="#la-radio"
              className="transition-colors hover:text-slate-900 hover:underline hover:underline-offset-4 whitespace-nowrap shrink-0"
            >
              La Radio
            </a>
            <a
              href="#programmes"
              className="transition-colors hover:text-slate-900 hover:underline hover:underline-offset-4 whitespace-nowrap shrink-0"
            >
              Programmes
            </a>
            <a
              href="#ecrire"
              className="transition-colors hover:text-slate-900 hover:underline hover:underline-offset-4 whitespace-nowrap shrink-0"
            >
              Auditeurs
            </a>
          </nav>

          {/* Zone 3: Single Primary Action (+ compact mobile menu button on small screens) */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handlePrimaryListenAction}
              className="inline-flex h-10 items-center gap-2 rounded-lg bg-slate-900 px-4 text-xs font-semibold text-white transition-colors hover:bg-blue-700 whitespace-nowrap shrink-0 sm:text-sm"
            >
              {player.status === 'playing' ? (
                <Pause className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
              ) : (
                <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
              )}
              {player.status === 'playing' ? 'En direct' : 'Écouter'}
            </button>

            <button
              type="button"
              onClick={() => setMobileNavOpen((prev) => !prev)}
              aria-expanded={mobileNavOpen}
              aria-label={mobileNavOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-100 md:hidden"
            >
              {mobileNavOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileNavOpen && (
          <nav
            aria-label="Navigation mobile"
            className="border-t border-slate-200 bg-white px-4 py-4 md:hidden"
          >
            <div className="flex flex-col gap-3 text-sm font-medium text-slate-700">
              <a
                href="#ecouter"
                onClick={() => setMobileNavOpen(false)}
                className="py-1.5 hover:text-slate-900"
              >
                Écouter en direct
              </a>
              <a
                href="#la-radio"
                onClick={() => setMobileNavOpen(false)}
                className="py-1.5 hover:text-slate-900"
              >
                La Radio & Fondateur
              </a>
              <a
                href="#programmes"
                onClick={() => setMobileNavOpen(false)}
                className="py-1.5 hover:text-slate-900"
              >
                Programmes
              </a>
              <a
                href="#ecrire"
                onClick={() => setMobileNavOpen(false)}
                className="py-1.5 hover:text-slate-900"
              >
                Messages des auditeurs
              </a>
            </div>
          </nav>
        )}
      </header>

      <main className={player.status !== 'idle' ? 'pb-20' : ''}>
        {/* Hero Section */}
        <section id="accueil" className="pt-10 pb-14 sm:pt-14 sm:pb-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="flex flex-col justify-between lg:col-span-6">
                <div>
                  <p className="text-xs font-medium tracking-wide text-slate-500">
                    <span>{LOCATION_LABEL}</span>
                    <span aria-hidden="true" className="mx-2 text-slate-300">
                      ·
                    </span>
                    <span>Fondée par {FOUNDER_NAME}</span>
                  </p>

                  <h1 className="mt-4 font-display text-[clamp(2.25rem,4vw,3.5rem)] font-semibold leading-[1.08] tracking-tight text-slate-900">
                    Radio Sidi Maârouf : la voix de proximité, au cœur de la vie locale
                  </h1>

                  <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
                    À Sidi Maârouf, quartier dynamique de Casablanca, la radio reste un
                    formidable moyen de communication, de partage et de découverte. Radio Sidi
                    Maârouf rapproche, informe et accompagne ses auditeurs au quotidien.
                  </p>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={handlePrimaryListenAction}
                    className="inline-flex h-11 items-center gap-2.5 rounded-lg bg-blue-700 px-5 text-sm font-semibold text-white transition-colors hover:bg-blue-800 whitespace-nowrap shrink-0"
                  >
                    {player.status === 'playing' ? (
                      <Pause className="h-4 w-4 fill-current" aria-hidden="true" />
                    ) : (
                      <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                    )}
                    {player.status === 'playing'
                      ? 'Mettre le direct en pause'
                      : 'Lancer le direct maintenant'}
                  </button>

                  <PWAInstallButton />
                </div>
              </div>

              <div className="lg:col-span-6">
                <ResilientImage
                  src="/src/assets/images/hero_casablanca_studio_1797167409653.jpg"
                  alt="Studio de diffusion de Radio Sidi Maârouf à Casablanca au coucher du soleil"
                  aspectClassName="aspect-[16/9] lg:h-full"
                  caption="Studio de diffusion à Casablanca — diffusion continue accessible sur tous vos écrans."
                />
              </div>
            </div>

            {/* Flagship Live Audio Player Console */}
            <div className="mt-10 sm:mt-14">
              <RadioPlayerConsole
                status={player.status}
                volume={player.volume}
                isMuted={player.isMuted}
                elapsedSeconds={player.elapsedSeconds}
                sleepTimerMinutes={player.sleepTimerMinutes}
                sleepRemainingSeconds={player.sleepRemainingSeconds}
                errorDetail={player.errorDetail}
                currentShow={liveContext}
                onTogglePlay={player.togglePlay}
                onReconnect={player.reconnectStream}
                onVolumeChange={player.setVolume}
                onToggleMute={player.toggleMute}
                onSelectSleepTimer={player.selectSleepTimer}
              />
            </div>
          </div>
        </section>

        {/* Editorial Story, Local Identity & Founder Tribute */}
        <section
          id="la-radio"
          aria-labelledby="la-radio-heading"
          className="border-t border-slate-200 bg-white py-16 sm:py-24"
        >
          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
            {/* Editorial Reading Column (65-75ch measure) */}
            <div className="lg:col-span-7">
              <p className="text-xs font-medium tracking-wider text-blue-700">
                Une radio proche de ses auditeurs
              </p>
              <h2
                id="la-radio-heading"
                className="mt-2 font-display text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl"
              >
                Sidi Maârouf, une identité, une communauté, une voix
              </h2>

              <div className="mt-8 max-w-2xl space-y-6 text-base leading-[1.75] text-slate-700">
                <p className="first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-display first-letter:text-5xl first-letter:font-semibold first-letter:leading-none first-letter:text-slate-900">
                  C’est dans cet esprit de dialogue que s’inscrit Radio Sidi Maârouf, un espace
                  de communication dédié à la proximité, à l’information, à la culture et au
                  divertissement. Elle ambitionne de donner une place importante à la vie
                  locale et de faire entendre les voix de celles et ceux qui font vivre le
                  quartier au quotidien.
                </p>

                <p>
                  La proximité est au cœur de notre identité. À travers ses programmes et ses
                  contenus, la station met en avant la vie quotidienne, les initiatives locales,
                  les événements et les sujets qui intéressent les habitants. Son objectif est
                  simple : créer un lien entre les habitants, les générations et les différentes
                  composantes de la société, tout en proposant un contenu accessible à tous.
                </p>

                <blockquote className="my-8 border-y border-slate-200 py-6 font-display text-2xl italic leading-snug text-slate-900">
                  « Radio Sidi Maârouf, la proximité en direct, la musique en partage et la voix
                  de notre communauté. »
                </blockquote>

                <p>
                  Sidi Maârouf est un territoire marqué par son dynamisme, ses habitants, ses
                  activités et son évolution. Radio Sidi Maârouf souhaite contribuer à faire
                  connaître cette identité et à valoriser les initiatives qui participent à la
                  richesse de la vie locale. Au-delà d’un simple média, elle porte une idée :
                  rapprocher les personnes grâce à la communication et faire de la radio un
                  espace de partage ouvert sur le monde.
                </p>

                <p>
                  Merci à tous ceux qui nous écoutent, nous accompagnent et contribuent à faire
                  vivre cette aventure radiophonique.
                </p>
              </div>
            </div>

            {/* Right Curatorial Column: Quartier Image + Founder Dossier */}
            <aside className="space-y-8 lg:col-span-5">
              <ResilientImage
                src="/src/assets/images/sidi_maarouf_quartier_1797167410498.jpg"
                alt="Avenue moderne du quartier Sidi Maârouf à Casablanca bordée de palmiers"
                aspectClassName="aspect-[4/3]"
                caption="Fig. 01 — Sidi Maârouf, pôle urbain et quartier vivant du sud de Casablanca."
              />

              <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-6">
                <p className="text-xs font-medium tracking-wider text-slate-500">
                  Direction & Fondation
                </p>
                <h3 className="mt-1.5 font-display text-2xl font-semibold text-slate-900">
                  {FOUNDER_NAME}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  Fondée par <strong>Aziz MUSTAPHI</strong>, Radio Sidi Maârouf est née de la
                  volonté d’offrir aux habitants du quartier et à la diaspora casablancaise une
                  antenne indépendante, conviviale et tournée vers le partage.
                </p>

                <dl className="mt-6 divide-y divide-slate-200 border-t border-slate-200 text-sm">
                  <div className="flex items-center justify-between py-3">
                    <dt className="text-slate-500">Ville d’attache</dt>
                    <dd className="font-medium text-slate-900">Casablanca, Maroc</dd>
                  </div>
                  <div className="flex items-center justify-between py-3">
                    <dt className="text-slate-500">Quartier</dt>
                    <dd className="font-medium text-slate-900">Sidi Maârouf</dd>
                  </div>
                  <div className="flex items-center justify-between py-3">
                    <dt className="text-slate-500">Diffusion</dt>
                    <dd className="font-medium text-slate-900">Web & Mobile en direct</dd>
                  </div>
                </dl>
              </div>
            </aside>
          </div>
        </section>

        {/* Interactive 6-Pillar Program Grid */}
        <ProgramGridSection />

        {/* Studio Atmosphere Visual Strip */}
        <section
          aria-label="Dans les coulisses du studio"
          className="border-t border-slate-200 bg-white py-14 sm:py-20"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
              <div className="md:col-span-7">
                <ResilientImage
                  src="/src/assets/images/studio_broadcast_console_1797167409569.jpg"
                  alt="Table de mixage radiophonique et casque de studio de Radio Sidi Maârouf"
                  aspectClassName="aspect-[4/3]"
                  caption="Fig. 02 — Régie audio et console de diffusion en direct pour une écoute fluide sur chaque support."
                />
              </div>
              <div className="md:col-span-5">
                <ResilientImage
                  src="/src/assets/images/radio_community_mic_1797167412806.jpg"
                  alt="Animateur de radio parlant au micro lors d'une émission locale à Casablanca"
                  aspectClassName="aspect-square"
                  caption="Fig. 03 — Donner la parole aux initiatives locales, aux artistes et aux habitants de Sidi Maârouf."
                />
              </div>
            </div>
          </div>
        </section>

        {/* Multi-platform Access & Listener Messages */}
        <ListenerMessageSection />
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-slate-200 bg-white py-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
            <div>
              <p className="font-display text-xl font-semibold text-slate-900">
                {STATION_NAME}
              </p>
              <p className="mt-1.5 text-sm text-slate-600">
                Radio Sidi Maârouf – Une voix locale, une ouverture sur le monde !
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Fondée par {FOUNDER_NAME} · {LOCATION_LABEL}
              </p>
            </div>

            <nav
              aria-label="Liens de pied de page"
              className="flex flex-wrap items-center gap-6 text-sm text-slate-600"
            >
              <a href="#ecouter" className="hover:text-slate-900">
                Direct
              </a>
              <a href="#la-radio" className="hover:text-slate-900">
                La Radio
              </a>
              <a href="#programmes" className="hover:text-slate-900">
                Programmes
              </a>
              <a href="#ecrire" className="hover:text-slate-900">
                Auditeurs
              </a>
            </nav>
          </div>

          <div className="mt-8 border-t border-slate-100 pt-6 text-xs text-slate-500">
            © {new Date().getFullYear()} {STATION_NAME} — Casablanca, Maroc. Tous droits
            réservés.
          </div>
        </div>
      </footer>

      <StickyMiniPlayer
        status={player.status}
        isMuted={player.isMuted}
        showTitle={liveContext.title}
        onTogglePlay={player.togglePlay}
        onToggleMute={player.toggleMute}
      />
    </div>
  );
}
