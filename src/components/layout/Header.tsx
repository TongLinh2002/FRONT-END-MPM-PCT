import React from 'react'
import logoImg from '@/img/Clipboard - 2025-09-25 09.30.15 1@3x.png'
import avatarImg from '@/img/Avatar (头像)@3x.png'
import logoutImg from '@/img/Logout (退出)@3x.png'

const gradientBorderStyle: React.CSSProperties = {
  background: 'linear-gradient(180deg, rgba(255,255,255,1) 0%, rgba(94,177,255,1) 50%, rgba(255,255,255,1) 100%)',
  borderRadius: '200px',
  padding: '2px',
  display: 'inline-flex',
  boxShadow:
    '0px 5px 10px 0px rgba(94,212,255,0.15), 0px 18px 18px 0px rgba(94,212,255,0.13), 0px 41px 25px 0px rgba(94,212,255,0.08), 0px 74px 28px 0px rgba(94,212,255,0.02)',
}

const gradientFillStyle: React.CSSProperties = {
  background: 'linear-gradient(276deg, #C7D8FF 0%, #5E9FFF 53.85%, #C7D8FF 100%)',
  borderRadius: '200px',
  display: 'inline-flex',
  alignItems: 'center',
  gap: '8px',
  padding: '10px 22px',
  fontSize: '16px',
  fontWeight: 500,
  color: '#1B3366',
  cursor: 'pointer',
  whiteSpace: 'nowrap' as const,
}

export default function Header() {
  return (
    <header
      className="flex items-center justify-between px-6 z-10 shrink-0"
      style={{
        height: '84px',
        background: '#EDF2FD',
        boxShadow: '0px 7px 22px 0px #D7DEF5',
        borderRadius: '0px',
      }}
    >
      <div className="flex items-center gap-3">
        <img
          src={logoImg}
          alt="COMPAL NEXT"
          className="h-[52px] w-auto shrink-0"
          style={{ imageRendering: 'auto', transform: 'translateZ(0)', backfaceVisibility: 'hidden' }}
        />
        <div>
          {/* Wrapper dùng position relative để chồng 2 layer text */}
          <div style={{ position: 'relative', width: '180px', height: '46px' }}>
            {/* Layer 1: text-shadow (white outline + blue glow) */}
            <div
              aria-hidden="true"
              style={{
                position: 'absolute', inset: 0,
                fontFamily: '"Open Sans", sans-serif',
                fontWeight: 'bold',
                fontSize: '38px',
                lineHeight: '46px',
                color: 'transparent',
                textShadow: '0px 4px 4px rgba(14,87,208,0.4), 0px 1px 0px #FFFFFF, 1px 0px 0px #FFFFFF, 1px 1px 0px #FFFFFF, -1px 1px 0px #FFFFFF, 1px -1px 0px #FFFFFF, -1px -1px 0px #FFFFFF',
                userSelect: 'none',
              }}
            >
              MPM-PCT
            </div>
            {/* Layer 2: gradient text on top */}
            <div
              style={{
                position: 'absolute', inset: 0,
                fontFamily: '"Open Sans", sans-serif',
                fontWeight: 'bold',
                fontSize: '38px',
                lineHeight: '46px',
                background: 'linear-gradient(249.67deg, #ADE0F4 0%, #3D7AEF 54%, #3D7AEF 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              MPM-PCT
            </div>
          </div>
          <div className="text-slate-400 text-[15px]">MPM program control tower</div>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <div style={gradientBorderStyle}>
          <div style={gradientFillStyle}>
            <img src={avatarImg} alt="管理員" className="w-5 h-5" />
            管理員
          </div>
        </div>
        <div style={gradientBorderStyle}>
          <div style={gradientFillStyle}>
            <img src={logoutImg} alt="登出" className="w-5 h-5" />
            登出
          </div>
        </div>
      </div>
    </header>
  )
}
