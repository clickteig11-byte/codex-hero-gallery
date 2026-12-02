import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronLeft, Monitor, Smartphone } from 'lucide-react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { demos, formatCatalogIndex } from '../data/demoCatalog'
import type { DemoEntry } from '../types/demo'
import { MarkdownDrawer } from './MarkdownDrawer'
import type { InspectorTab } from './MarkdownDrawer'

const viewports = [
  { name: 'Desktop', size: 1440, icon: Monitor },
  { name: 'Mobile', size: 390, icon: Smartphone },
] as const

const inspectorTabs: { id: InspectorTab; label: string }[] = [
  { id: 'overview', label: 'Overview' },
  { id: 'prompt', label: 'PROMPT.md' },
  { id: 'design', label: 'DESIGN.md' },
]

function BackLink() {
  return (
    <Link to="/" className="toolbar-button w-fit">
      <ChevronLeft aria-hidden="true" size={16} />
      <span>Gallery</span>
    </Link>
  )
}

export function DemoViewer() {
  const { slug } = useParams<'slug'>()
  const index = demos.findIndex((entry) => entry.slug === slug)
  const demo = index >= 0 ? demos[index] : undefined

  if (!demo) {
    return (
      <main className="mx-auto grid min-h-dvh max-w-2xl content-center justify-items-center gap-4 px-4 text-center">
        <h1 className="font-serif text-5xl leading-none">Concept not found</h1>
        <p className="text-muted">This concept isn’t in the gallery manifest.</p>
        <BackLink />
      </main>
    )
  }

  return <DemoStage demo={demo} index={index} />
}

function DemoStage({ demo, index }: { demo: DemoEntry; index: number }) {
  const navigate = useNavigate()
  const [viewport, setViewport] = useState<(typeof viewports)[number]['size']>(1440)
  const [activeTab, setActiveTab] = useState<InspectorTab | null>(null)
  const inspectorTrigger = useRef<HTMLButtonElement | null>(null)

  const stepDemo = useCallback(
    (delta: number) => {
      if (demos.length <= 1) return
      const nextIndex = (index + delta + demos.length) % demos.length
      navigate(`/demo/${demos[nextIndex].slug}`)
    },
    [index, navigate],
  )

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.altKey) return
      const target = event.target as HTMLElement | null
      if (target && ['INPUT', 'SELECT', 'TEXTAREA'].includes(target.tagName)) return
      if (event.key === 'ArrowLeft') {
        event.preventDefault()
        stepDemo(-1)
      } else if (event.key === 'ArrowRight') {
        event.preventDefault()
        stepDemo(1)
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [stepDemo])

  function closeInspector() {
    setActiveTab(null)
    inspectorTrigger.current?.focus()
  }

  return (
    <main className="demo-viewer flex min-w-0 flex-col bg-stone/60">
      <header className="sticky top-0 z-20 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b border-line bg-white px-3 py-2.5 sm:px-5">
        <div className="flex min-w-0 flex-wrap items-center gap-2">
          <BackLink />

          <div className="flex min-w-0 items-center gap-1 rounded-lg border border-line bg-canvas p-0.5">
            <button
              type="button"
              onClick={() => stepDemo(-1)}
              aria-label="Previous concept"
              title="Previous concept (←)"
              className="toolbar-button min-h-8 border-transparent bg-transparent px-2 hover:bg-white"
            >
              <ArrowLeft aria-hidden="true" size={14} />
            </button>

            <label className="min-w-0">
              <span className="sr-only">Switch concept</span>
              <select
                aria-label="Switch concept"
                value={demo.slug}
                onChange={(event) => navigate(`/demo/${event.target.value}`)}
                className="max-w-[14rem] cursor-pointer truncate rounded bg-transparent px-1.5 py-1 text-sm font-medium text-ink focus:outline-none sm:max-w-[20rem]"
              >
                {demos.map((entry, idx) => (
                  <option key={entry.slug} value={entry.slug}>
                    {formatCatalogIndex(idx)} / {String(demos.length).padStart(2, '0')} · {entry.title}
                  </option>
                ))}
              </select>
            </label>

            <button
              type="button"
              onClick={() => stepDemo(1)}
              aria-label="Next concept"
              title="Next concept (→)"
              className="toolbar-button min-h-8 border-transparent bg-transparent px-2 hover:bg-white"
            >
              <ArrowRight aria-hidden="true" size={14} />
            </button>
          </div>

          <span className="score-badge">{demo.score}/100</span>
        </div>

        <div className="flex min-w-0 flex-wrap items-center gap-2">
          <div role="group" aria-label="Preview viewport" className="flex gap-0.5 rounded-lg border border-line bg-canvas p-0.5">
            {viewports.map(({ name, size, icon: Icon }) => (
              <button
                key={size}
                type="button"
                aria-pressed={viewport === size}
                onClick={() => setViewport(size)}
                className="toolbar-button min-h-8 border-transparent bg-transparent px-2.5 text-xs aria-pressed:border-line aria-pressed:bg-white aria-pressed:shadow-sm"
              >
                <Icon aria-hidden="true" size={14} />
                <span>{name}</span>
                <span className="hidden font-mono text-[11px] text-muted sm:inline">{size}px</span>
              </button>
            ))}
          </div>

          <div role="group" aria-label="Studio inspector" className="flex gap-0.5 rounded-lg border border-line bg-canvas p-0.5">
            {inspectorTabs.map((tab) => {
              const isSelected = activeTab === tab.id
              return (
                <button
                  key={tab.id}
                  type="button"
                  aria-expanded={isSelected}
                  aria-controls={activeTab ? 'demo-document' : undefined}
                  onClick={(event) => {
                    inspectorTrigger.current = event.currentTarget
                    setActiveTab(isSelected ? null : tab.id)
                  }}
                  className="toolbar-button min-h-8 border-transparent bg-transparent px-2.5 text-xs aria-expanded:border-line aria-expanded:bg-white aria-expanded:shadow-sm"
                >
                  {tab.label}
                </button>
              )
            })}
          </div>

          <a
            href={demo.demoPath}
            target="_blank"
            rel="noopener noreferrer"
            className="toolbar-button min-h-8 px-2.5 text-xs"
          >
            <span>Raw HTML</span>
            <ArrowUpRight aria-hidden="true" size={14} />
          </a>
        </div>
      </header>

      <div className={`relative flex min-h-0 min-w-0 flex-1 justify-center overflow-hidden ${viewport === 390 ? 'sm:p-6' : ''}`}>
        <div
          className={`relative flex w-full flex-col bg-white ${
            viewport === 390
              ? 'max-w-[390px] overflow-hidden shadow-lg ring-1 ring-line sm:rounded-2xl'
              : 'max-w-[1440px] shadow-sm ring-1 ring-line/60'
          }`}
        >
          {viewport === 390 && (
            <div className="flex shrink-0 items-center justify-between border-b border-line bg-canvas px-3 py-1.5 font-mono text-[11px] text-muted">
              <span>Mobile Preview</span>
              <span>390px</span>
            </div>
          )}
          <div className="relative min-h-0 flex-1">
            <iframe
              key={demo.demoPath}
              src={demo.demoPath}
              title={`${demo.title} demo`}
              sandbox="allow-scripts allow-same-origin"
              className="absolute inset-0 block h-full w-full border-0"
            />
          </div>
        </div>

        {activeTab && (
          <MarkdownDrawer
            demo={demo}
            catalogIndex={index}
            activeTab={activeTab}
            onTabChange={setActiveTab}
            onClose={closeInspector}
          />
        )}
      </div>
    </main>
  )
}
