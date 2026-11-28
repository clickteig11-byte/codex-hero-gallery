import manifest from './demos.json'
import type { BuildMode, DemoCategory, DemoEntry } from '../types/demo'

export const demos = manifest as DemoEntry[]

export const categoryLabels = {
  'pure-code': 'Pure-Code',
  'minimal-3d': 'Minimal 3D',
  'blue-collar-trades': 'Blue-Collar & Trades',
  'motion-video': 'Motion Video',
  reanimate: 'Reanimate',
} satisfies Record<DemoCategory, string>

export const buildModeLabels = {
  'pure-code': 'Pure-Code',
  'threejs-3d': 'Three.js 3D',
  'take-one-motion': 'Take One Motion',
  'reanimate-motion': 'Reanimate Motion',
} satisfies Record<BuildMode, string>
