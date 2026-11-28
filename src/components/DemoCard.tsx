import { useLayoutEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { buildModeLabels, categoryLabels } from '../data/demoCatalog'
import type { DemoEntry } from '../types/demo'

const previewWidth = 1440
const previewHeight = 900

export function DemoCard({ demo }: { demo: DemoEntry }) {
  const previewRef = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(0)

  useLayoutEffect(() => {
    const preview = previewRef.current
    if (!preview) return

    setScale(preview.getBoundingClientRect().width / previewWidth)
    const observer = new ResizeObserver(([entry]) => {
      setScale(entry.contentRect.width / previewWidth)
    })
    observer.observe(preview)
    return () => observer.disconnect()
  }, [])

  const { kitNumber, kitName, display, body } = demo.fontKit

  return (
    <Link
      to={`/demo/${demo.slug}`}
      className="group block h-full overflow-hidden rounded-xl border border-line bg-white transition hover:border-muted/50 hover:shadow-md"
    >
      <div ref={previewRef} className="relative aspect-[16/10] overflow-hidden bg-stone">
        <iframe
          title={`${demo.title} preview`}
          aria-hidden="true"
          tabIndex={-1}
          src={demo.demoPath}
          loading="lazy"
          sandbox="allow-scripts allow-same-origin"
          width={previewWidth}
          height={previewHeight}
          style={{ transform: `scale(${scale})` }}
          className="pointer-events-none absolute inset-0 origin-top-left border-0 bg-white"
        />
      </div>

      <div className="border-t border-line p-4 sm:p-5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-xs text-muted">#{demo.conceptNumber}</span>
          <span className="metadata-badge">{categoryLabels[demo.category]}</span>
          <span className="metadata-badge">{buildModeLabels[demo.buildMode]}</span>
        </div>

        <div className="my-3 flex items-start justify-between gap-3">
          <h2 className="min-w-0 break-words font-serif text-3xl leading-tight group-hover:underline group-hover:decoration-1 group-hover:underline-offset-4">
            {demo.title}
          </h2>
          <span className="score-badge">{demo.score}/100</span>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-3">
          <span title={kitName} className="metadata-badge min-w-0 break-words">
            Kit #{kitNumber} · {display} / {body}
          </span>
          <span className="flex shrink-0 items-center gap-1.5" role="img" aria-label={`Palette: ${Object.entries(demo.palette).map(([name, color]) => `${name} ${color}`).join(', ')}`}>
            {Object.entries(demo.palette).map(([name, color]) => (
              <span key={name} title={`${name} ${color}`} className="size-3.5 rounded-full border border-ink/15" style={{ backgroundColor: color }} />
            ))}
          </span>
        </div>
      </div>
    </Link>
  )
}
