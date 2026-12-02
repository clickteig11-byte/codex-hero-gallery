import { useEffect, useRef, useState } from 'react'
import { Check, Copy, X } from 'lucide-react'
import { buildModeLabels, categoryFullLabels, formatCatalogIndex } from '../data/demoCatalog'
import type { DemoEntry } from '../types/demo'
import { MarkdownContent } from './MarkdownContent'

export type InspectorTab = 'overview' | 'prompt' | 'design'

type DocumentState =
  | { status: 'loading' | 'error' }
  | { status: 'ready'; source: string }

interface MarkdownDrawerProps {
  demo: DemoEntry
  catalogIndex: number
  activeTab: InspectorTab
  onTabChange: (tab: InspectorTab) => void
  onClose: () => void
}

const tabs: { id: InspectorTab; label: string }[] = [
  { id: 'overview', label: 'Overview' },
  { id: 'prompt', label: 'PROMPT.md' },
  { id: 'design', label: 'DESIGN.md' },
]

const scoreMetrics: { key: keyof DemoEntry['scoreBreakdown']; label: string }[] = [
  { key: 'antiSlop', label: 'Anti-Slop Discipline' },
  { key: 'typography', label: 'Typography & Hierarchy' },
  { key: 'surfaceContrast', label: 'Surface & Contrast' },
  { key: 'conversionFit', label: 'Domain & Conversion Fit' },
]

