import { useLayoutEffect, useRef, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { categoryLabels, formatCatalogIndex, getDistinctModeBadge } from '../data/demoCatalog'
import type { DemoEntry } from '../types/demo'

const previewWidth = 1440
const previewHeight = 900

export function DemoCard({ demo, index }: { demo: DemoEntry; index: number }) {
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
  const modeBadge = getDistinctModeBadge(demo)

  return (
    <Link
      to={`/demo/${demo.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-xl border border-line bg-white transition hover:border-muted/60 hover:shadow-md"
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
          style={{ width: previewWidth, height: previewHeight, transform: `scale(${scale})` }}
          className="pointer-events-none absolute inset-0 origin-top-left border-0 bg-white"
        />

        <span className="pointer-events-none absolute left-3 top-3 rounded-md border border-line/80 bg-white/90 px-2 py-0.5 font-mono text-[11px] font-semibold tabular-nums text-ink backdrop-blur-sm">
          {formatCatalogIndex(index)}
        </span>

        <span className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-full border border-line/80 bg-white/95 px-2.5 py-1 text-xs font-medium text-ink opacity-0 shadow-sm backdrop-blur-sm transition-opacity group-hover:opacity-100">
          Inspect
          <ArrowUpRight aria-hidden="true" size={13} />
        </span>
      </div>

      <div className="flex flex-1 flex-col justify-between border-t border-line p-4 sm:p-5">
        <div>
          <div className="flex items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="metadata-badge">{categoryLabels[demo.category]}</span>
              {modeBadge && <span className="metadata-badge">{modeBadge}</span>}
            </div>
            <span className="score-badge">{demo.score}/100</span>
          </div>

          <h2 className="mt-3 min-w-0 break-words font-serif text-2xl leading-tight tracking-[-0.015em] group-hover:underline group-hover:decoration-1 group-hover:underline-offset-4">
            {demo.title}
          </h2>
          {demo.industry && (
            <p className="mt-1 truncate text-sm text-muted">{demo.industry}</p>
          )}
        </div>

        <div className="mt-4 flex items-center justify-between gap-3 border-t border-line pt-3">
          <span title={kitName} className="min-w-0 truncate font-mono text-[11px] text-muted">
            Kit #{kitNumber} · {display} / {body}
          </span>
          <span
            className="flex shrink-0 items-center gap-1.5"
            role="img"
            aria-label={`Palette: ${Object.entries(demo.palette)
              .map(([name, color]) => `${name} ${color}`)
              .join(', ')}`}
          >
            {Object.entries(demo.palette).map(([name, color]) => (
              <span
                key={name}
                title={`${name} ${color}`}
                className="size-3 rounded-full border border-ink/15"
                style={{ backgroundColor: color }}
              />
            ))}
          </span>
        </div>
      </div>
    </Link>
  )
}
