export type DemoCategory =
  | 'pure-code'
  | 'minimal-3d'
  | 'blue-collar-trades'
  | 'motion-video'
  | 'reanimate'

export type BuildMode = 'pure-code' | 'threejs-3d' | 'take-one-motion' | 'reanimate-motion'

export interface DemoEntry {
  slug: string
  title: string
  conceptNumber: number
  category: DemoCategory
  buildMode: BuildMode
  score: number
  scoreBreakdown: {
    antiSlop: number
    typography: number
    surfaceContrast: number
    conversionFit: number
  }
  fontKit: {
    kitNumber: string
    kitName: string
    display: string
    body: string
    mono: string
  }
  palette: {
    canvas: string
    ink: string
    cta: string
    accent: string
  }
  demoPath: string
  promptPath: string
  designPath: string
  industry?: string
  tagline?: string
}
