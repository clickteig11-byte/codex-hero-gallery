import { ChevronDown, Search } from 'lucide-react'
import { buildModeLabels, categoryLabels } from '../data/demoCatalog'
import type { BuildMode, DemoCategory } from '../types/demo'

const scoreOptions = [90, 93, 95, 97] as const

export interface GalleryFilters {
  query: string
  category: DemoCategory | 'all'
  buildMode: BuildMode | 'all'
  minimumScore: (typeof scoreOptions)[number]
}

export const defaultFilters: GalleryFilters = {
  query: '',
  category: 'all',
  buildMode: 'all',
  minimumScore: 90,
}

const categoryOptions = Object.entries({ all: 'All', ...categoryLabels }) as [
  GalleryFilters['category'],
  string,
][]

interface GalleryHeaderProps {
  filters: GalleryFilters
  onChange: (filters: GalleryFilters) => void
  resultCount: number
  totalCount: number
}

export function GalleryHeader({ filters, onChange, resultCount, totalCount }: GalleryHeaderProps) {
  const hasFilters = Object.keys(defaultFilters).some((key) => {
    const field = key as keyof GalleryFilters
    return filters[field] !== defaultFilters[field]
  })

  return (
    <header>
      <div className="grid items-end gap-5 pb-8 pt-10 sm:pb-11 sm:pt-16 lg:grid-cols-[1fr_260px]">
        <h1 className="font-serif text-[clamp(2.75rem,6.1vw,6rem)] leading-[0.96] tracking-[-0.035em]">
          <span className="block">Caleb’s Non-Slop Hero</span>
          <span className="block italic">&amp; Typography Gallery</span>
        </h1>
        <p className="max-w-[33ch] pb-0.5 text-base leading-relaxed text-muted lg:justify-self-end">
          Browse live hero demos and explore their type pairings, build prompts, and design notes.
        </p>
      </div>

      <div className="rounded-xl border border-line bg-white px-4 py-4 sm:px-5 sm:py-5">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-[minmax(0,1fr)_minmax(8rem,11rem)_minmax(7rem,9rem)] sm:gap-4">
          <label className="col-span-2 min-w-0 sm:col-span-1">
            <span className="filter-label">Search demos</span>
            <span className="relative block">
              <Search aria-hidden="true" size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
              <input
                type="search"
                value={filters.query}
                onChange={(event) => onChange({ ...filters, query: event.target.value })}
                placeholder="Title, industry, font kit…"
                className="filter-input pl-9"
              />
            </span>
          </label>

          <label className="min-w-0">
            <span className="filter-label">Build mode</span>
            <span className="relative block">
              <select
                value={filters.buildMode}
                onChange={(event) => onChange({ ...filters, buildMode: event.target.value as GalleryFilters['buildMode'] })}
                className="filter-input appearance-none pr-8"
              >
                <option value="all">All modes</option>
                {Object.entries(buildModeLabels).map(([value, label]) => (
                  <option key={value} value={value}>{label}</option>
                ))}
              </select>
              <ChevronDown aria-hidden="true" size={14} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-muted" />
            </span>
          </label>

          <label className="min-w-0">
            <span className="filter-label">Minimum score</span>
            <span className="relative block">
              <select
                value={filters.minimumScore}
                onChange={(event) => onChange({ ...filters, minimumScore: Number(event.target.value) as GalleryFilters['minimumScore'] })}
                className="filter-input appearance-none pr-8"
              >
                {scoreOptions.map((score) => <option key={score} value={score}>≥ {score}</option>)}
              </select>
              <ChevronDown aria-hidden="true" size={14} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-muted" />
            </span>
          </label>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-3 border-t border-line pt-4">
          <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2">
            {categoryOptions.map(([value, label]) => (
              <button
                key={value}
                type="button"
                aria-pressed={filters.category === value}
                onClick={() => onChange({ ...filters, category: value })}
                className="category-pill"
              >
                {label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => onChange(defaultFilters)}
            disabled={!hasFilters}
            className="rounded-sm text-sm font-semibold text-muted underline underline-offset-4 hover:text-ink disabled:cursor-default disabled:no-underline disabled:opacity-70"
          >
            Clear filters
          </button>
        </div>
      </div>

      <p role="status" className="my-5 font-mono text-xs tabular-nums text-muted sm:my-6">
        {resultCount === totalCount ? resultCount : `${resultCount} of ${totalCount}`}{' '}
        {totalCount === 1 ? 'demo' : 'demos'}
      </p>
    </header>
  )
}
