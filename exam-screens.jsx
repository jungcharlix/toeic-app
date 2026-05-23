// Mock Exam — additional TOEIC-style question screens (Style A · Amber)
// Real TOEIC question types: Intro, Part 1 (Photo), Part 2 (Q-Response),
// Part 5 (Incomplete Sentence), Part 6 (Text Completion), Part 7 (Double
// passages), and an Answer Explanation review screen.

const PE = window.PaletteA;

const examStyles = {
  page: { minHeight: '100%', background: PE.bg, fontFamily: PE.font, color: PE.ink },
};

// ─────────────────────────────────────────────────────────────
// Common header for exam screens
// ─────────────────────────────────────────────────────────────
function ExamHeader({ part, qNum, qTotal, time, danger }) {
  return (
    <div style={{ padding: '10px 18px 14px', display: 'flex', alignItems: 'center', gap: 12 }}>
      <div style={{ width: 38, height: 38, borderRadius: 12, background: PE.surface, border: `1px solid ${PE.line}`,
        display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, color: PE.ink }}>×</div>
      <div style={{ flex: 1, textAlign: 'center' }}>
        <div style={{ fontSize: 11, color: PE.ink3, fontWeight: 700, letterSpacing: 0.5 }}>{part}</div>
        <div style={{ fontSize: 14, color: PE.ink, fontWeight: 800 }}>Q {qNum} / {qTotal}</div>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 4, padding: '6px 10px', borderRadius: 999,
        background: danger ? '#FFE3D6' : PE.brandSoft, color: danger ? '#C4441C' : PE.brandDeep,
        fontSize: 12, fontWeight: 800, fontVariantNumeric: 'tabular-nums' }}>⏱ {time}</div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Mock Exam Intro — pre-exam start screen
// ─────────────────────────────────────────────────────────────
function AMockIntro() {
  return (
    <div style={examStyles.page}>
      <IOSStatusBar/>
      <div style={{ padding: '10px 18px 14px', display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{ width: 38, height: 38, borderRadius: 12, background: PE.surface, border: `1px solid ${PE.line}`,
          display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, color: PE.ink }}>←</div>
        <div style={{ flex: 1, fontSize: 16, fontWeight: 800, color: PE.ink, textAlign: 'center' }}>模擬考</div>
        <div style={{ width: 38 }}/>
      </div>

      {/* Hero card */}
      <div style={{ margin: '8px 18px 16px', padding: '24px 22px 22px', borderRadius: 28,
        background: `linear-gradient(135deg, #2A1F0F 0%, #4A3520 100%)`, color: '#FFF8E7',
        position: 'relative', overflow: 'hidden' }}>
        <svg width="180" height="180" viewBox="0 0 180 180" style={{ position: 'absolute', right: -40, top: -40, opacity: 0.18 }}>
          <circle cx="90" cy="90" r="80" stroke={PE.brand} strokeWidth="1" fill="none"/>
          <circle cx="90" cy="90" r="50" stroke={PE.brand} strokeWidth="1" fill="none"/>
          <circle cx="90" cy="90" r="20" stroke={PE.brand} strokeWidth="1" fill="none"/>
        </svg>
        <div style={{ position: 'relative' }}>
          <div style={{ fontSize: 11, color: PE.brand, fontWeight: 800, letterSpacing: 2, textTransform: 'uppercase' }}>FULL MOCK · TEST 14</div>
          <div style={{ fontSize: 26, fontWeight: 800, fontFamily: PE.display, marginTop: 8, color: '#FFF8E7' }}>新制多益完整模擬</div>
          <div style={{ fontSize: 13, color: 'rgba(255,248,231,0.7)', marginTop: 6 }}>商業情境 · ETS 真題格式 · 共 200 題</div>

          {/* Stats */}
          <div style={{ display: 'flex', gap: 12, marginTop: 18 }}>
            <div style={{ flex: 1, padding: '10px 12px', borderRadius: 14, background: 'rgba(255,248,231,0.08)' }}>
              <div style={{ fontSize: 10, color: PE.brandSoft, fontWeight: 700, letterSpacing: 1 }}>TIME</div>
              <div style={{ fontSize: 18, fontWeight: 800, fontFamily: PE.display, marginTop: 2 }}>2h 00m</div>
            </div>
            <div style={{ flex: 1, padding: '10px 12px', borderRadius: 14, background: 'rgba(255,248,231,0.08)' }}>
              <div style={{ fontSize: 10, color: PE.brandSoft, fontWeight: 700, letterSpacing: 1 }}>QUESTIONS</div>
              <div style={{ fontSize: 18, fontWeight: 800, fontFamily: PE.display, marginTop: 2 }}>200</div>
            </div>
            <div style={{ flex: 1, padding: '10px 12px', borderRadius: 14, background: 'rgba(255,248,231,0.08)' }}>
              <div style={{ fontSize: 10, color: PE.brandSoft, fontWeight: 700, letterSpacing: 1 }}>REWARD</div>
              <div style={{ fontSize: 18, fontWeight: 800, fontFamily: PE.display, marginTop: 2, color: PE.brand }}>+650 XP</div>
            </div>
          </div>
        </div>
      </div>

      {/* Parts breakdown */}
      <div style={{ padding: '0 22px 8px', fontSize: 14, fontWeight: 800, color: PE.ink }}>測驗構成</div>
      <div style={{ padding: '0 18px', display: 'grid', gap: 8 }}>
        {[
          { part: 'Part 1', name: 'Photographs', q: 6, time: '4 min', section: 'L' },
          { part: 'Part 2', name: 'Question-Response', q: 25, time: '14 min', section: 'L' },
          { part: 'Part 3', name: 'Conversations', q: 39, time: '20 min', section: 'L' },
          { part: 'Part 4', name: 'Short Talks', q: 30, time: '17 min', section: 'L' },
          { part: 'Part 5', name: 'Incomplete Sentences', q: 30, time: '12 min', section: 'R' },
          { part: 'Part 6', name: 'Text Completion', q: 16, time: '10 min', section: 'R' },
          { part: 'Part 7', name: 'Reading Comprehension', q: 54, time: '53 min', section: 'R' },
        ].map((p, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '11px 14px',
            background: PE.surface, borderRadius: 14, border: `1px solid ${PE.line}` }}>
            <div style={{ width: 30, height: 30, borderRadius: 9,
              background: p.section === 'L' ? '#E8F0FF' : '#FCE4B6',
              color: p.section === 'L' ? '#1F4F9E' : '#8B4513',
              display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 13 }}>
              {p.section}
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 800, color: PE.ink }}>{p.part} · {p.name}</div>
              <div style={{ fontSize: 11, color: PE.ink2, marginTop: 1 }}>{p.q} 題 · {p.time}</div>
            </div>
            <div style={{ fontSize: 16, color: PE.ink3, fontWeight: 800 }}>›</div>
          </div>
        ))}
      </div>

      {/* AI tips */}
      <div style={{ margin: '14px 18px 100px', padding: '12px 14px', borderRadius: 16, background: PE.brandSoft,
        display: 'flex', alignItems: 'center', gap: 10 }}>
        {Ic.spark(PE.brandDeep, 18)}
        <div style={{ flex: 1, fontSize: 12, fontWeight: 600, color: PE.brandDeep, lineHeight: 1.4 }}>
          <b>AI 提示:</b> 戴上耳機,聽力部分音檔僅播放一次
        </div>
      </div>

      <div style={{ position: 'absolute', bottom: 24, left: 18, right: 18 }}>
        <button style={{ width: '100%', padding: '16px', borderRadius: 18, border: 'none',
          background: `linear-gradient(180deg, ${PE.brand}, ${PE.brandDeep})`, color: '#fff', fontSize: 16, fontWeight: 800,
          boxShadow: '0 8px 20px rgba(230,140,30,0.4), inset 0 -3px 0 rgba(0,0,0,0.15)' }}>
          開始模擬考 →
        </button>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Part 1 · Photographs