export function MarkdownDrawer({ demo, catalogIndex, activeTab, onTabChange, onClose }: MarkdownDrawerProps) {
  const [document, setDocument] = useState<DocumentState>({ status: 'loading' })
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'error'>('idle')
  const [copiedHex, setCopiedHex] = useState<string | null>(null)
  const closeButton = useRef<HTMLButtonElement>(null)

  const docPath = activeTab === 'prompt' ? demo.promptPath : activeTab === 'design' ? demo.designPath : null

  useEffect(() => {
    closeButton.current?.focus()
  }, [])

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape' && !event.defaultPrevented) onClose()
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [onClose])

  useEffect(() => {
    setCopyStatus('idle')
    if (!docPath) return

    setDocument({ status: 'loading' })
    const controller = new AbortController()

    async function loadDocument(targetPath: string) {
      try {
        const response = await fetch(targetPath, { signal: controller.signal })
        if (!response.ok || response.headers.get('content-type')?.includes('text/html')) {
          throw new Error('Markdown document unavailable')
        }
        const source = await response.text()
        if (!controller.signal.aborted) setDocument({ status: 'ready', source })
      } catch {
        if (!controller.signal.aborted) setDocument({ status: 'error' })
      }
    }

    void loadDocument(docPath)
    return () => controller.abort()
  }, [docPath])

  async function copyDocument() {
    if (document.status !== 'ready') return
    try {
      await navigator.clipboard.writeText(document.source)
      setCopyStatus('copied')
    } catch {
      setCopyStatus('error')
    }
  }

  async function copyHex(hex: string) {
    try {
      await navigator.clipboard.writeText(hex)
      setCopiedHex(hex)
      setTimeout(() => setCopiedHex((cur) => (cur === hex ? null : cur)), 1500)
    } catch {
      // ignore clipboard denial
    }
  }

  return (
    <aside
      id="demo-document"
      aria-labelledby="demo-document-title"
      className="markdown-drawer absolute inset-y-0 right-0 z-10 flex w-full max-w-[36rem] flex-col border-l border-line bg-white shadow-xl"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line px-4 py-3 sm:px-5">
        <div className="flex items-center gap-1 rounded-lg border border-line bg-canvas p-0.5" role="tablist" aria-label="Inspector views">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                activeTab === tab.id
                  ? 'bg-white text-ink shadow-sm ring-1 ring-line'
                  : 'text-muted hover:text-ink'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          {docPath && (
            <button
              type="button"
              onClick={copyDocument}
              disabled={document.status !== 'ready'}
              className="toolbar-button min-h-8 px-2.5 text-xs disabled:opacity-50"
            >
              {copyStatus === 'copied' ? <Check aria-hidden="true" size={14} /> : <Copy aria-hidden="true" size={14} />}
              <span>{copyStatus === 'copied' ? 'Copied' : 'Copy'}</span>
            </button>
          )}
          <button
            ref={closeButton}
            type="button"
            onClick={onClose}
            aria-label="Close inspector"
            className="toolbar-button min-h-8 px-2"
          >
            <X aria-hidden="true" size={16} />
          </button>
        </div>

        <h2 id="demo-document-title" className="sr-only">
          {demo.title} — {tabs.find((t) => t.id === activeTab)?.label}
        </h2>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-5 sm:px-6">
        {activeTab === 'overview' ? (
          <div className="grid gap-6">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-muted">
                Catalog #{formatCatalogIndex(catalogIndex)} · Source Concept #{demo.conceptNumber}
              </p>
              <h3 className="mt-1 font-serif text-3xl leading-tight">{demo.title}</h3>
              {demo.tagline && <p className="mt-2 text-sm leading-relaxed text-muted">{demo.tagline}</p>}
            </div>

            <section className="rounded-xl border border-line bg-canvas p-4">
              <div className="flex items-baseline justify-between border-b border-line pb-3">
                <span className="text-sm font-semibold">Harsh Anti-Slop Rubric</span>
                <span className="font-mono text-lg font-semibold tabular-nums">{demo.score}/100</span>
              </div>
              <div className="mt-3 grid gap-3">
                {scoreMetrics.map(({ key, label }) => {
                  const pts = demo.scoreBreakdown[key]
                  const pct = Math.round((pts / 25) * 100)
                  return (
                    <div key={key}>
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-muted">{label}</span>
                        <span className="font-mono font-semibold tabular-nums">{pts}/25</span>
                      </div>
                      <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-stone">
                        <div className="h-full rounded-full bg-ink" style={{ width: `${pct}%` }} />
                      </div>
                    </div>
                  )
                })}
              </div>
            </section>

            <section className="grid gap-2.5">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-muted">Palette Tokens</h4>
                <span className="font-mono text-[11px] text-muted">Click hex to copy</span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {Object.entries(demo.palette).map(([token, hex]) => (
                  <button
                    key={token}
                    type="button"
                    onClick={() => copyHex(hex)}
                    className="flex items-center justify-between rounded-lg border border-line bg-white px-3 py-2 text-left transition hover:border-muted/60"
                  >
                    <span className="flex items-center gap-2.5">
                      <span
                        className="size-4 shrink-0 rounded-full border border-ink/15"
                        style={{ backgroundColor: hex }}
                      />
                      <span className="text-xs font-medium capitalize text-ink">{token}</span>
                    </span>
                    <span className="font-mono text-xs text-muted">
                      {copiedHex === hex ? 'Copied' : hex}
                    </span>
                  </button>
                ))}
              </div>
            </section>

            <section className="rounded-xl border border-line bg-white p-4">
              <div className="flex items-center justify-between border-b border-line pb-2.5">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-muted">Typography Pairing</h4>
                <span className="font-mono text-xs text-muted">Kit #{demo.fontKit.kitNumber}</span>
              </div>
              <dl className="mt-3 grid gap-2 text-sm">
                <div className="flex items-baseline justify-between gap-3">
                  <dt className="text-muted">Kit Name</dt>
                  <dd className="font-medium text-ink">{demo.fontKit.kitName}</dd>
                </div>
                <div className="flex items-baseline justify-between gap-3">
                  <dt className="text-muted">Display</dt>
                  <dd className="font-mono text-xs text-ink">{demo.fontKit.display}</dd>
                </div>
                <div className="flex items-baseline justify-between gap-3">
                  <dt className="text-muted">Body</dt>
                  <dd className="font-mono text-xs text-ink">{demo.fontKit.body}</dd>
                </div>
                <div className="flex items-baseline justify-between gap-3">
                  <dt className="text-muted">Mono</dt>
                  <dd className="font-mono text-xs text-ink">{demo.fontKit.mono}</dd>
                </div>
              </dl>
            </section>

            <section className="grid gap-2 border-t border-line pt-4 text-sm">
              <div className="flex items-baseline justify-between gap-3">
                <span className="text-muted">Category</span>
                <span className="font-medium">{categoryFullLabels[demo.category]}</span>
              </div>
              <div className="flex items-baseline justify-between gap-3">
                <span className="text-muted">Build Mode</span>
                <span className="font-medium">{buildModeLabels[demo.buildMode]}</span>
              </div>
              {demo.industry && (
                <div className="flex items-baseline justify-between gap-3">
                  <span className="text-muted">Industry</span>
                  <span className="text-right font-medium">{demo.industry}</span>
                </div>
              )}
            </section>
          </div>
        ) : (
          <>
            {document.status === 'loading' && <p role="status" className="text-muted">Loading {activeTab.toUpperCase()}…</p>}
            {document.status === 'error' && <p role="alert" className="text-muted">Couldn’t load document.</p>}
            {document.status === 'ready' && <MarkdownContent source={document.source} />}
          </>
        )}
      </div>
    </aside>
  )
}
