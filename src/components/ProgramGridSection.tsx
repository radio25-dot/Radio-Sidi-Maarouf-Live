import { useState } from 'react';
import {
  PROGRAM_CATEGORIES,
  PROGRAM_PILLARS,
  type ProgramCategory,
} from '../data/radioContent';

export function ProgramGridSection() {
  const [selectedCategory, setSelectedCategory] = useState<ProgramCategory>('tous');

  const visiblePrograms =
    selectedCategory === 'tous'
      ? PROGRAM_PILLARS
      : PROGRAM_PILLARS.filter((item) => item.category === selectedCategory);

  return (
    <section
      id="programmes"
      aria-labelledby="programmes-heading"
      className="border-t border-slate-200 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wider text-blue-700">
              Information, musique et divertissement
            </p>
            <h2
              id="programmes-heading"
              className="mt-2 font-display text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl"
            >
              Une programmation variée qui accompagne chaque moment de la journée
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Une grille pensée pour réunir différents publics autour d’une même passion : la
              radio.
            </p>
          </div>

          {/* Interactive Category Filter Buttons */}
          <div
            role="tablist"
            aria-label="Filtrer les programmes par thématique"
            className="flex flex-wrap items-center gap-1 rounded-xl border border-slate-200 bg-slate-100 p-1"
          >
            {PROGRAM_CATEGORIES.map((category) => {
              const isActive = selectedCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`rounded-lg px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Editorial Numbered Program Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visiblePrograms.map((program, idx) => (
            <article
              key={program.id}
              className={`flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 transition-colors hover:border-slate-300 ${
                selectedCategory === 'tous' && idx === 0 ? 'md:col-span-2 lg:col-span-1' : ''
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-4">
                  <span className="font-mono text-sm font-medium tabular-nums text-blue-700">
                    {program.index}
                  </span>
                  <span className="text-xs text-slate-500">{program.categoryLabel}</span>
                </div>

                <h3 className="mt-5 font-display text-xl font-semibold leading-snug text-slate-900">
                  {program.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {program.description}
                </p>
              </div>

              <p className="mt-6 border-t border-slate-100 pt-4 font-mono text-xs tabular-nums text-slate-500">
                {program.schedule}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
