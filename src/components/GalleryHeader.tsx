import { useState } from 'react'
import { ChevronDown, Search, SlidersHorizontal, X } from 'lucide-react'
import { buildModeLabels, categoryLabels, demos } from '../data/demoCatalog'
import type { BuildMode, DemoCategory } from '../types/demo'

const scoreOptions = [
  { value: 90, label: 'All (90+)' },
  { value: 95, label: '95+' },
  { value: 96, label: '96+' },
] as const

export interface GalleryFilters {
  query: string
  category: DemoCategory | 'all'
  buildMode: BuildMode | 'all'
  minimumScore: (typeof scoreOptions)[number]['value']
}

export const defaultFilters: GalleryFilters = {
  query: '',
  category: 'all',
  buildMode: 'all',
  minimumScore: 90,
}

const categoryCounts: Record<GalleryFilters['category'], number> = {
  all: demos.length,
  'pure-code': demos.filter((d) => d.category === 'pure-code').length,
  'blue-collar-trades': demos.filter((d) => d.category === 'blue-collar-trades').length,
  'minimal-3d': demos.filter((d) => d.category === 'minimal-3d').length,
  'motion-video': demos.filter((d) => d.category === 'motion-video').length,
  reanimate: demos.filter((d) => d.category === 'reanimate').length,
}

const categoryOptions = Object.entries({ all: 'All', ...categoryLabels }) as [
  GalleryFilters['category'],
  string,
][]

const averageScore = demos.length
  ? (demos.reduce((sum, d) => sum + d.score, 0) / demos.length).toFixed(1)
  : '0.0'

interface GalleryHeaderProps {
  filters: GalleryFilters
  onChange: (filters: GalleryFilters) => void
  resultCount: number
  totalCount: number
}

