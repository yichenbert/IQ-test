import React, { useState, useRef, useEffect } from 'react'
import { useTheme } from '../contexts/ThemeContext'
import { DESIGN_SYSTEM_OPTIONS, type DesignSystem } from '../types/theme'
import { Check, ChevronDown, Sun, Moon, Sparkles, Layers, LayoutGrid } from 'lucide-react'

const SystemGlyph: React.FC<{ id: DesignSystem; className?: string }> = ({ id, className = 'w-3.5 h-3.5' }) => {
  if (id === 'liquid-glass') {
    return <Sparkles className={className} />
  }
  if (id === 'material-3') {
    return <Layers className={className} />
  }
  return <LayoutGrid className={className} />
}

export const ThemeSwitcher: React.FC = () => {
  const {
    designSystem,
    setDesignSystem,
    setColorMode,
    toggleColorMode,
    isDark,
    currentSystemOption,
  } = useTheme()
  const [isOpen, setIsOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setIsOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  return (
    <div className="flex items-center gap-1.5" ref={menuRef}>
      {/* Quick Day / Night Toggle */}
      <button
        type="button"
        onClick={toggleColorMode}
        className="ui-control-btn flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 transition-all active:scale-95"
        title={isDark ? '切换为浅色通透模式' : '切换为深色沉浸模式'}
        aria-label={isDark ? '切换为浅色模式' : '切换为深色模式'}
      >
        {isDark ? (
          <Sun className="w-4 h-4 text-amber-400 transition-transform duration-300 hover:rotate-45" />
        ) : (
          <Moon className="w-4 h-4 opacity-80 transition-transform duration-300 hover:-rotate-12" />
        )}
      </button>

      {/* Design System Selector */}
      <div className="relative">
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="ui-control-btn flex items-center gap-1.5 px-2.5 sm:px-3 h-8 sm:h-9 text-xs font-medium transition-all active:scale-[0.98]"
          title="切换 UI 设计语言 (Apple / Google / Microsoft)"
        >
          <span
            className="w-4 h-4 rounded-full flex items-center justify-center shrink-0"
            style={{
              backgroundColor: isDark
                ? currentSystemOption.darkSwatch.accent
                : currentSystemOption.lightSwatch.accent,
              color: isDark && designSystem !== 'liquid-glass' ? '#081528' : '#FFFFFF',
            }}
          >
            <SystemGlyph id={designSystem} className="w-2.5 h-2.5" />
          </span>
          <span className="hidden md:inline font-semibold tracking-tight">
            {currentSystemOption.name}
          </span>
          <ChevronDown
            className={`w-3.5 h-3.5 opacity-65 transition-transform duration-200 ${
              isOpen ? 'rotate-180' : ''
            }`}
          />
        </button>

        {isOpen && (
          <div className="ui-flyout absolute right-0 mt-2.5 w-[22rem] max-w-[calc(100vw-1.5rem)] p-2.5 z-50 animate-scaleIn origin-top-right">
            {/* Header & Light/Dark Segmented Control */}
            <div className="flex items-center justify-between px-2 pb-2.5 mb-2 border-b border-[var(--border-subtle)]">
              <div>
                <div className="text-xs font-bold text-[var(--text-primary)]">
                  UI 设计语言
                </div>
                <div className="text-[10px] text-[var(--text-muted)]">
                  实时切换材质、光学层次与交互几何
                </div>
              </div>

              <div className="flex items-center p-0.5 rounded-lg bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-[11px]">
                <button
                  type="button"
                  onClick={() => setColorMode('light')}
                  className={`flex items-center gap-1 px-2 py-1 rounded-md transition-all ${
                    !isDark
                      ? 'bg-[var(--bg-surface-elevated)] text-[var(--text-primary)] font-semibold shadow-xs'
                      : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  <Sun className="w-3 h-3" />
                  <span>浅色</span>
                </button>
                <button
                  type="button"
                  onClick={() => setColorMode('dark')}
                  className={`flex items-center gap-1 px-2 py-1 rounded-md transition-all ${
                    isDark
                      ? 'bg-[var(--bg-surface-elevated)] text-[var(--text-primary)] font-semibold shadow-xs'
                      : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  <Moon className="w-3 h-3" />
                  <span>深色</span>
                </button>
              </div>
            </div>

            {/* Design System Options */}
            <div className="space-y-1.5">
              {DESIGN_SYSTEM_OPTIONS.map(opt => {
                const isSelected = opt.id === designSystem
                const swatch = isDark ? opt.darkSwatch : opt.lightSwatch

                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => {
                      setDesignSystem(opt.id)
                      setIsOpen(false)
                    }}
                    className={`ui-flyout-item w-full text-left p-2.5 flex items-center justify-between gap-2.5 transition-all ${
                      isSelected ? 'ui-flyout-item-active' : ''
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      {/* Mini Miniature UI Preview Thumbnail */}
                      <div
                        className="w-10 h-10 shrink-0 relative overflow-hidden border flex flex-col justify-between p-1.5 shadow-xs"
                        style={{
                          backgroundColor: swatch.bg,
                          borderColor: isDark ? 'rgba(255,255,255,0.14)' : 'rgba(0,0,0,0.1)',
                          borderRadius:
                            opt.id === 'liquid-glass'
                              ? '12px'
                              : opt.id === 'material-3'
                              ? '14px'
                              : '6px',
                        }}
                      >
                        {opt.id === 'liquid-glass' && (
                          <div
                            className="absolute -top-2 -right-2 w-6 h-6 rounded-full blur-[5px] opacity-80"
                            style={{ background: 'linear-gradient(135deg, #38BDF8, #A855F7)' }}
                          />
                        )}
                        <div
                          className="w-full h-3.5 relative z-10 border"
                          style={{
                            backgroundColor: swatch.surface,
                            borderColor: isDark ? 'rgba(255,255,255,0.22)' : 'rgba(255,255,255,0.8)',
                            borderRadius: opt.id === 'fluent-2' ? '3px' : '6px',
                          }}
                        />
                        <div className="flex items-center gap-1 relative z-10">
                          <div
                            className="h-2 flex-1"
                            style={{
                              backgroundColor: swatch.accent,
                              borderRadius: opt.id === 'fluent-2' ? '2px' : '999px',
                            }}
                          />
                          <div
                            className="w-2 h-2 rounded-full opacity-40"
                            style={{ backgroundColor: isDark ? '#fff' : '#000' }}
                          />
                        </div>
                      </div>

                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span className="text-xs font-bold text-[var(--text-primary)] whitespace-nowrap">
                            {opt.name}
                          </span>
                          <span
                            className="px-1.5 py-0.5 text-[9px] font-semibold rounded-full shrink-0"
                            style={{
                              backgroundColor: `${swatch.accent}1f`,
                              color: swatch.accent,
                            }}
                          >
                            {opt.vendor} · {opt.badge}
                          </span>
                        </div>
                        <div className="text-[11px] text-[var(--text-muted)] mt-0.5 leading-snug truncate">
                          {opt.subtitle}
                        </div>
                      </div>
                    </div>

                    {isSelected && (
                      <span
                        className="w-5 h-5 rounded-full flex items-center justify-center shrink-0"
                        style={{
                          backgroundColor: swatch.accent,
                          color: isDark && opt.id !== 'liquid-glass' ? '#081528' : '#FFFFFF',
                        }}
                      >
                        <Check className="w-3 h-3 stroke-[2.75]" />
                      </span>
                    )}
                  </button>
                )
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
