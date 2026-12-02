import React from 'react'
import { useTheme } from '../contexts/ThemeContext'

export const AmbientBackdrop: React.FC = () => {
  const { designSystem, isDark } = useTheme()

  // Material Design 3 uses pure Tonal Surface elevation without translucent glass orbs
  if (designSystem === 'material-3') {
    return null
  }

  // Microsoft Fluent 2 uses subtle Windows 11 Mica wallpaper bloom
  if (designSystem === 'fluent-2') {
    return (
      <div
        aria-hidden="true"
        className="fixed inset-0 pointer-events-none overflow-hidden z-0 select-none"
      >
        <div
          className="absolute -top-36 left-1/4 w-[44rem] h-[30rem] rounded-full blur-[140px] transition-opacity duration-700"
          style={{
            background: isDark
              ? 'radial-gradient(circle, rgba(0, 120, 212, 0.16) 0%, transparent 70%)'
              : 'radial-gradient(circle, rgba(0, 103, 192, 0.11) 0%, transparent 70%)',
          }}
        />
        <div
          className="absolute bottom-[-10rem] right-[12%] w-[38rem] h-[28rem] rounded-full blur-[150px] transition-opacity duration-700"
          style={{
            background: isDark
              ? 'radial-gradient(circle, rgba(96, 205, 255, 0.10) 0%, transparent 70%)'
              : 'radial-gradient(circle, rgba(56, 189, 248, 0.10) 0%, transparent 70%)',
          }}
        />
      </div>
    )
  }

  // Apple Liquid Glass: Living multi-chromatic ambient light spheres for optical refraction
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none overflow-hidden z-0 select-none"
    >
      {/* Top-left Sky / Cyan Refractive Sphere */}
      <div
        className="animate-float-slow absolute -top-28 -left-20 w-[36rem] h-[36rem] rounded-full blur-[110px]"
        style={{
          background: isDark
            ? 'radial-gradient(circle, rgba(10, 132, 255, 0.30) 0%, rgba(56, 189, 248, 0.08) 65%, transparent 100%)'
            : 'radial-gradient(circle, rgba(56, 189, 248, 0.42) 0%, rgba(0, 122, 255, 0.14) 65%, transparent 100%)',
        }}
      />

      {/* Top-right Iris / Violet Sphere */}
      <div
        className="animate-float-slow-reverse absolute top-8 -right-24 w-[34rem] h-[34rem] rounded-full blur-[120px]"
        style={{
          background: isDark
            ? 'radial-gradient(circle, rgba(139, 92, 246, 0.26) 0%, rgba(191, 90, 242, 0.08) 65%, transparent 100%)'
            : 'radial-gradient(circle, rgba(167, 139, 250, 0.38) 0%, rgba(236, 72, 153, 0.12) 65%, transparent 100%)',
        }}
      />

      {/* Bottom-center Mint / Aqua Ambient Pool */}
      <div
        className="animate-float-slow absolute -bottom-36 left-1/3 w-[40rem] h-[32rem] rounded-full blur-[130px]"
        style={{
          background: isDark
            ? 'radial-gradient(circle, rgba(20, 184, 166, 0.18) 0%, rgba(59, 130, 246, 0.08) 65%, transparent 100%)'
            : 'radial-gradient(circle, rgba(99, 102, 241, 0.24) 0%, rgba(45, 212, 191, 0.16) 65%, transparent 100%)',
        }}
      />
    </div>
  )
}
