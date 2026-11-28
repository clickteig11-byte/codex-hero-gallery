import { useEffect, useRef, useState } from 'react'
import { Check, Copy, X } from 'lucide-react'
import { MarkdownContent } from './MarkdownContent'

type DocumentState =
  | { status: 'loading' | 'error' }
  | { status: 'ready'; source: string }

interface MarkdownDrawerProps {
  title: string
  path: string
  onClose: () => void
}

export function MarkdownDrawer({ title, path, onClose }: MarkdownDrawerProps) {
  const [document, setDocument] = useState<DocumentState>({ status: 'loading' })
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'error'>('idle')
  const closeButton = useRef<HTMLButtonElement>(null)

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
    const controller = new AbortController()

    async function loadDocument() {
      try {
        const response = await fetch(path, { signal: controller.signal })
        if (!response.ok || response.headers.get('content-type')?.includes('text/html')) {
          throw new Error('Markdown document unavailable')
        }
        const source = await response.text()
        if (!controller.signal.aborted) setDocument({ status: 'ready', source })
      } catch {
        if (!controller.signal.aborted) setDocument({ status: 'error' })
      }
    }

    void loadDocument()
    return () => controller.abort()
  }, [path])

  async function copyDocument() {
    if (document.status !== 'ready') return

    try {
      await navigator.clipboard.writeText(document.source)
      setCopyStatus('copied')
    } catch {
      setCopyStatus('error')
    }
  }

  return (
    <aside id="demo-document" aria-labelledby="demo-document-title" className="markdown-drawer absolute inset-y-0 right-0 z-10 flex w-full max-w-[38rem] flex-col border-l border-line bg-white shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line px-4 py-3 sm:px-6">
        <h2 id="demo-document-title" className="font-mono text-sm font-semibold">{title}</h2>
        <div className="flex items-center gap-2">
          <button type="button" onClick={copyDocument} disabled={document.status !== 'ready'} className="toolbar-button disabled:opacity-50">
            {copyStatus === 'copied' ? <Check aria-hidden="true" size={15} /> : <Copy aria-hidden="true" size={15} />}
            {copyStatus === 'copied' ? 'Copied' : 'Copy to Clipboard'}
          </button>
          <button ref={closeButton} type="button" onClick={onClose} aria-label="Close document" className="toolbar-button px-2">
            <X aria-hidden="true" size={18} />
          </button>
        </div>
        <p role="status" className={copyStatus === 'error' ? 'w-full text-sm text-muted' : 'sr-only'}>
          {copyStatus === 'copied' && 'Document copied to clipboard.'}
          {copyStatus === 'error' && 'Clipboard access failed. You can select and copy the text below.'}
        </p>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-6 sm:px-6">
        {document.status === 'loading' && <p role="status" className="text-muted">Loading {title}…</p>}
        {document.status === 'error' && <p role="alert" className="text-muted">Couldn’t load {title}.</p>}
        {document.status === 'ready' && <MarkdownContent source={document.source} />}
      </div>
    </aside>
  )
}
