import manifest from './demos.json'
import type { BuildMode, DemoCategory, DemoEntry } from '../types/demo'

export const demos = manifest as DemoEntry[]

export const categoryLabels = {
  'pure-code': 'Pure-Code',
  'blue-collar-trades': 'Trades',
  'minimal-3d': 'Minimal 3D',
  'motion-video': 'Motion',
  reanimate: 'Reanimate',
} satisfies Record<DemoCategory, string>

export const categoryFullLabels = {
  'pure-code': 'Pure-Code',
  'blue-collar-trades': 'Blue-Collar & Trades',
  'minimal-3d': 'Minimal 3D',
  'motion-video': 'Motion Video',
  reanimate: 'Reanimate',
} satisfies Record<DemoCategory, string>

export const buildModeLabels = {
  'pure-code': 'Pure-Code',
  'threejs-3d': 'Three.js 3D',
  'take-one-motion': 'Take One Motion',
  'reanimate-motion': 'Reanimate Motion',
} satisfies Record<BuildMode, string>

export function getDistinctModeBadge(demo: DemoEntry): string | null {
  switch (demo.buildMode) {
    case 'threejs-3d':
      return 'Three.js'
    case 'take-one-motion':
      return 'Scroll Story'
    case 'reanimate-motion':
      return 'Pinned Motion'
    case 'pure-code':
      return null
  }
}

export function formatCatalogIndex(index: number): string {
  return String(index + 1).padStart(2, '0')
}