export function GalleryHeader({ filters, onChange, resultCount, totalCount }: GalleryHeaderProps) {
  const [filtersOpen, setFiltersOpen] = useState(false)

  const secondaryFilterCount =
    (filters.buildMode !== defaultFilters.buildMode ? 1 : 0) +
    (filters.minimumScore !== defaultFilters.minimumScore ? 1 : 0)

  const hasFilters =
    filters.query.trim() !== '' ||
    filters.category !== defaultFilters.category ||
    secondaryFilterCount > 0

  return (
    <header className="pb-6 pt-8 sm:pb-8 sm:pt-12">
      <div className="flex flex-col gap-5 pb-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-3xl">
          <p className="mb-2.5 font-mono text-xs uppercase tracking-[0.12em] text-muted">
            Curated Reference Library
          </p>
          <h1 className="font-serif text-[clamp(2.5rem,5.4vw,4.75rem)] leading-[0.98] tracking-[-0.03em]">
            Caleb’s Hero <span className="italic">&amp; Typography</span> Gallery
          </h1>
          <p className="mt-3 max-w-[56ch] text-base leading-relaxed text-muted">
            Self-contained light-mode hero studies paired with verified Google Font kits, build prompts, and 100-point rubric audits.
          </p>
        </div>

        <dl className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-line pt-4 font-mono text-xs text-muted lg:border-t-0 lg:pt-0">
          <div className="flex items-center gap-1.5">
            <dt className="sr-only">Concepts</dt>
            <dd className="font-semibold text-ink">{totalCount} Concepts</dd>
          </div>
          <span aria-hidden="true" className="text-line">·</span>
          <div className="flex items-center gap-1.5">
            <dt className="sr-only">Average score</dt>
            <dd>Avg {averageScore}/100</dd>
          </div>
          <span aria-hidden="true" className="text-line">·</span>
          <div>5 Categories</div>
          <span aria-hidden="true" className="text-line">·</span>
          <div>Light-Mode Only</div>
        </dl>
      </div>

      <div className="rounded-xl border border-line bg-white p-3 sm:p-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div role="group" aria-label="Filter by category" className="flex flex-wrap items-center gap-1.5">
            {categoryOptions.map(([value, label]) => (
              <button
                key={value}
                type="button"
                aria-pressed={filters.category === value}
                onClick={() => onChange({ ...filters, category: value })}
                className="category-pill inline-flex items-center gap-1.5"
              >
                <span>{label}</span>
                <span className="font-mono text-[11px] opacity-65 tabular-nums">
                  {categoryCounts[value]}
                </span>
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2 sm:flex-nowrap">
            <label className="relative min-w-0 flex-1 sm:w-64 lg:w-72">
              <span className="sr-only">Search title, industry, or font kit</span>
              <Search aria-hidden="true" size={15} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
              <input
                type="search"
                value={filters.query}
                onChange={(event) => onChange({ ...filters, query: event.target.value })}
                placeholder="Search title, industry, font…"
                className="filter-input min-h-9 py-1.5 pl-9 pr-3 text-sm"
              />
            </label>

            <button
              type="button"
              aria-expanded={filtersOpen || secondaryFilterCount > 0}
              onClick={() => setFiltersOpen((open) => !open)}
              className="toolbar-button"
            >
              <SlidersHorizontal aria-hidden="true" size={14} />
              <span>Filters</span>
              {secondaryFilterCount > 0 && (
                <span className="grid size-4 place-items-center rounded-full bg-ink font-mono text-[10px] font-semibold text-white">
                  {secondaryFilterCount}
                </span>
              )}
            </button>

            {hasFilters && (
              <button
                type="button"
                onClick={() => onChange(defaultFilters)}
                className="toolbar-button text-muted hover:text-ink"
              >
                <X aria-hidden="true" size={14} />
                <span>Clear</span>
              </button>
            )}
          </div>
        </div>

        {(filtersOpen || secondaryFilterCount > 0) && (
          <div className="mt-3 grid grid-cols-1 gap-3 border-t border-line pt-3 sm:grid-cols-2 lg:flex lg:items-center lg:gap-4">
            <label className="flex min-w-0 items-center justify-between gap-2 sm:block lg:flex lg:items-center">
              <span className="text-xs font-semibold uppercase tracking-wider text-muted">Build mode</span>
              <span className="relative block sm:mt-1 lg:mt-0">
                <select
                  value={filters.buildMode}
                  onChange={(event) => onChange({ ...filters, buildMode: event.target.value as GalleryFilters['buildMode'] })}
                  className="filter-input min-h-9 appearance-none py-1.5 pl-3 pr-8 text-sm"
                >
                  <option value="all">All modes</option>
                  {Object.entries(buildModeLabels).map(([value, label]) => (
                    <option key={value} value={value}>{label}</option>
                  ))}
                </select>
                <ChevronDown aria-hidden="true" size={14} className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-muted" />
              </span>
            </label>

            <label className="flex min-w-0 items-center justify-between gap-2 sm:block lg:flex lg:items-center">
              <span className="text-xs font-semibold uppercase tracking-wider text-muted">Min score</span>
              <span className="relative block sm:mt-1 lg:mt-0">
                <select
                  value={filters.minimumScore}
                  onChange={(event) => onChange({ ...filters, minimumScore: Number(event.target.value) as GalleryFilters['minimumScore'] })}
                  className="filter-input min-h-9 appearance-none py-1.5 pl-3 pr-8 text-sm"
                >
                  {scoreOptions.map((option) => (
                    <option key={option.value} value={option.value}>{option.label}</option>
                  ))}
                </select>
                <ChevronDown aria-hidden="true" size={14} className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-muted" />
              </span>
            </label>
          </div>
        )}
      </div>

      <p role="status" className="mt-4 font-mono text-xs tabular-nums text-muted">
        {resultCount === totalCount
          ? `Showing all ${totalCount} concepts`
          : `Showing ${resultCount} of ${totalCount} concepts`}
      </p>
    </header>
  )
}
