import type { ReactNode } from 'react'

const headingPattern = /^ {0,3}(#{1,6})[ \t]+(.+?)\s*#*\s*$/
const fencePattern = /^ {0,3}(`{3,}|~{3,})\s*(.*)$/
const quotePattern = /^ {0,3}>[ \t]?/
const listPattern = /^([ \t]*)(?:([-+*])|(\d{1,9})[.)])([ \t]+)(.*)$/
const rulePattern = /^ {0,3}(?:(?:-\s*){3,}|(?:\*\s*){3,}|(?:_\s*){3,})$/
const headingTags = ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'] as const

function renderInline(source: string): ReactNode[] {
  const pattern = /\\([\\`*_[\]|])|(`+)(.+?)\2|\*\*(.+?)\*\*|__(.+?)__|\*([^*]+)\*|_([^_]+)_/g
  const nodes: ReactNode[] = []
  let cursor = 0

  for (const match of source.matchAll(pattern)) {
    const [token, escaped, , code, asteriskBold, underscoreBold, asteriskItalic, underscoreItalic] = match
    const key = match.index ?? 0
    const bold = asteriskBold ?? underscoreBold
    const italic = asteriskItalic ?? underscoreItalic

    nodes.push(source.slice(cursor, key))
    if (escaped) nodes.push(escaped)
    else if (code !== undefined) nodes.push(<code key={key}>{code}</code>)
    else if (bold !== undefined) nodes.push(<strong key={key}>{renderInline(bold)}</strong>)
    else if (italic !== undefined) nodes.push(<em key={key}>{renderInline(italic)}</em>)
    cursor = key + token.length
  }

  nodes.push(source.slice(cursor))
  return nodes
}

function tableCells(line: string) {
  return line.trim().replace(/^\||(?<!\\)\|$/g, '').split(/(?<!\\)\|/)
    .map((cell) => cell.trim().replaceAll('\\|', '|'))
}

function tableAlignment(lines: string[], index: number): ('left' | 'center' | 'right')[] | null {
  if (!lines[index]?.includes('|') || !lines[index + 1]) return null

  const separators = tableCells(lines[index + 1])
  if (separators.length !== tableCells(lines[index]).length ||
      !separators.every((cell) => /^:?-{3,}:?$/.test(cell))) return null

  return separators.map((cell) => {
    if (cell.endsWith(':')) return cell.startsWith(':') ? 'center' : 'right'
    return 'left'
  })
}

function isBlockStart(lines: string[], index: number) {
  const line = lines[index]
  return headingPattern.test(line) || fencePattern.test(line) || quotePattern.test(line) ||
    listPattern.test(line) || rulePattern.test(line) || tableAlignment(lines, index) !== null
}

function renderList(lines: string[], start: number, marker: RegExpMatchArray) {
  const indent = marker[1].length
  const ordered = marker[3] !== undefined
  const items: ReactNode[] = []
  let index = start

  while (index < lines.length) {
    const item = lines[index].match(listPattern)
    if (!item || item[1].length !== indent || (item[3] !== undefined) !== ordered ||
        rulePattern.test(lines[index])) break

    const itemStart = index
    const contentIndent = item[0].length - item[5].length
    const content = [item[5]]
    index++

    while (index < lines.length) {
      const line = lines[index]
      if (!line.trim()) {
        while (index < lines.length && !lines[index].trim()) index++
        if (index === lines.length || lines[index].search(/\S/) <= indent) break
        content.push('')
        continue
      }

      const lineIndent = line.search(/\S/)
      if (lineIndent <= indent) break
      content.push(line.slice(Math.min(lineIndent, contentIndent)))
      index++
    }

    items.push(<li key={itemStart}>{renderBlocks(content)}</li>)
  }

  return {
    node: ordered
      ? <ol key={start} start={Number(marker[3])}>{items}</ol>
      : <ul key={start}>{items}</ul>,
    next: index,
  }
}

function renderBlocks(lines: string[]): ReactNode[] {
  const blocks: ReactNode[] = []
  let index = 0

  while (index < lines.length) {
    const line = lines[index]
    const start = index

    if (!line.trim()) {
      index++
      continue
    }

    const fence = line.match(fencePattern)
    const heading = line.match(headingPattern)
    const list = line.match(listPattern)
    const alignment = tableAlignment(lines, index)

    if (fence) {
      const marker = fence[1]
      const isClosingFence = new RegExp('^ {0,3}' + marker[0] + '{' + marker.length + ',}[ \\t]*$')
      index++
      while (index < lines.length && !isClosingFence.test(lines[index])) index++
      blocks.push(<pre key={start}><code>{lines.slice(start + 1, index).join('\n')}</code></pre>)
      if (index < lines.length) index++
    } else if (heading) {
      const Heading = headingTags[heading[1].length - 1]
      blocks.push(<Heading key={start}>{renderInline(heading[2])}</Heading>)
      index++
    } else if (quotePattern.test(line)) {
      const content: string[] = []
      while (index < lines.length && quotePattern.test(lines[index])) {
        content.push(lines[index++].replace(quotePattern, ''))
      }
      blocks.push(<blockquote key={start}>{renderBlocks(content)}</blockquote>)
    } else if (rulePattern.test(line)) {
      blocks.push(<hr key={start} />)
      index++
    } else if (list) {
      const result = renderList(lines, start, list)
      blocks.push(result.node)
      index = result.next
    } else if (alignment) {
      const headings = tableCells(line)
      const rows: string[][] = []
      index += 2
      while (index < lines.length && lines[index].includes('|')) {
        rows.push(tableCells(lines[index++]))
      }

      blocks.push(
        <div key={start} className="overflow-x-auto" role="region" tabIndex={0} aria-label="Markdown table">
          <table>
            <thead>
              <tr>
                {headings.map((cell, column) => (
                  <th key={column} scope="col" style={{ textAlign: alignment[column] }}>{renderInline(cell)}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, rowIndex) => (
                <tr key={rowIndex}>
                  {headings.map((_, column) => (
                    <td key={column} style={{ textAlign: alignment[column] }}>{renderInline(row[column] ?? '')}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>,
      )
    } else {
      index++
      while (index < lines.length && lines[index].trim() && !isBlockStart(lines, index)) index++
      blocks.push(<p key={start}>{renderInline(lines.slice(start, index).map((part) => part.trim()).join(' '))}</p>)
    }
  }

  return blocks
}

export function MarkdownContent({ source }: { source: string }) {
  return <div className="markdown-content">{renderBlocks(source.split(/\r\n?|\n/))}</div>
}
