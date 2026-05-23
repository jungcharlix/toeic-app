// Theme Settings screen — in-app theme picker (user-facing feature)
// Shows 3 color schemes + appearance options. Style A as base.

const PT = window.PaletteA;

function AThemeSettings() {
  return (
    <div style={{ minHeight: '100%', background: PT.bg, fontFamily: PT.font, color: PT.ink, position: 'relative' }}>
      <IOSStatusBar/>

      {/* Header */}
      <div style={{ padding: '10px 18px 14px', display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{ width: 38, height: 38, borderRadius: 12, background: PT.surface, border: `1px solid ${PT.line}`,
          display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>←</div>
        <div style={{ flex: 1, textAlign: 'center' }}>
          <div style={{ fontSize: 11, color: PT.ink3, fontWeight: 700 }}>SETTINGS</div>
          <div style={{ fontSize: 14, color: PT.ink, fontWeight: 800 }}>主題與外觀</div>
        </div>
        <div style={{ width: 38 }}/>
      </div>

      {/* Preview card */}
      <div style={{ margin: '0 18px 14px', padding: '20px', borderRadius: 24,
        background: `linear-gradient(135deg, ${PT.brand}, ${PT.brandDeep})`,
        color: '#fff', position: 'relative', overflow: 'hidden' }}>
        <svg width="120" height="120" viewBox="0 0 120 120" style={{ position: 'absolute', right: -20, top: -20, opacity: 0.2 }}>
          <circle cx="60" cy="60" r="50" stroke="#fff" strokeWidth="1" fill="none"/>
          <circle cx="60" cy="60" r="30" stroke="#fff" strokeWidth="1" fill="none"/>
        </svg>
        <div style={{ position: 'relative' }}>
          <div style={{ fontSize: 10, fontWeight: 800, opacity: 0.85, letterSpacing: 2 }}>CURRENT THEME</div>
          <div style={{ fontSize: 24, fontWeight: 800, fontFamily: PT.display, marginTop: 4 }}>Amber Warmth</div>
          <div style={{ fontSize: 12, opacity: 0.85, marginTop: 4 }}>溫潤奶油 + 琥珀棕 · 預設</div>
          {/* mini preview */}
          <div style={{ marginTop: 14, display: 'flex', gap: 6, padding: 10, borderRadius: 14,
            background: 'rgba(255,255,255,0.15)' }}>
            <div style={{ width: 28, height: 28, borderRadius: 8, background: '#fff' }}/>
            <div style={{ flex: 1 }}>
              <div style={{ height: 6, borderRadius: 3, background: 'rgba(255,255,255,0.7)', marginBottom: 4 }}/>
              <div style={{ height: 4, borderRadius: 2, background: 'rgba(255,255,255,0.45)', width: '60%' }}/>
            </div>
            <div style={{ padding: '3px 10px', borderRadius: 999, background: '#fff', color: PT.brandDeep,
              fontSize: 10, fontWeight: 800, alignSelf: 'center' }}>Active</div>
          </div>
        </div>
      </div>

      {/* Theme picker */}
      <div style={{ padding: '0 22px 8px', fontSize: 13, fontWeight: 800, color: PT.ink }}>🎨 配色主題</div>
      <div style={{ margin: '0 18px 14px', borderRadius: 18, background: PT.surface, border: `1px solid ${PT.line}`, overflow: 'hidden' }}>
        {[
          { id: 'amber', name: 'Amber Warmth', desc: '溫潤奶油 + 琥珀棕', c: ['#FAF3E0', '#FFF8E7', '#E89318', '#2A1F0F'], active: true },
          { id: 'dark', name: 'Premium Dark', desc: '深紫黑底 + 霓虹光暈', c: ['#0B0A14', '#1C1A2A', '#A78BFA', '#22D3EE'] },
          { id: 'candy', name: 'Candy Pop', desc: '亮白 + 皇家紫粉', c: ['#F3F0FA', '#FFFFFF', '#5B3DF5', '#FF5A87'] },
          { id: 'mint', name: 'Mint Fresh', desc: '薄荷綠 + 純白', c: ['#F0FDF4', '#FFFFFF', '#10B981', '#064E3B'], premium: true },
          { id: 'sunset', name: 'Sunset Coral', desc: '珊瑚橘 + 深桃紅', c: ['#FFF7ED', '#FFFFFF', '#F97316', '#9A3412'], premium: true },
        ].map((t, i) => (
          <div key={t.id} style={{ display: 'flex', alignItems: 'center', gap: 12,
            padding: '14px 14px', borderTop: i > 0 ? `1px solid ${PT.line}` : 'none',
            background: t.active ? PT.brandSoft : 'transparent' }}>
            {/* Swatch */}
            <div style={{ width: 56, height: 56, borderRadius: 14, position: 'relative', overflow: 'hidden',
              background: t.c[0], border: `2px solid ${t.active ? PT.brandDeep : PT.line}` }}>
              <div style={{ position: 'absolute', top: 4, left: 4, width: 16, height: 16, borderRadius: 5, background: t.c[1], border: '1px solid rgba(0,0,0,0.08)' }}/>
              <div style={{ position: 'absolute', bottom: 4, right: 4, width: 22, height: 22, borderRadius: 7, background: t.c[2] }}/>
              <div style={{ position: 'absolute', bottom: 6, left: 6, width: 14, height: 14, borderRadius: '50%', background: t.c[3] }}/>
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <div style={{ fontSize: 14, fontWeight: 800, color: PT.ink }}>{t.name}</div>
                {t.premium && <div style={{ padding: '1px 6px', borderRadius: 5, background: PT.gold, color: '#000',
                  fontSize: 9, fontWeight: 800 }}>PRO</div>}
              </div>
              <div style={{ fontSize: 11, color: PT.ink2, marginTop: 2 }}>{t.desc}</div>
            </div>
            <div style={{ width: 22, height: 22, borderRadius: '50%',
              background: t.active ? PT.brandDeep : 'transparent',
              border: t.active ? 'none' : `2px solid ${PT.line}`,
              display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              {t.active && Ic.check('#fff', 14)}
            </div>
          </div>
        ))}
      </div>

      {/* Appearance row */}
      <div style={{ padding: '0 22px 8px', fontSize: 13, fontWeight: 800, color: PT.ink }}>🌗 顯示模式</div>
      <div style={{ margin: '0 18px 14px', padding: '12px', borderRadius: 18, background: PT.surface, border: `1px solid ${PT.line}`,
        display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
        {[
          { id: 'light', name: '淺色', em: '☀️', active: true },
          { id: 'dark', name: '深色', em: '🌙' },
          { id: 'auto', name: '系統', em: '⚙️' },
        ].map((m) => (
          <div key={m.id} style={{ padding: '12px 8px', borderRadius: 12, textAlign: 'center',
            background: m.active ? PT.brand : PT.bg,
            border: `1.5px solid ${m.active ? PT.brandDeep : PT.line}`,
            color: m.active ? '#fff' : PT.ink }}>
            <div style={{ fontSize: 22, marginBottom: 2 }}>{m.em}</div>
            <div style={{ fontSize: 12, fontWeight: 800 }}>{m.name}</div>
          </div>
        ))}
      </div>

      {/* Font size */}
      <div style={{ padding: '0 22px 8px', fontSize: 13, fontWeight: 800, color: PT.ink }}>🔤 字體大小</div>
      <div style={{ margin: '0 18px 14px', padding: '14px 16px', borderRadius: 18, background: PT.surface, border: `1px solid ${PT.line}` }}>
        <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 10 }}>
          <span style={{ fontSize: 12, color: PT.ink3, fontWeight: 700 }}>小</span>
          <div style={{ padding: '4px 10px', borderRadius: 8, background: PT.brandSoft, color: PT.brandDeep, fontSize: 11, fontWeight: 800 }}>
            中等 (預設)
          </div>
          <span style={{ fontSize: 16, color: PT.ink3, fontWeight: 700 }}>大</span>
        </div>
        <div style={{ position: 'relative', height: 6, background: 'rgba(60,30,10,0.06)', borderRadius: 3 }}>
          <div style={{ width: '50%', height: '100%', background: PT.brand, borderRadius: 3 }}/>
          <div style={{ position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%, -50%)',
            width: 20, height: 20, borderRadius: '50%', background: '#fff',
            border: `3px solid ${PT.brand}`, boxShadow: '0 2px 6px rgba(0,0,0,0.15)' }}/>
        </div>
      </div>

      {/* Other options */}
      <div style={{ margin: '0 18px 100px', borderRadius: 18, background: PT.surface, border: `1px solid ${PT.line}`, overflow: 'hidden' }}>
        {[
          { ic: '✨', name: '動畫效果', sub: '頁面切換、按鈕回饋', toggle: true },
          { ic: '🔊', name: '音效', sub: '正確/錯誤提示音', toggle: true },
          { ic: '📳', name: '震動回饋', sub: 'Haptic feedback', toggle: false },
          { ic: '🎨', name: '減少動態效果', sub: '無障礙設定', toggle: false },
        ].map((o, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12,
            padding: '14px 16px', borderTop: i > 0 ? `1px solid ${PT.line}` : 'none' }}>
            <div style={{ fontSize: 22 }}>{o.ic}</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 14, fontWeight: 700, color: PT.ink }}>{o.name}</div>
              <div style={{ fontSize: 11, color: PT.ink3 }}>{o.sub}</div>
            </div>
            <div style={{ width: 44, height: 26, borderRadius: 13, padding: 2,
              background: o.toggle ? PT.brand : 'rgba(60,30,10,0.1)',
              display: 'flex', alignItems: 'center', justifyContent: o.toggle ? 'flex-end' : 'flex-start' }}>
              <div style={{ width: 22, height: 22, borderRadius: '50%', background: '#fff',
                boxShadow: '0 1px 3px rgba(0,0,0,0.2)' }}/>
            </div>
          </div>
        ))}
      </div>

      <div style={{ position: 'absolute', bottom: 24, left: 18, right: 18 }}>
        <button style={{ width: '100%', padding: '15px', borderRadius: 18, border: 'none',
          background: `linear-gradient(180deg, ${PT.brand}, ${PT.brandDeep})`, color: '#fff', fontSize: 15, fontWeight: 800,
          boxShadow: '0 8px 20px rgba(230,140,30,0.4), inset 0 -3px 0 rgba(0,0,0,0.15)' }}>
          ✓ 套用變更
        </button>
      </div>
    </div>
  );
}

Object.assign(window, { AThemeSettings });
