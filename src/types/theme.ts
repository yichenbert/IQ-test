export type DesignSystem = 'liquid-glass' | 'material-3' | 'fluent-2'
export type ColorMode = 'light' | 'dark'

export interface DesignSystemOption {
  id: DesignSystem
  name: string
  vendor: string
  badge: string
  subtitle: string
  lightSwatch: { bg: string; surface: string; accent: string }
  darkSwatch: { bg: string; surface: string; accent: string }
}

export const DESIGN_SYSTEM_OPTIONS: DesignSystemOption[] = [
  {
    id: 'liquid-glass',
    name: 'Liquid Glass',
    vendor: 'Apple',
    badge: 'iOS 26 · macOS',
    subtitle: '流体光学折射 · 双层高光描边 · 悬浮胶囊栏',
    lightSwatch: {
      bg: '#EAF0FB',
      surface: 'rgba(255, 255, 255, 0.72)',
      accent: '#007AFF',
    },
    darkSwatch: {
      bg: '#070B16',
      surface: 'rgba(30, 41, 68, 0.65)',
      accent: '#0A84FF',
    },
  },
  {
    id: 'material-3',
    name: 'Material Design 3',
    vendor: 'Google',
    badge: 'Material You',
    subtitle: '动态色调容器 · Tonal 表面层级 · 全胶囊控件',
    lightSwatch: {
      bg: '#F8F9FF',
      surface: '#EBEEF7',
      accent: '#0B57D0',
    },
    darkSwatch: {
      bg: '#111318',
      surface: '#1E2026',
      accent: '#A8C7FA',
    },
  },
  {
    id: 'fluent-2',
    name: 'Fluent Design 2',
    vendor: 'Microsoft',
    badge: 'Win11 Mica',
    subtitle: '云母与亚克力材质 · 1px 微光描边 · 建筑感圆角',
    lightSwatch: {
      bg: '#F3F3F3',
      surface: '#FFFFFF',
      accent: '#0067C0',
    },
    darkSwatch: {
      bg: '#191919',
      surface: '#2B2B2B',
      accent: '#60CDFF',
    },
  },
]