// ─────────────────────────────────────────────────────────────
function APart1() {
  return (
    <div style={examStyles.page}>
      <IOSStatusBar/>
      <ExamHeader part="Part 1 · Photographs" qNum={3} qTotal={6} time="118:42"/>

      {/* Photo placeholder — illustrative office scene */}
      <div style={{ margin: '4px 18px 14px', borderRadius: 22, overflow: 'hidden', position: 'relative',
        background: 'linear-gradient(160deg, #d4c8a8 0%, #9b8767 100%)', height: 230 }}>
        {/* simple SVG scene illustration */}
        <svg viewBox="0 0 366 230" width="100%" height="100%" style={{ display: 'block' }}>
          {/* window */}
          <rect x="20" y="20" width="120" height="80" fill="#FCE4B6" opacity="0.7"/>
          <line x1="80" y1="20" x2="80" y2="100" stroke="#9b8767" strokeWidth="2"/>
          <line x1="20" y1="60" x2="140" y2="60" stroke="#9b8767" strokeWidth="2"/>
          {/* desk */}
          <rect x="40" y="140" width="290" height="14" fill="#5D4426"/>
          <rect x="40" y="154" width="290" height="50" fill="#3D2C19"/>
          {/* laptop */}
          <rect x="80" y="115" width="56" height="38" fill="#2A1F0F"/>
          <rect x="76" y="151" width="64" height="4" fill="#444"/>
          {/* documents */}
          <rect x="155" y="128" width="48" height="22" fill="#FFF8E7" transform="rotate(-4 179 139)"/>
          <rect x="160" y="125" width="48" height="22" fill="#FCE4B6" transform="rotate(3 184 136)"/>
          {/* coffee cup */}
          <rect x="220" y="118" width="20" height="26" rx="2" fill="#FFF8E7"/>
          <rect x="222" y="122" width="16" height="3" fill="#5D4426"/>
          {/* two figures (silhouettes) */}
          <ellipse cx="180" cy="78" rx="22" ry="24" fill="#3D2C19"/>
          <rect x="160" y="95" width="40" height="50" rx="8" fill="#5D4426"/>
          <ellipse cx="240" cy="82" rx="22" ry="24" fill="#3D2C19"/>
          <rect x="220" y="98" width="40" height="50" rx="8" fill="#7A5A3C"/>
          {/* plant */}
          <rect x="290" y="118" width="20" height="20" fill="#6B5A3E"/>
          <path d="M285 118 Q300 90 320 118 Q310 100 295 105 Q302 95 300 118 Z" fill="#4A7C59"/>
        </svg>
        {/* play overlay */}
        <div style={{ position: 'absolute', bottom: 12, right: 12, padding: '6px 12px', borderRadius: 999,
          background: 'rgba(0,0,0,0.55)', backdropFilter: 'blur(8px)', display: 'flex', alignItems: 'center', gap: 6,
          color: '#FFF8E7', fontSize: 12, fontWeight: 700 }}>
          {Ic.play('#fff', 12)} 重播音檔 (剩 1 次)
        </div>
        {/* spec label */}
        <div style={{ position: 'absolute', top: 12, left: 12, padding: '4px 10px', borderRadius: 999,
          background: 'rgba(255,248,231,0.92)', color: PE.brandDeep, fontSize: 11, fontWeight: 800 }}>📷 Photo 3</div>
      </div>

      {/* Instruction */}
      <div style={{ padding: '0 22px 12px' }}>
        <div style={{ fontSize: 12, color: PE.ink2, fontWeight: 700, marginBottom: 2 }}>聽完音檔,選出最符合圖片的敘述</div>
        <div style={{ fontSize: 11, color: PE.ink3, fontStyle: 'italic' }}>(選項僅以音檔播放,試題本上不會印出文字)</div>
      </div>

      {/* Audio statement choices */}
      <div style={{ padding: '0 18px', display: 'grid', gap: 8 }}>
        {[
          { k: 'A', sub: 'The man is reading a newspaper.', muted: true },
          { k: 'B', sub: 'Some people are working at a desk.', selected: true },
          { k: 'C', sub: 'The window is being cleaned.', muted: true },
          { k: 'D', sub: 'Coffee is being served.', muted: true },
        ].map((c, i) => (
          <div key={i} style={{ padding: '14px 14px', borderRadius: 14,
            background: c.selected ? PE.brand : PE.surface,
            border: `1.5px solid ${c.selected ? PE.brandDeep : PE.line}`,
            display: 'flex', alignItems: 'center', gap: 12, color: c.selected ? '#fff' : PE.ink }}>
            <div style={{ width: 32, height: 32, borderRadius: 10,
              background: c.selected ? 'rgba(255,255,255,0.25)' : PE.brandSoft,
              color: c.selected ? '#fff' : PE.brandDeep,
              display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 14 }}>{c.k}</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 11, fontWeight: 700,
                color: c.selected ? 'rgba(255,255,255,0.75)' : PE.ink3, letterSpacing: 0.5 }}>
                CHOICE {c.k}
              </div>
              <div style={{ fontSize: 13, fontWeight: 600, marginTop: 1,
                fontStyle: c.muted ? 'italic' : 'normal',
                opacity: c.muted && !c.selected ? 0.55 : 1 }}>
                "{c.sub}"
              </div>
            </div>
            <div style={{ width: 28, height: 28, borderRadius: 8,
              background: c.selected ? 'rgba(255,255,255,0.2)' : 'rgba(60,30,10,0.05)',
              display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              {Ic.play(c.selected ? '#fff' : PE.ink3, 12)}
            </div>
          </div>
        ))}
      </div>

      <div style={{ position: 'absolute', bottom: 24, left: 18, right: 18, display: 'flex', gap: 10 }}>
        <button style={{ width: 56, height: 56, borderRadius: 18, border: `1.5px solid ${PE.line}`,
          background: PE.surface, fontSize: 13, color: PE.ink2, fontWeight: 700 }}>🚩</button>
        <button style={{ flex: 1, padding: '16px', borderRadius: 18, border: 'none',
          background: `linear-gradient(180deg, ${PE.brand}, ${PE.brandDeep})`, color: '#fff', fontSize: 16, fontWeight: 800,
          boxShadow: '0 8px 20px rgba(230,140,30,0.4), inset 0 -3px 0 rgba(0,0,0,0.15)' }}>
          下一題 →
        </button>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Part 2 · Question-Response (audio only, no visual)
// ─────────────────────────────────────────────────────────────
function APart2() {
  return (
    <div style={examStyles.page}>
      <IOSStatusBar/>
      <ExamHeader part="Part 2 · Question-Response" qNum={11} qTotal={25} time="114:08"/>

      {/* Audio player large */}
      <div style={{ margin: '8px 18px 18px', padding: '32px 22px 26px', borderRadius: 28, textAlign: 'center',
        background: `linear-gradient(135deg, ${PE.brandDeep} 0%, #4A2810 100%)`, color: '#FFF8E7', position: 'relative', overflow: 'hidden' }}>
        {/* pulsing rings */}
        <svg width="280" height="280" viewBox="0 0 280 280" style={{ position: 'absolute', inset: '-40px 0 0 50%', transform: 'translateX(-50%)', opacity: 0.18 }}>
          <circle cx="140" cy="140" r="120" stroke={PE.brand} strokeWidth="1" fill="none"/>
          <circle cx="140" cy="140" r="90" stroke={PE.brand} strokeWidth="1" fill="none"/>
          <circle cx="140" cy="140" r="60" stroke={PE.brand} strokeWidth="1" fill="none"/>
        </svg>

        <div style={{ position: 'relative' }}>
          <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: 2, color: PE.brand, textTransform: 'uppercase' }}>聽題目選回應</div>
          <div style={{ width: 88, height: 88, borderRadius: '50%', margin: '18px auto 14px',
            background: 'rgba(255,255,255,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center',
            border: `2px solid ${PE.brand}`, position: 'relative' }}>
            <div style={{ position: 'absolute', inset: -4, borderRadius: '50%',
              boxShadow: `0 0 30px ${PE.brand}88` }}/>
            {Ic.headphones(PE.brand, 36)}
          </div>
          <div style={{ fontSize: 15, fontWeight: 800, color: '#FFF8E7' }}>Question 11 · 播放中</div>
          <div style={{ fontSize: 12, color: 'rgba(255,248,231,0.7)', marginTop: 4 }}>📢 第二次播放 · 0:07 / 0:14</div>
          {/* progress */}
          <div style={{ margin: '14px auto 0', maxWidth: 240, height: 4, borderRadius: 2,
            background: 'rgba(255,248,231,0.18)', overflow: 'hidden' }}>
            <div style={{ width: '50%', height: '100%', background: PE.brand }}/>
          </div>
        </div>
      </div>

      {/* Hidden script (collapsible look) */}
      <div style={{ margin: '0 18px 12px', padding: '12px 14px', borderRadius: 14,
        background: PE.surface, border: `1px dashed ${PE.line}`,
        display: 'flex', alignItems: 'center', gap: 10 }}>
        {Ic.lock(PE.ink3, 14)}
        <div style={{ flex: 1, fontSize: 12, color: PE.ink2 }}>
          題目與選項文字將於作答後顯示
        </div>
      </div>

      <div style={{ padding: '0 22px 10px', fontSize: 13, fontWeight: 700, color: PE.ink }}>
        選擇最適合的回應
      </div>

      {/* Three choices for Part 2 (only A, B, C) */}
      <div style={{ padding: '0 18px', display: 'grid', gap: 10 }}>
        {[
          { k: 'A', selected: true },
          { k: 'B' },
          { k: 'C' },
        ].map((c) => (
          <div key={c.k} style={{ padding: '18px 16px', borderRadius: 16,
            background: c.selected ? PE.brand : PE.surface,
            border: `1.5px solid ${c.selected ? PE.brandDeep : PE.line}`,
            display: 'flex', alignItems: 'center', gap: 14 }}>
            <div style={{ width: 44, height: 44, borderRadius: 14,
              background: c.selected ? 'rgba(255,255,255,0.22)' : PE.brandSoft,
              color: c.selected ? '#fff' : PE.brandDeep,
              display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 18 }}>
              {c.k}
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 800, color: c.selected ? '#fff' : PE.ink }}>選項 {c.k}</div>
              <div style={{ fontSize: 11, color: c.selected ? 'rgba(255,255,255,0.75)' : PE.ink3, marginTop: 2 }}>
                {c.selected ? '已選擇' : '點擊選擇'}
              </div>
            </div>
            <div style={{ display: 'flex', gap: 2, alignItems: 'center', height: 24 }}>
              {[8, 14, 18, 12, 10].map((h, i) => (
                <div key={i} style={{ width: 3, height: h, borderRadius: 1.5,
                  background: c.selected ? 'rgba(255,255,255,0.65)' : PE.brand }}/>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div style={{ position: 'absolute', bottom: 24, left: 18, right: 18, display: 'flex', gap: 10 }}>
        <button style={{ width: 56, height: 56, borderRadius: 18, border: `1.5px solid ${PE.line}`,
          background: PE.surface, fontSize: 13, color: PE.ink2, fontWeight: 700 }}>🚩</button>
        <button style={{ flex: 1, padding: '16px', borderRadius: 18, border: 'none',
          background: `linear-gradient(180deg, ${PE.brand}, ${PE.brandDeep})`, color: '#fff', fontSize: 16, fontWeight: 800,
          boxShadow: '0 8px 20px rgba(230,140,30,0.4), inset 0 -3px 0 rgba(0,0,0,0.15)' }}>
          下一題 →
        </button>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Part 5 · Incomplete Sentences (fill in blank)
// ─────────────────────────────────────────────────────────────
function APart5() {
  return (
    <div style={examStyles.page}>
      <IOSStatusBar/>
      <ExamHeader part="Part 5 · Incomplete Sentences" qNum={108} qTotal={200} time="68:21"/>

      {/* Section progress strip */}
      <div style={{ padding: '0 18px 14px' }}>
        <div style={{ display: 'flex', gap: 3 }}>
          {Array.from({ length: 30 }).map((_, i) => (
            <div key={i} style={{ flex: 1, height: 4, borderRadius: 1,
              background: i < 8 ? PE.brand : i === 8 ? PE.brandDeep : PE.brandSoft }}/>
          ))}
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 4, fontSize: 10, color: PE.ink3, fontWeight: 700 }}>
          <span>Part 5: 第 9 / 30 題</span>
          <span>剩 22 題</span>
        </div>
      </div>

      {/* Question card */}
      <div style={{ margin: '0 18px 16px', padding: '22px 22px', borderRadius: 24,
        background: PE.surface, border: `1px solid ${PE.line}`,
        boxShadow: '0 8px 24px rgba(60,30,10,0.05)' }}>
        <div style={{ fontSize: 11, color: PE.brandDeep, fontWeight: 800, letterSpacing: 1, background: PE.brandSoft,
          padding: '4px 10px', borderRadius: 999, display: 'inline-block', marginBottom: 12 }}>
          📝 文法 · 介系詞
        </div>
        <div style={{ fontSize: 18, lineHeight: 1.6, color: PE.ink, fontWeight: 500 }}>
          All maintenance staff should{' '}
          <span style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
            minWidth: 84, padding: '4px 12px', borderRadius: 10,
            background: PE.brand, color: '#fff', fontWeight: 800, margin: '0 4px', fontSize: 16,
            boxShadow: 'inset 0 -2px 0 rgba(0,0,0,0.15)' }}>submit</span>
          {' '}their weekly time sheets <span style={{ color: PE.brandDeep, fontWeight: 700 }}>____</span>{' '}
          Friday at 5 p.m. without exception.
        </div>
      </div>

      {/* Choices */}
      <div style={{ padding: '4px 22px 10px', fontSize: 12, fontWeight: 700, color: PE.ink2, textTransform: 'uppercase', letterSpacing: 1 }}>
        選出最適合的字
      </div>
      <div style={{ padding: '0 18px', display: 'grid', gap: 8 }}>
        {[
          { k: 'A', en: 'at', muted: true },
          { k: 'B', en: 'on', selected: true },
          { k: 'C', en: 'in', muted: true },
          { k: 'D', en: 'until', muted: true },
        ].map((c) => (
          <div key={c.k} style={{ padding: '14px 16px', borderRadius: 14,
            background: c.selected ? PE.brand : PE.surface,
            border: `1.5px solid ${c.selected ? PE.brandDeep : PE.line}`,
            display: 'flex', alignItems: 'center', gap: 14, color: c.selected ? '#fff' : PE.ink }}>
            <div style={{ width: 30, height: 30, borderRadius: 10,
              background: c.selected ? 'rgba(255,255,255,0.22)' : PE.brandSoft,
              color: c.selected ? '#fff' : PE.brandDeep,
              display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 13 }}>{c.k}</div>
            <div style={{ flex: 1, fontSize: 18, fontWeight: 700, fontFamily: PE.display, letterSpacing: -0.3 }}>{c.en}</div>
          </div>
        ))}
      </div>

      {/* AI hint */}
      <div style={{ position: 'absolute', bottom: 96, left: 18, right: 18,
        padding: '10px 12px', borderRadius: 14, background: `linear-gradient(135deg, ${PE.accent}1a, ${PE.accent}10)`,
        border: `1px dashed ${PE.accent}66`, display: 'flex', alignItems: 'center', gap: 10 }}>
        {Ic.spark(PE.accent, 14)}
        <div style={{ fontSize: 11, color: PE.accent, fontWeight: 700, flex: 1 }}>解題提示需消耗 5 💎</div>
        <div style={{ fontSize: 11, color: PE.accent, fontWeight: 800 }}>顯示提示</div>
      </div>

      <div style={{ position: 'absolute', bottom: 24, left: 18, right: 18, display: 'flex', gap: 10 }}>
        <button style={{ width: 56, height: 56, borderRadius: 18, border: `1.5px solid ${PE.line}`, background: PE.surface, fontSize: 13, color: PE.ink2, fontWeight: 700 }}>🚩</button>
        <button style={{ flex: 1, padding: '16px', borderRadius: 18, border: 'none',
          background: `linear-gradient(180deg, ${PE.brand}, ${PE.brandDeep})`, color: '#fff', fontSize: 16, fontWeight: 800,
          boxShadow: '0 8px 20px rgba(230,140,30,0.4), inset 0 -3px 0 rgba(0,0,0,0.15)' }}>下一題 →</button>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Part 6 · Text Completion (cloze)
// ─────────────────────────────────────────────────────────────
function APart6() {
  return (
    <div style={examStyles.page}>
      <IOSStatusBar/>
      <ExamHeader part="Part 6 · Text Completion" qNum={142} qTotal={200} time="48:15"/>

      {/* Tabs */}
      <div style={{ padding: '0 18px 10px', display: 'flex', gap: 6 }}>
        {['📧 Passage', '❓ Question 142'].map((t, i) => (
          <div key={i} style={{ padding: '8px 14px', borderRadius: 12, fontSize: 12, fontWeight: 700,
            background: i === 0 ? PE.ink : PE.surface, color: i === 0 ? '#FFF8E7' : PE.ink2,
            border: `1px solid ${i === 0 ? PE.ink : PE.line}` }}>{t}</div>
        ))}
        <div style={{ flex: 1 }}/>
        <div style={{ padding: '8px 12px', borderRadius: 12, background: PE.surface, border: `1px solid ${PE.line}`, fontSize: 12, color: PE.ink2, fontWeight: 700 }}>Aa</div>
      </div>

      {/* Email/letter passage with inline blanks */}
      <div style={{ margin: '0 18px 14px', padding: '18px', borderRadius: 18, background: PE.surface,
        border: `1px solid ${PE.line}`, maxHeight: 270, overflow: 'auto' }}>
        <div style={{ fontSize: 11, fontWeight: 700, color: PE.brandDeep, background: PE.brandSoft,
          padding: '4px 10px', borderRadius: 999, display: 'inline-block', marginBottom: 10 }}>
          📧 EMAIL · To All Staff
        </div>
        <div style={{ fontSize: 13, lineHeight: 1.75, color: PE.ink }}>
          <div style={{ fontWeight: 700, marginBottom: 8 }}>Re: New Expense Reporting System</div>

          Dear Colleagues,<br/><br/>

          As we begin the new fiscal year, we are pleased to{' '}
          <span style={{ display: 'inline-flex', padding: '1px 8px', borderRadius: 6,
            background: '#E6F5EA', color: '#1F7A3A', fontWeight: 800, fontSize: 12 }}>(141) announce</span>
          {' '}the launch of our redesigned expense reporting platform.{' '}
          The new system streamlines submissions and provides{' '}
          <span style={{ display: 'inline-flex', padding: '1px 8px', borderRadius: 6,
            background: PE.brand, color: '#fff', fontWeight: 800, fontSize: 12,
            boxShadow: 'inset 0 -2px 0 rgba(0,0,0,0.15)' }}>(142) ____</span>
          {' '}approval workflows for managers.<br/><br/>

          All employees are required to complete a 30-minute training session
          <span style={{ display: 'inline-block', padding: '1px 8px', borderRadius: 6,
            border: `1.5px dashed ${PE.line}`, color: PE.ink3, fontWeight: 700, fontSize: 12, margin: '0 2px' }}>(143)</span>
          {' '}the end of this month. A scheduling link is attached.<br/><br/>

          If you have questions, please contact the HR department
          <span style={{ display: 'inline-block', padding: '1px 8px', borderRadius: 6,
            border: `1.5px dashed ${PE.line}`, color: PE.ink3, fontWeight: 700, fontSize: 12, margin: '0 2px' }}>(144)</span>.<br/><br/>

          Best regards,<br/>
          <i style={{ color: PE.ink2 }}>Sarah Mitchell, HR Director</i>
        </div>
      </div>

      {/* Question */}
      <div style={{ padding: '0 22px 8px' }}>
        <div style={{ fontSize: 12, color: PE.brandDeep, fontWeight: 800 }}>Question 142</div>
        <div style={{ fontSize: 14, fontWeight: 700, color: PE.ink, marginTop: 2 }}>選擇最適合空格的字</div>
      </div>
      <div style={{ padding: '0 18px', display: 'grid', gap: 7 }}>
        {[
          { k: 'A', en: 'fast' },
          { k: 'B', en: 'faster', selected: true },
          { k: 'C', en: 'fasten' },
          { k: 'D', en: 'fastest' },
        ].map((c) => (
          <div key={c.k} style={{ padding: '11px 14px', borderRadius: 12,
            background: c.selected ? PE.brand : PE.surface,
            border: `1.5px solid ${c.selected ? PE.brandDeep : PE.line}`,
            display: 'flex', alignItems: 'center', gap: 10, color: c.selected ? '#fff' : PE.ink }}>
            <div style={{ width: 24, height: 24, borderRadius: 8, fontSize: 11, fontWeight: 800,
              background: c.selected ? 'rgba(255,255,255,0.22)' : PE.brandSoft,
              color: c.selected ? '#fff' : PE.brandDeep,
              display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{c.k}</div>
            <div style={{ flex: 1, fontSize: 14, fontWeight: 700, fontFamily: PE.display }}>{c.en}</div>
          </div>
        ))}
      </div>

      <div style={{ position: 'absolute', bottom: 24, left: 18, right: 18, display: 'flex', gap: 10 }}>
        <button style={{ width: 56, height: 52, borderRadius: 16, border: `1.5px solid ${PE.line}`, background: PE.surface, fontSize: 13, color: PE.ink2, fontWeight: 700 }}>← 上題</button>
        <button style={{ flex: 1, padding: '14px', borderRadius: 16, border: 'none',
          background: `linear-gradient(180deg, ${PE.brand}, ${PE.brandDeep})`, color: '#fff', fontSize: 15, fontWeight: 800,
          boxShadow: '0 8px 20px rgba(230,140,30,0.4), inset 0 -3px 0 rgba(0,0,0,0.15)' }}>下一題 →</button>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Part 7 · Double Passages
// ─────────────────────────────────────────────────────────────
function APart7Double() {
  return (
    <div style={examStyles.page}>
      <IOSStatusBar/>
      <ExamHeader part="Part 7 · Double Passages" qNum={181} qTotal={200} time="22:48" danger/>

      {/* Tabs for the two passages */}
      <div style={{ padding: '0 18px 10px', display: 'flex', gap: 6 }}>
        {['📰 Article', '📧 Reply email', '❓ Question'].map((t, i) => (
          <div key={i} style={{ padding: '7px 12px', borderRadius: 10, fontSize: 11, fontWeight: 700,
            background: i === 1 ? PE.ink : PE.surface, color: i === 1 ? '#FFF8E7' : PE.ink2,
            border: `1px solid ${i === 1 ? PE.ink : PE.line}` }}>{t}</div>
        ))}
        <div style={{ flex: 1 }}/>
        <div style={{ padding: '7px 10px', borderRadius: 10, background: PE.surface, border: `1px solid ${PE.line}`, fontSize: 11, color: PE.ink2, fontWeight: 700 }}>Aa</div>
      </div>

      {/* Passage 2 — reply email */}
      <div style={{ margin: '0 18px 12px', padding: '14px 16px', borderRadius: 16, background: PE.surface,
        border: `1px solid ${PE.line}`, maxHeight: 235, overflow: 'auto', position: 'relative' }}>
        <div style={{ display: 'flex', gap: 6, marginBottom: 8 }}>
          <span style={{ fontSize: 10, fontWeight: 800, color: PE.brandDeep, background: PE.brandSoft,
            padding: '3px 8px', borderRadius: 999 }}>📧 Passage 2 of 2</span>
          <span style={{ fontSize: 10, fontWeight: 600, color: PE.ink2, background: 'rgba(60,30,10,0.05)',
            padding: '3px 8px', borderRadius: 999 }}>REPLY · 142 words</span>
        </div>
        <div style={{ fontSize: 11, color: PE.ink3, fontFamily: 'ui-monospace, monospace', marginBottom: 6 }}>
          From: m.tanaka@globex.com<br/>
          To: d.parker@globex.com<br/>
          Subject: Re: Tokyo office relocation
        </div>
        <div style={{ fontSize: 12.5, lineHeight: 1.65, color: PE.ink }}>
          Hi David,<br/><br/>

          Thank you for forwarding the updated relocation timeline. I have a few concerns
          regarding the proposed move to the Shibuya building scheduled for{' '}
          <mark style={{ background: '#FFF2A8', padding: '0 3px', borderRadius: 3 }}>March 15</mark>.<br/><br/>

          First, our quarterly meeting with the Osaka clients is on March 18 — relocating
          three days prior leaves insufficient time to set up the conference room
          equipment. Could we either{' '}
          <mark style={{ background: '#FFF2A8', padding: '0 3px', borderRadius: 3 }}>postpone the move by one week</mark>
          {' '}or have the AV team prioritize installation?<br/><br/>

          Second, regarding parking — only 8 spaces are allocated for the new floor, but
          we have 14 employees who drive. Please advise.<br/><br/>

          Best,<br/>
          <i style={{ color: PE.ink2 }}>Maya Tanaka, Operations Lead</i>
        </div>
      </div>

      {/* Question */}
      <div style={{ padding: '0 22px 8px' }}>
        <div style={{ fontSize: 11, color: PE.brandDeep, fontWeight: 800 }}>Q 181 · 跨文章推論題</div>
        <div style={{ fontSize: 14, fontWeight: 700, color: PE.ink, marginTop: 2 }}>What is Maya most likely requesting?</div>
      </div>
      <div style={{ padding: '0 18px', display: 'grid', gap: 6 }}>
        {[
          { k: 'A', en: 'A larger conference room' },
          { k: 'B', en: 'Permission to skip the relocation' },
          { k: 'C', en: 'A schedule change for the move', selected: true },
          { k: 'D', en: 'Additional staff for the Osaka meeting' },
        ].map((c) => (
          <div key={c.k} style={{ padding: '10px 12px', borderRadius: 12,
            background: c.selected ? PE.brand : PE.surface,
            border: `1.5px solid ${c.selected ? PE.brandDeep : PE.line}`,
            display: 'flex', alignItems: 'center', gap: 10, color: c.selected ? '#fff' : PE.ink }}>
            <div style={{ width: 22, height: 22, borderRadius: 7, fontSize: 11, fontWeight: 800,
              background: c.selected ? 'rgba(255,255,255,0.22)' : PE.brandSoft,
              color: c.selected ? '#fff' : PE.brandDeep,
              display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{c.k}</div>
            <div style={{ fontSize: 12.5, flex: 1, fontWeight: 600 }}>{c.en}</div>
          </div>
        ))}
      </div>

      <div style={{ position: 'absolute', bottom: 24, left: 18, right: 18, display: 'flex', gap: 10 }}>
        <button style={{ width: 56, height: 52, borderRadius: 16, border: `1.5px solid ${PE.line}`, background: PE.surface, fontSize: 12, color: PE.ink2, fontWeight: 700 }}>← 上題</button>
        <button style={{ flex: 1, padding: '14px', borderRadius: 16, border: 'none',
          background: `linear-gradient(180deg, ${PE.brand}, ${PE.brandDeep})`, color: '#fff', fontSize: 15, fontWeight: 800,
          boxShadow: '0 8px 20px rgba(230,140,30,0.4), inset 0 -3px 0 rgba(0,0,0,0.15)' }}>下一題 →</button>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Answer Explanation — post-exam review with AI breakdown
// ─────────────────────────────────────────────────────────────
function AExplanation() {
  return (
    <div style={examStyles.page}>
      <IOSStatusBar/>
      <div style={{ padding: '10px 18px 14px', display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{ width: 38, height: 38, borderRadius: 12, background: PE.surface, border: `1px solid ${PE.line}`,
          display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>←</div>
        <div style={{ flex: 1, textAlign: 'center' }}>
          <div style={{ fontSize: 11, color: PE.ink3, fontWeight: 700 }}>解析 · Q 108 / 200</div>
          <div style={{ fontSize: 14, color: PE.ink, fontWeight: 800 }}>Part 5 · 介系詞</div>
        </div>
        <div style={{ width: 38, height: 38, borderRadius: 12, background: PE.surface, border: `1px solid ${PE.line}`,
          display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16 }}>⭐</div>
      </div>

      {/* Result banner */}
      <div style={{ margin: '0 18px 14px', padding: '14px 16px', borderRadius: 18,
        background: '#FCEDED', border: `1.5px solid ${PE.danger}33`,
        display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{ width: 38, height: 38, borderRadius: 12, background: PE.danger,
          display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          {Ic.x('#fff', 22)}
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 14, fontWeight: 800, color: PE.danger }}>答錯了</div>
          <div style={{ fontSize: 12, color: PE.ink2 }}>你選 <b style={{ color: PE.danger }}>A. at</b> · 正解 <b style={{ color: PE.success }}>B. on</b></div>
        </div>
        <div style={{ padding: '4px 10px', borderRadius: 999, background: 'rgba(0,0,0,0.04)',
          fontSize: 11, color: PE.ink2, fontWeight: 700 }}>32 秒</div>
      </div>

      {/* Question */}
      <div style={{ margin: '0 18px 14px', padding: '16px 18px', borderRadius: 18,
        background: PE.surface, border: `1px solid ${PE.line}` }}>
        <div style={{ fontSize: 10, fontWeight: 800, color: PE.ink3, letterSpacing: 1, marginBottom: 6 }}>QUESTION</div>
        <div style={{ fontSize: 14, lineHeight: 1.6, color: PE.ink }}>
          All maintenance staff should submit their weekly time sheets{' '}
          <mark style={{ background: '#DCFCE7', color: '#15803D', padding: '1px 6px', borderRadius: 5, fontWeight: 800 }}>on</mark>
          {' '}Friday at 5 p.m. without exception.
        </div>
        {/* options compact */}
        <div style={{ marginTop: 12, display: 'flex', gap: 6 }}>
          {[
            { k: 'A', v: 'at', state: 'wrong' },
            { k: 'B', v: 'on', state: 'right' },
            { k: 'C', v: 'in' },
            { k: 'D', v: 'until' },
          ].map((c) => (
            <div key={c.k} style={{ flex: 1, padding: '8px', borderRadius: 10, textAlign: 'center',
              background: c.state === 'right' ? '#DCFCE7' : c.state === 'wrong' ? '#FCEDED' : PE.bg,
              border: `1.5px solid ${c.state === 'right' ? PE.success : c.state === 'wrong' ? PE.danger : PE.line}` }}>
              <div style={{ fontSize: 10, fontWeight: 800,
                color: c.state === 'right' ? PE.success : c.state === 'wrong' ? PE.danger : PE.ink3 }}>{c.k}</div>
              <div style={{ fontSize: 12, fontWeight: 700, color: PE.ink, marginTop: 2 }}>{c.v}</div>
            </div>
          ))}
        </div>
      </div>

      {/* AI explanation */}
      <div style={{ margin: '0 18px 14px', padding: '16px 18px', borderRadius: 18,
        background: `linear-gradient(135deg, ${PE.accent}10, ${PE.accent}05)`,
        border: `1.5px solid ${PE.accent}33` }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
          <div style={{ width: 26, height: 26, borderRadius: 8, background: PE.accent,
            display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{Ic.ai('#fff', 14)}</div>
          <div style={{ fontSize: 13, fontWeight: 800, color: PE.accent }}>AI 解題教練</div>
        </div>
        <div style={{ fontSize: 13, lineHeight: 1.6, color: PE.ink, fontWeight: 500 }}>
          <b style={{ color: PE.accent }}>關鍵:</b> 介系詞接「星期幾 + 時間點」時用 <b>on</b>。
          <ul style={{ margin: '8px 0 0 18px', padding: 0, fontSize: 12.5, color: PE.ink2, lineHeight: 1.7 }}>
            <li><b>on</b> + 星期 / 日期 (on Friday, on March 5)</li>
            <li><b>at</b> + 確切時間點 (at 5 p.m., at noon)</li>
            <li><b>in</b> + 月份 / 年份 (in March, in 2025)</li>
            <li><b>until</b> 表「持續到 (時間點)」, 此句語意不符</li>
          </ul>
        </div>
        <div style={{ marginTop: 12, padding: '10px 12px', borderRadius: 10, background: 'rgba(124,58,237,0.08)',
          fontSize: 12, color: PE.accent, fontWeight: 600, lineHeight: 1.5 }}>
          💡 你在 Part 5 介系詞題正確率 <b>67%</b>,低於整體 (83%) — 已加入個人化練習
        </div>
      </div>

      {/* Vocab + tags */}
      <div style={{ margin: '0 18px 100px', padding: '14px 16px', borderRadius: 18,
        background: PE.surface, border: `1px solid ${PE.line}` }}>
        <div style={{ fontSize: 12, fontWeight: 800, color: PE.ink, marginBottom: 8 }}>📚 關鍵單字</div>
        {[
          { en: 'maintenance', tw: 'n. 維護;保養', freq: '★★★★' },
          { en: 'submit', tw: 'v. 提交;呈遞', freq: '★★★★★' },
          { en: 'time sheet', tw: 'n. 工時表', freq: '★★★' },
        ].map((w, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '7px 0',
            borderTop: i > 0 ? `1px solid ${PE.line}` : 'none' }}>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: PE.ink, fontFamily: PE.display }}>{w.en}</div>
              <div style={{ fontSize: 11, color: PE.ink2, marginTop: 1 }}>{w.tw}</div>
            </div>
            <div style={{ fontSize: 10, color: PE.gold, fontWeight: 700 }}>{w.freq}</div>
            <div style={{ padding: '4px 8px', borderRadius: 8, background: PE.brandSoft, fontSize: 11,
              color: PE.brandDeep, fontWeight: 700 }}>+加入</div>
          </div>
        ))}
      </div>

      <div style={{ position: 'absolute', bottom: 24, left: 18, right: 18, display: 'flex', gap: 10 }}>
        <button style={{ flex: 1, padding: '14px', borderRadius: 16, border: `1.5px solid ${PE.line}`, background: PE.surface, color: PE.ink, fontSize: 14, fontWeight: 800 }}>加入錯題本</button>
        <button style={{ flex: 1, padding: '14px', borderRadius: 16, border: 'none',
          background: `linear-gradient(180deg, ${PE.brand}, ${PE.brandDeep})`, color: '#fff', fontSize: 14, fontWeight: 800,
          boxShadow: '0 6px 16px rgba(230,140,30,0.4)' }}>下一題解析 →</button>
      </div>
    </div>
  );
}

Object.assign(window, {
  AMockIntro, APart1, APart2, APart5, APart6, APart7Double, AExplanation,
});
