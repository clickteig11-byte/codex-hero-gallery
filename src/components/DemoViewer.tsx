import { useRef, useState } from 'react'
import { ArrowUpRight, ChevronLeft, Monitor, Smartphone } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { demos } from '../data/demoCatalog'
import type { DemoEntry } from '../types/demo'
import { MarkdownDrawer } from './MarkdownDrawer'

const viewports = [
  { name: 'Desktop', size: 1440, icon: Monitor },
  { name: 'Mobile', size: 390, icon: Smartphone },
] as const

const documents = [
  { title: 'PROMPT.md', field: 'promptPath' },
  { title: 'DESIGN.md', field: 'designPath' },
] as const

type DocumentOption = (typeof documents)[number]

function BackLink() {
  return (
    <Link to="/" className="toolbar-button w-fit">
      <ChevronLeft aria-hidden="true" size={16} />
      Back to Gallery
    </Link>
  )
}

export function DemoViewer() {
  const { slug } = useParams<'slug'>()
  const demo = demos.find((entry) => entry.slug === slug)

  if (!demo) {
    return (
      <main className="mx-auto grid min-h-dvh max-w-2xl content-center justify-items-center gap-4 px-4 text-center">
        <h1 className="font-serif text-5xl leading-none">Demo not found</h1>
        <p className="text-muted">This demo isn’t in the gallery.</p>
        <BackLink />
      </main>
    )
  }

  return <DemoStage key={demo.slug} demo={demo} />
}

function DemoStage({ demo }: { demo: DemoEntry }) {
  const [viewport, setViewport] = useState<(typeof viewports)[number]['size']>(1440)
  const [activeDocument, setActiveDocument] = useState<DocumentOption | null>(null)
  const documentTrigger = useRef<HTMLButtonElement | null>(null)

  function closeDocument() {
    setActiveDocument(null)
    documentTrigger.current?.focus()
  }

  return (
    <main className="demo-viewer flex min-w-0 flex-col">
      <header className="sticky top-0 z-20 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-b border-line bg-white px-4 py-3 sm:px-6">
        <div className="flex min-w-0 flex-wrap items-center gap-x-4 gap-y-2">
          <BackLink />
          <div className="flex min-w-0 flex-wrap items-center gap-2">
            <span className="font-mono text-xs text-muted">#{demo.conceptNumber}</span>
            <h1 className="min-w-0 break-words font-serif text-2xl leading-tight">{demo.title}</h1>
            <span className="score-badge">{demo.score}/100</span>
          </div>
        </div>

        <div className="flex min-w-0 flex-wrap items-center gap-x-3 gap-y-2">
          <div role="group" aria-label="Preview viewport" className="flex gap-0.5 rounded-lg border border-line bg-canvas p-0.5">
            {viewports.map(({ name, size, icon: Icon }) => (
              <button
                key={size}
                type="button"
                aria-pressed={viewport === size}
                onClick={() => setViewport(size)}
                className="toolbar-button border-transparent aria-pressed:border-line aria-pressed:bg-white aria-pressed:shadow-sm"
              >
                <Icon aria-hidden="true" size={15} />
                {name}
                <span className="hidden font-mono text-xs text-muted sm:inline">{size}px</span>
              </button>
            ))}
          </div>

          <div className="flex min-w-0 flex-wrap items-center gap-2">
            {documents.map((option) => (
              <button
                key={option.field}
                type="button"
                aria-expanded={activeDocument === option}
                aria-controls={activeDocument ? 'demo-document' : undefined}
                onClick={(event) => {
                  documentTrigger.current = event.currentTarget
                  setActiveDocument(activeDocument === option ? null : option)
                }}
                className="toolbar-button aria-expanded:border-muted/60 aria-expanded:bg-stone"
              >
                View {option.title}
              </button>
            ))}
            <a href={demo.demoPath} target="_blank" rel="noopener noreferrer" className="toolbar-button">
              Open Raw HTML
              <ArrowUpRight aria-hidden="true" size={15} />
            </a>
          </div>
        </div>
      </header>

      <div className={`relative flex min-h-0 min-w-0 flex-1 justify-center overflow-hidden ${viewport === 390 ? 'sm:p-6' : ''}`}>
        <div className={`relative w-full bg-white ${viewport === 390 ? 'max-w-[390px] shadow-lg ring-1 ring-line' : 'max-w-[1440px]'}`}>
          <iframe
            src={demo.demoPath}
            title={`${demo.title} demo`}
            sandbox="allow-scripts allow-same-origin"
            className="absolute inset-0 block h-full w-full border-0"
          />
        </div>

        {activeDocument && (
          <MarkdownDrawer
            key={activeDocument.field}
            title={activeDocument.title}
            path={demo[activeDocument.field]}
            onClose={closeDocument}
          />
        )}
      </div>
    </main>
  )
}
