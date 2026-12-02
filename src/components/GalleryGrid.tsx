import { useState } from 'react'
import { LayoutTemplate } from 'lucide-react'
import { buildModeLabels, categoryFullLabels, categoryLabels, demos } from '../data/demoCatalog'
import type { DemoEntry } from '../types/demo'
import { DemoCard } from './DemoCard'
import { defaultFilters, GalleryHeader } from './GalleryHeader'
import type { GalleryFilters } from './GalleryHeader'

function matchesFilters(demo: DemoEntry, { query, category, buildMode, minimumScore }: GalleryFilters) {
  if (category !== 'all' && demo.category !== category) return false
  if (buildMode !== 'all' && demo.buildMode !== buildMode) return false
  if (demo.score < minimumScore) return false

  const { kitNumber, kitName, display, body, mono } = demo.fontKit
  const searchable = [
    demo.title,
    demo.slug,
    demo.industry,
    demo.tagline,
    demo.category,
    categoryLabels[demo.category],
    categoryFullLabels[demo.category],
    buildModeLabels[demo.buildMode],
    `Kit #${kitNumber}`,
    kitName,
    display,
    body,
    mono,
  ]
    .filter(Boolean)
    .join(' ')
    .toLowerCase()

  return query
    .toLowerCase()
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .every((term) => searchable.includes(term))
}

export function GalleryGrid() {
  const [filters, setFilters] = useState(defaultFilters)
  const results = demos.filter((demo) => matchesFilters(demo, filters))

  return (
    <main className="mx-auto min-h-dvh max-w-[90rem] px-4 pb-12 sm:px-8 lg:px-12">
      <GalleryHeader
        filters={filters}
        onChange={setFilters}
        resultCount={results.length}
        totalCount={demos.length}
      />

      {results.length ? (
        <ul aria-label="Demos" className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {results.map((demo) => (
            <li key={demo.slug} className="min-w-0">
              <DemoCard demo={demo} index={demos.indexOf(demo)} />
            </li>
          ))}
        </ul>
      ) : (
        <section className="grid min-h-56 content-center justify-items-center rounded-xl border border-dashed border-line bg-white/60 px-5 py-10 text-center sm:min-h-64">
          <div className="mb-4 grid size-11 place-items-center rounded-lg bg-stone text-muted">
            <LayoutTemplate aria-hidden="true" size={20} strokeWidth={1.5} />
          </div>
          <h2 className="font-serif text-3xl">{demos.length ? 'No matching concepts' : 'No demos yet'}</h2>
          <p className="mt-1 text-sm text-muted">
            {demos.length
              ? 'Try another keyword or reset your filters to view all 12 concepts.'
              : 'Approved concepts will appear here as they’re added.'}
          </p>
          {demos.length > 0 && (
            <button
              type="button"
              onClick={() => setFilters(defaultFilters)}
              className="toolbar-button mt-4"
            >
              Clear filters
            </button>
          )}
        </section>
      )}
    </main>
  )
}
