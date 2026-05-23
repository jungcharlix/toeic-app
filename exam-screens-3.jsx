// More TOEIC sample questions — Part 1 alt scene, Part 2 negative,
// Part 5 connectives & passive, Part 7 text chain & notice, plus a
// categorized question bank browser. All Style A.

const P3 = window.PaletteA;

const ex3Styles = {
  page: { minHeight: '100%', background: P3.bg, fontFamily: P3.font, color: P3.ink },
};

function E3Header({ part, qNum, qTotal, time, danger }) {
  return (
    <div style={{ padding: '10px 18px 14px', display: 'flex', alignItems: 'center', gap: 12 }}>
      <div style={{ width: 38, height: 38, borderRadius: 12, background: P3.surface, border: `1px solid ${P3.line}`,
        display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, color: P3.ink }}>×</div>
      <div style={{ flex: 1, textAlign: 'center' }}>
        <div style={{ fontSize: 11, color: P3.ink3, fontWeight: 700 }}>{part}</div>
        <div style={{ fontSize: 14, color: P3.ink, fontWeight: 800 }}>Q {qNum} / {qTotal}</div>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 4, padding: '6px 10px', borderRadius: 999,
        background: danger ? '#FFE3D6' : P3.brandSoft, color: danger ? '#C4441C' : P3.brandDeep,
        fontSize: 12, fontWeight: 800, fontVariantNumeric: 'tabular-nums' }}>⏱ {time}</div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Part 1 · Outdoor café scene
// ─────────────────────────────────────────────────────────────
function APart1Outdoor() {
  return (
    <div style={ex3Styles.page}>
      <IOSStatusBar/>
      <E3Header part="Part 1 · Photographs" qNum={5} qTotal={6} time="117:08"/>

      <div style={{ margin: '4px 18px 14px', borderRadius: 22, overflow: 'hidden', position: 'relative', height: 230,
        background: 'linear-gradient(180deg, #92C5E8 0%, #C8DFC2 60%, #8FA882 100%)' }}>
        <svg viewBox="0 0 366 230" width="100%" height="100%" style={{ display: 'block' }}>
          {/* sky / sun */}
          <circle cx="320" cy="40" r="20" fill="#FCE4B6" opacity="0.7"/>
          {/* building silhouette */}
          <rect x="0" y="60" width="80" height="100" fill="#7B6248" opacity="0.4"/>
          <rect x="60" y="50" width="120" height="110" fill="#5D4426" opacity="0.5"/>
          <rect x="160" y="70" width="100" height="90" fill="#3D2C19" opacity="0.4"/>
          {/* tree */}
          <rect x="260" y="120" width="6" height="20" fill="#5D4426"/>
          <circle cx="263" cy="115" r="18" fill="#4A7C59"/>
          {/* café tables */}
          <rect x="40" y="150" width="60" height="6" fill="#3D2C19"/>
          <rect x="64" y="156" width="4" height="34" fill="#3D2C19"/>
          <rect x="160" y="150" width="60" height="6" fill="#3D2C19"/>
          <rect x="184" y="156" width="4" height="34" fill="#3D2C19"/>
          {/* umbrella */}
          <path d="M70 130 L120 100 L170 130 Z" fill="#E89318"/>
          <path d="M70 130 L120 100 L170 130 Z" fill="none" stroke="#C66D0F" strokeWidth="1.5"/>
          <line x1="120" y1="100" x2="120" y2="155" stroke="#3D2C19" strokeWidth="3"/>
          {/* chairs/figures */}
          <ellipse cx="55" cy="148" rx="10" ry="11" fill="#5D4426"/>
          <ellipse cx="48" cy="135" rx="8" ry="9" fill="#3D2C19"/>
          <ellipse cx="85" cy="148" rx="10" ry="11" fill="#7A5A3C"/>
          <ellipse cx="92" cy="135" rx="8" ry="9" fill="#5D4426"/>
          {/* coffee cups */}
          <rect x="50" y="146" width="10" height="6" fill="#FFF8E7"/>
          <rect x="80" y="146" width="10" height="6" fill="#FFF8E7"/>
          {/* ground */}
          <rect x="0" y="190" width="366" height="40" fill="#7A5A3C" opacity="0.5"/>
          {/* signage */}
          <rect x="240" y="100" width="70" height="20" rx="2" fill="#FFF8E7"/>
          <text x="275" y="113" fontSize="8" fill="#3D2C19" textAnchor="middle" fontWeight="700" fontFamily="system-ui">CAFÉ</text>
        </svg>
        <div style={{ position: 'absolute', bottom: 12, right: 12, padding: '6px 12px', borderRadius: 999,
          background: 'rgba(0,0,0,0.55)', backdropFilter: 'blur(8px)', display: 'flex', alignItems: 'center', gap: 6,
          color: '#FFF8E7', fontSize: 12, fontWeight: 700 }}>
          {Ic.play('#fff', 12)} 重播音檔 (剩 1 次)
        </div>
        <div style={{ position: 'absolute', top: 12, left: 12, padding: '4px 10px', borderRadius: 999,
          background: 'rgba(255,248,231,0.92)', color: P3.brandDeep, fontSize: 11, fontWeight: 800 }}>📷 Photo 5</div>
      </div>

      <div style={{ padding: '0 22px 12px' }}>
        <div style={{ fontSize: 12, color: P3.ink2, fontWeight: 700, marginBottom: 2 }}>聽完音檔,選出最符合圖片的敘述</div>
      </div>

      <div style={{ padding: '0 18px', display: 'grid', gap: 8 }}>
        {[
          { k: 'A', sub: 'A waiter is taking an order.' },
          { k: 'B', sub: 'People are seated at outdoor tables.', selected: true },
          { k: 'C', sub: 'The umbrella has been closed.' },
          { k: 'D', sub: 'Some chairs are being arranged.' },
        ].map((c) => (
          <div key={c.k} style={{ padding: '14px 14px', borderRadius: 14,
            background: c.selected ? P3.brand : P3.surface,
            border: `1.5px solid ${c.selected ? P3.brandDeep : P3.line}`,
            display: 'flex', alignItems: 'center', gap: 12, color: c.selected ? '#fff' : P3.ink }}>
            <div style={{ width: 32, height: 32, borderRadius: 10,
              background: c.selected ? 'rgba(255,255,255,0.25)' : P3.brandSoft,
              color: c.selected ? '#fff' : P3.brandDeep,
              display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 14 }}>{c.k}</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: c.selected ? 'rgba(255,255,255,0.75)' : P3.ink3, letterSpacing: 0.5 }}>CHOICE {c.k}</div>
              <div style={{ fontSize: 13, fontWeight: 600, marginTop: 1, fontStyle: !c.selected ? 'italic' : 'normal',
                opacity: !c.selected ? 0.65 : 1 }}>"{c.sub}"</div>
            </div>
            <div style={{ width: 28, height: 28, borderRadius: 8,
              background: c.selected ? 'rgba(255,255,255,0.2)' : 'rgba(60,30,10,0.05)',
              display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              {Ic.play(c.selected ? '#fff' : P3.ink3, 12)}
            </div>
          </div>
        ))}
      </div>

      <div style={{ position: 'absolute', bottom: 24, left: 18, right: 18, display: 'flex', gap: 10 }}>
        <button style={{ width: 56, height: 56, borderRadius: 18, border: `1.5px solid ${P3.line}`, background: P3.surface, fontSize: 13, color: P3.ink2, fontWeight: 700 }}>🚩</button>
        <button style={{ flex: 1, padding: '16px', borderRadius: 18, border: 'none',
          background: `linear-gradient(180deg, ${P3.brand}, ${P3.brandDeep})`, color: '#fff', fontSize: 16, fontWeight: 800,
          boxShadow: '0 8px 20px rgba(230,140,30,0.4), inset 0 -3px 0 rgba(0,0,0,0.15)' }}>下一題 →</button>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Part 2 · Negative question
// ─────────────────────────────────────────────────────────────
function APart2Negative() {
  return (
    <div style={ex3Styles.page}>
      <IOSStatusBar/>
      <E3Header part="Part 2 · Negative Question" qNum={19} qTotal={25} time="110:42"/>

      <div style={{ margin: '8px 18px 18px', padding: '24px 22px', borderRadius: 28, textAlign: 'center',
        background: `linear-gradient(135deg, ${P3.brandDeep}, #4A2810)`, color: '#FFF8E7', position: 'relative', overflow: 'hidden' }}>
        <svg width="280" height="220" viewBox="0 0 280 220" style={{ position: 'absolute', inset: '-10px 0 0 50%', transform: 'translateX(-50%)', opacity: 0.18 }}>
          <circle cx="140" cy="110" r="100" stroke={P3.brand} strokeWidth="1" fill="none"/>
          <circle cx="140" cy="110" r="70" stroke={P3.brand} strokeWidth="1" fill="none"/>
        </svg>
        <div style={{ position: 'relative' }}>
          <div style={{ display: 'inline-block', padding: '4px 12px', borderRadius: 999,
            background: 'rgba(220,38,38,0.2)', color: '#F4A0A0', fontSize: 10, fontWeight: 800, letterSpacing: 1, marginBottom: 10 }}>
            ⚠️ NEGATIVE QUESTION · 注意否定詞
          </div>
          <div style={{ width: 76, height: 76, borderRadius: '50%', margin: '8px auto 12px',
            background: 'rgba(255,255,255,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center',
            border: `2px solid ${P3.brand}` }}>
            {Ic.headphones(P3.brand, 32)}
          </div>
          <div style={{ fontSize: 15, fontWeight: 800 }}>Question 19 · 播放中</div>
          <div style={{ fontSize: 12, color: 'rgba(255,248,231,0.7)', marginTop: 4 }}>📢 0:08 / 0:12</div>
          <div style={{ margin: '14px auto 0', maxWidth: 200, height: 4, borderRadius: 2,
            background: 'rgba(255,248,231,0.18)', overflow: 'hidden' }}>
            <div style={{ width: '67%', height: '100%', background: P3.brand }}/>
          </div>
        </div>
      </div>

      <div style={{ margin: '0 18px 14px', padding: '12px 14px', borderRadius: 14,
        background: '#FBF1D8', border: `1px dashed ${P3.warn}`, display: 'flex', alignItems: 'center', gap: 10 }}>
        <span style={{ fontSize: 16 }}>💡</span>
        <div style={{ flex: 1, fontSize: 11, color: P3.brandDeep, fontWeight: 700, lineHeight: 1.4 }}>
          否定問句陷阱: <b>"Don't you have ...?"</b> 應依據事實回答,而非語意
        </div>
      </div>

      <div style={{ padding: '0 22px 10px', fontSize: 13, fontWeight: 700, color: P3.ink }}>
        選擇最適合的回應
      </div>
      <div style={{ padding: '0 18px', display: 'grid', gap: 10 }}>
        {[
          { k: 'A' },
          { k: 'B', selected: true },
          { k: 'C' },
        ].map((c) => (
          <div key={c.k} style={{ padding: '18px 16px', borderRadius: 16,
            background: c.selected ? P3.brand : P3.surface,
            border: `1.5px solid ${c.selected ? P3.brandDeep : P3.line}`,
            display: 'flex', alignItems: 'center', gap: 14 }}>
            <div style={{ width: 44, height: 44, borderRadius: 14,
              background: c.selected ? 'rgba(255,255,255,0.22)' : P3.brandSoft,
              color: c.selected ? '#fff' : P3.brandDeep,
              display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 18 }}>{c.k}</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 800, color: c.selected ? '#fff' : P3.ink }}>選項 {c.k}</div>
              <div style={{ fontSize: 11, color: c.selected ? 'rgba(255,255,255,0.75)' : P3.ink3, marginTop: 2 }}>
                {c.selected ? '已選擇' : '點擊選擇'}
              </div>
            </div>
            <div style={{ display: 'flex', gap: 2, alignItems: 'center', height: 24 }}>
              {[8, 14, 18, 12, 10].map((h, i) => (
                <div key={i} style={{ width: 3, height: h, borderRadius: 1.5,
                  background: c.selected ? 'rgba(255,255,255,0.65)' : P3.brand }}/>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div style={{ position: 'absolute', bottom: 24, left: 18, right: 18, display: 'flex', gap: 10 }}>
        <button style={{ width: 56, height: 56, borderRadius: 18, border: `1.5px solid ${P3.line}`, background: P3.surface, fontSize: 13, color: P3.ink2, fontWeight: 700 }}>🚩</button>
        <button style={{ flex: 1, padding: '16px', borderRadius: 18, border: 'none',
          background: `linear-gradient(180deg, ${P3.brand}, ${P3.brandDeep})`, color: '#fff', fontSize: 16, fontWeight: 800,
          boxShadow: '0 8px 20px rgba(230,140,30,0.4), inset 0 -3px 0 rgba(0,0,0,0.15)' }}>下一題 →</button>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Part 5 · Connectives (because of / despite / although)
// ─────────────────────────────────────────────────────────────
function APart5Connective() {
  return (
    <div style={ex3Styles.page}>
      <IOSStatusBar/>
      <E3Header part="Part 5 · Connectives" qNum={119} qTotal={200} time="60:24"/>

      <div style={{ padding: '0 18px 14px' }}>
        <div style={{ display: 'flex', gap: 3 }}>
          {Array.from({ length: 30 }).map((_, i) => (
            <div key={i} style={{ flex: 1, height: 4, borderRadius: 1,
              background: i < 19 ? P3.brand : i === 19 ? P3.brandDeep : P3.brandSoft }}/>
          ))}
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 4, fontSize: 10, color: P3.ink3, fontWeight: 700 }}>
          <span>Part 5: 第 20 / 30 題</span><span>剩 11 題</span>
        </div>
      </div>

      <div style={{ margin: '0 18px 16px', padding: '22px', borderRadius: 24,
        background: P3.surface, border: `1px solid ${P3.line}` }}>
        <div style={{ fontSize: 11, color: P3.brandDeep, fontWeight: 800, letterSpacing: 1, background: P3.brandSoft,
          padding: '4px 10px', borderRadius: 999, display: 'inline-block', marginBottom: 12 }}>
          🔗 連接詞 · 對比關係
        </div>
        <div style={{ fontSize: 17, lineHeight: 1.65, color: P3.ink, fontWeight: 500 }}>
          <span style={{ color: P3.brandDeep, fontWeight: 800, padding: '0 4px' }}>______</span>
          {' '}the heavy rain, the construction crew managed to complete the foundation work on schedule.
        </div>
        <div style={{ marginTop: 14, padding: 10, borderRadius: 10, background: '#FBF1D8',
          fontSize: 11, color: P3.brandDeep, fontWeight: 600, lineHeight: 1.4 }}>
          🔍 線索: 前後句意「下大雨 vs 順利完工」呈現對比關係
        </div>
      </div>

      <div style={{ padding: '4px 22px 10px', fontSize: 12, fontWeight: 700, color: P3.ink2, letterSpacing: 1, textTransform: 'uppercase' }}>
        選出正確的連接詞
      </div>
      <div style={{ padding: '0 18px', display: 'grid', gap: 8 }}>
        {[
          { k: 'A', en: 'Because of', tw: '因為' },
          { k: 'B', en: 'Despite', tw: '儘管 + N', selected: true },
          { k: 'C', en: 'Although', tw: '儘管 + 子句' },
          { k: 'D', en: 'In addition to', tw: '除了 ... 之外' },
        ].map((c) => (
          <div key={c.k} style={{ padding: '12px 14px', borderRadius: 14,
            background: c.selected ? P3.brand : P3.surface,
            border: `1.5px solid ${c.selected ? P3.brandDeep : P3.line}`,
            display: 'flex', alignItems: 'center', gap: 14, color: c.selected ? '#fff' : P3.ink }}>
            <div style={{ width: 30, height: 30, borderRadius: 10,
              background: c.selected ? 'rgba(255,255,255,0.22)' : P3.brandSoft,
              color: c.selected ? '#fff' : P3.brandDeep,
              display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 13 }}>{c.k}</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 15, fontWeight: 700, fontFamily: P3.display, letterSpacing: -0.2 }}>{c.en}</div>
              <div style={{ fontSize: 11, opacity: 0.75, marginTop: 2 }}>{c.tw}</div>
            </div>
          </div>
        ))}
      </div>

      <div style={{ position: 'absolute', bottom: 24, left: 18, right: 18, display: 'flex', gap: 10 }}>
        <button style={{ width: 56, height: 56, borderRadius: 18, border: `1.5px solid ${P3.line}`, background: P3.surface, fontSize: 13, color: P3.ink2, fontWeight: 700 }}>🚩</button>
        <button style={{ flex: 1, padding: '16px', borderRadius: 18, border: 'none',
          background: `linear-gradient(180deg, ${P3.brand}, ${P3.brandDeep})`, color: '#fff', fontSize: 16, fontWeight: 800,
          boxShadow: '0 8px 20px rgba(230,140,30,0.4), inset 0 -3px 0 rgba(0,0,0,0.15)' }}>下一題 →</button>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Part 5 · Passive voice
// ─────────────────────────────────────────────────────────────
function APart5Passive() {
  return (
    <div style={ex3Styles.page}>
      <IOSStatusBar/>
      <E3Header part="Part 5 · Passive Voice" qNum={112} qTotal={200} time="64:18"/>

      <div style={{ padding: '0 18px 14px' }}>
        <div style={{ display: 'flex', gap: 3 }}>
          {Array.from({ length: 30 }).map((_, i) => (
            <div key={i} style={{ flex: 1, height: 4, borderRadius: 1,
              background: i < 12 ? P3.brand : i === 12 ? P3.brandDeep : P3.brandSoft }}/>
          ))}
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 4, fontSize: 10, color: P3.ink3, fontWeight: 700 }}>
          <span>Part 5: 第 13 / 30 題</span><span>剩 18 題</span>
        </div>
      </div>

      <div style={{ margin: '0 18px 16px', padding: '22px', borderRadius: 24,
        background: P3.surface, border: `1px solid ${P3.line}` }}>
        <div style={{ fontSize: 11, color: P3.brandDeep, fontWeight: 800, letterSpacing: 1, background: P3.brandSoft,
          padding: '4px 10px', borderRadius: 999, display: 'inline-block', marginBottom: 12 }}>
          📝 文法 · 被動語態
        </div>
        <div style={{ fontSize: 17, lineHeight: 1.65, color: P3.ink, fontWeight: 500 }}>
          All employee records{' '}
          <span style={{ color: P3.brandDeep, fontWeight: 800, padding: '0 4px' }}>______</span>
          {' '}securely on the company's encrypted cloud servers since the new policy took effect.
        </div>
      </div>

      <div style={{ padding: '4px 22px 10px', fontSize: 12, fontWeight: 700, color: P3.ink2, letterSpacing: 1, textTransform: 'uppercase' }}>
        選出正確的被動語態
      </div>
      <div style={{ padding: '0 18px', display: 'grid', gap: 8 }}>
        {[
          { k: 'A', en: 'store' },
          { k: 'B', en: 'storing' },
          { k: 'C', en: 'have been stored', selected: true },
          { k: 'D', en: 'have stored' },
        ].map((c) => (
          <div key={c.k} style={{ padding: '14px 16px', borderRadius: 14,
            background: c.selected ? P3.brand : P3.surface,
            border: `1.5px solid ${c.selected ? P3.brandDeep : P3.line}`,
            display: 'flex', alignItems: 'center', gap: 14, color: c.selected ? '#fff' : P3.ink }}>
            <div style={{ width: 30, height: 30, borderRadius: 10,
              background: c.selected ? 'rgba(255,255,255,0.22)' : P3.brandSoft,
              color: c.selected ? '#fff' : P3.brandDeep,
              display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 13 }}>{c.k}</div>
            <div style={{ flex: 1, fontSize: 15, fontWeight: 700, fontFamily: P3.display, letterSpacing: -0.2 }}>{c.en}</div>
          </div>
        ))}
      </div>

      <div style={{ position: 'absolute', bottom: 24, left: 18, right: 18, display: 'flex', gap: 10 }}>
        <button style={{ width: 56, height: 56, borderRadius: 18, border: `1.5px solid ${P3.line}`, background: P3.surface, fontSize: 13, color: P3.ink2, fontWeight: 700 }}>🚩</button>
        <button style={{ flex: 1, padding: '16px', borderRadius: 18, border: 'none',
          background: `linear-gradient(180deg, ${P3.brand}, ${P3.brandDeep})`, color: '#fff', fontSize: 16, fontWeight: 800,
          boxShadow: '0 8px 20px rgba(230,140,30,0.4), inset 0 -3px 0 rgba(0,0,0,0.15)' }}>下一題 →</button>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Part 7 · Text Message Chain (new TOEIC format)
// ─────────────────────────────────────────────────────────────
function APart7Chat() {
  return (
    <div style={ex3Styles.page}>
      <IOSStatusBar/>
      <E3Header part="Part 7 · Text Chain" qNum={167} qTotal={200} time="32:08"/>

      <div style={{ padding: '0 18px 10px', display: 'flex', gap: 6 }}>
        <div style={{ padding: '8px 14px', borderRadius: 12, fontSize: 12, fontWeight: 700,
          background: P3.ink, color: '#FFF8E7' }}>💬 Text Chain</div>
        <div style={{ padding: '8px 14px', borderRadius: 12, fontSize: 12, fontWeight: 700,
          background: P3.surface, color: P3.ink2, border: `1px solid ${P3.line}` }}>❓ Question</div>
        <div style={{ flex: 1 }}/>
        <div style={{ padding: '8px 12px', borderRadius: 12, background: P3.surface, border: `1px solid ${P3.line}`, fontSize: 12, color: P3.ink2, fontWeight: 700 }}>Aa</div>
      </div>

      {/* Chat bubbles */}
      <div style={{ margin: '0 18px 12px', padding: '16px 14px', borderRadius: 18, background: P3.surface,
        border: `1px solid ${P3.line}`, maxHeight: 290, overflow: 'auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12 }}>
          <span style={{ fontSize: 11, fontWeight: 700, color: P3.brandDeep, background: P3.brandSoft,
            padding: '4px 10px', borderRadius: 999 }}>💬 INTERNAL CHAT · 4 messages</span>
          <span style={{ fontSize: 10, color: P3.ink3, fontWeight: 600 }}>10:32 AM</span>
        </div>
        <div style={{ display: 'grid', gap: 10 }}>
          {/* Tina */}
          <div style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}>
            <div style={{ width: 28, height: 28, borderRadius: '50%',
              background: `linear-gradient(135deg, ${P3.brand}, ${P3.brandDeep})`, color: '#fff',
              display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 11, flexShrink: 0 }}>T</div>
            <div style={{ maxWidth: '78%' }}>
              <div style={{ fontSize: 10, color: P3.ink3, fontWeight: 700, marginBottom: 2 }}>Tina Chen · 10:28</div>
              <div style={{ padding: '8px 12px', borderRadius: '4px 14px 14px 14px', background: '#FBF1D8',
                fontSize: 13, color: P3.ink, lineHeight: 1.4 }}>
                Hey team — the client just moved up the deadline for the Q4 report to <b>Thursday morning</b>. Can we sync today?
              </div>
            </div>
          </div>
          {/* David */}
          <div style={{ display: 'flex', gap: 8, alignItems: 'flex-start', justifyContent: 'flex-end' }}>
            <div style={{ maxWidth: '78%' }}>
              <div style={{ fontSize: 10, color: P3.ink3, fontWeight: 700, marginBottom: 2, textAlign: 'right' }}>David K. · 10:29</div>
              <div style={{ padding: '8px 12px', borderRadius: '14px 4px 14px 14px', background: P3.brand,
                color: '#fff', fontSize: 13, lineHeight: 1.4 }}>
                I have the financial section ready. Could swing by your office at 2 PM if that works?
              </div>
            </div>
            <div style={{ width: 28, height: 28, borderRadius: '50%', background: '#4F46E5', color: '#fff',
              display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 11, flexShrink: 0 }}>D</div>
          </div>
          {/* Maya */}
          <div style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}>
            <div style={{ width: 28, height: 28, borderRadius: '50%', background: '#BE185D', color: '#fff',
              display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 11, flexShrink: 0 }}>M</div>
            <div style={{ maxWidth: '78%' }}>
              <div style={{ fontSize: 10, color: P3.ink3, fontWeight: 700, marginBottom: 2 }}>Maya T. · 10:31</div>
              <div style={{ padding: '8px 12px', borderRadius: '4px 14px 14px 14px', background: '#FBF1D8',
                fontSize: 13, color: P3.ink, lineHeight: 1.4 }}>
                <mark style={{ background: '#FFF2A8', padding: '0 3px', borderRadius: 3 }}>I'm out at a client lunch until 3</mark>. Can we push to 3:30?
              </div>
            </div>
          </div>
          {/* Tina */}
          <div style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}>
            <div style={{ width: 28, height: 28, borderRadius: '50%',
              background: `linear-gradient(135deg, ${P3.brand}, ${P3.brandDeep})`, color: '#fff',
              display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 11, flexShrink: 0 }}>T</div>
            <div style={{ maxWidth: '78%' }}>
              <div style={{ fontSize: 10, color: P3.ink3, fontWeight: 700, marginBottom: 2 }}>Tina Chen · 10:32</div>
              <div style={{ padding: '8px 12px', borderRadius: '4px 14px 14px 14px', background: '#FBF1D8',
                fontSize: 13, color: P3.ink, lineHeight: 1.4 }}>
                3:30 works. Conference Room B — I'll send a calendar invite.
              </div>
            </div>
          </div>
        </div>
      </div>

      <div style={{ padding: '0 22px 8px' }}>
        <div style={{ fontSize: 11, color: P3.brandDeep, fontWeight: 800 }}>Q 167 · 意圖推論題</div>
        <div style={{ fontSize: 14, fontWeight: 700, color: P3.ink, marginTop: 2, lineHeight: 1.4 }}>
          At 10:31 AM, why does Maya write, "I'm out at a client lunch until 3"?
        </div>
      </div>
      <div style={{ padding: '0 18px', display: 'grid', gap: 6 }}>
        {[
          { k: 'A', en: 'To decline the meeting' },
          { k: 'B', en: 'To suggest a later time', selected: true },
          { k: 'C', en: 'To complain about her schedule' },
          { k: 'D', en: 'To request an agenda' },
        ].map((c) => (
          <div key={c.k} style={{ padding: '10px 12px', borderRadius: 12,
            background: c.selected ? P3.brand : P3.surface,
            border: `1.5px solid ${c.selected ? P3.brandDeep : P3.line}`,
            display: 'flex', alignItems: 'center', gap: 10, color: c.selected ? '#fff' : P3.ink }}>
            <div style={{ width: 22, height: 22, borderRadius: 7, fontSize: 11, fontWeight: 800,
              background: c.selected ? 'rgba(255,255,255,0.22)' : P3.brandSoft,
              color: c.selected ? '#fff' : P3.brandDeep,
              display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{c.k}</div>
            <div style={{ fontSize: 13, flex: 1, fontWeight: 600 }}>{c.en}</div>
          </div>
        ))}
      </div>

      <div style={{ position: 'absolute', bottom: 24, left: 18, right: 18, display: 'flex', gap: 10 }}>
        <button style={{ width: 56, height: 52, borderRadius: 16, border: `1.5px solid ${P3.line}`, background: P3.surface, fontSize: 12, color: P3.ink2, fontWeight: 700 }}>← 上題</button>
        <button style={{ flex: 1, padding: '14px', borderRadius: 16, border: 'none',
          background: `linear-gradient(180deg, ${P3.brand}, ${P3.brandDeep})`, color: '#fff', fontSize: 15, fontWeight: 800,
          boxShadow: '0 8px 20px rgba(230,140,30,0.4), inset 0 -3px 0 rgba(0,0,0,0.15)' }}>下一題 →</button>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Part 7 · Notice / Bulletin
// ─────────────────────────────────────────────────────────────
function APart7Notice() {
  return (
    <div style={ex3Styles.page}>
      <IOSStatusBar/>
      <E3Header part="Part 7 · Notice" qNum={151} qTotal={200} time="44:15"/>

      <div style={{ padding: '0 18px 10px', display: 'flex', gap: 6 }}>
        <div style={{ padding: '8px 14px', borderRadius: 12, fontSize: 12, fontWeight: 700,
          background: P3.ink, color: '#FFF8E7' }}>📋 Notice</div>
        <div style={{ padding: '8px 14px', borderRadius: 12, fontSize: 12, fontWeight: 700,
          background: P3.surface, color: P3.ink2, border: `1px solid ${P3.line}` }}>❓ Question</div>
        <div style={{ flex: 1 }}/>
        <div style={{ padding: '8px 12px', borderRadius: 12, background: P3.surface, border: `1px solid ${P3.line}`, fontSize: 12, color: P3.ink2, fontWeight: 700 }}>Aa</div>
      </div>

      <div style={{ margin: '0 18px 12px', padding: '18px', borderRadius: 18, background: P3.surface,
        border: `1px solid ${P3.line}`, maxHeight: 290, overflow: 'auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12 }}>
          <span style={{ fontSize: 11, fontWeight: 700, color: P3.brandDeep, background: P3.brandSoft,
            padding: '4px 10px', borderRadius: 999 }}>📋 BUILDING NOTICE</span>
          <span style={{ fontSize: 10, color: P3.ink3, fontWeight: 600 }}>Posted: Oct 12</span>
        </div>
        <div style={{ fontSize: 16, fontWeight: 800, color: P3.ink, fontFamily: P3.display, marginBottom: 2 }}>
          ELEVATOR MAINTENANCE NOTICE
        </div>
        <div style={{ fontSize: 12, color: P3.brandDeep, fontWeight: 700, marginBottom: 12 }}>Bristol Tower · Floors 1-22</div>
        <div style={{ fontSize: 13, lineHeight: 1.7, color: P3.ink }}>
          Please be advised that elevators <b>#3 and #4</b> in the north wing will be temporarily out of service for{' '}
          <mark style={{ background: '#FFF2A8', padding: '0 3px', borderRadius: 3 }}>scheduled maintenance from Monday, October 23 through Wednesday, October 25</mark>.
          <br/><br/>
          During this period:<br/>
          • Elevators #1 and #2 will remain in operation<br/>
          • Freight elevator access is available with security clearance<br/>
          • Building stairs are accessible 24/7
          <br/><br/>
          Tenants with mobility concerns or requiring accommodations should contact{' '}
          <mark style={{ background: '#FFF2A8', padding: '0 3px', borderRadius: 3 }}>Building Operations at extension 4421</mark>{' '}
          before Friday, October 20 to arrange alternative access.
          <br/><br/>
          We appreciate your patience as we work to keep our equipment safe and reliable.
          <br/><br/>
          <i style={{ color: P3.ink2 }}>— Bristol Tower Management</i>
        </div>
      </div>

      <div style={{ padding: '0 22px 8px' }}>
        <div style={{ fontSize: 11, color: P3.brandDeep, fontWeight: 800 }}>Q 151 · 細節題</div>
        <div style={{ fontSize: 14, fontWeight: 700, color: P3.ink, marginTop: 2 }}>What should tenants do if they need accommodations?</div>
      </div>
      <div style={{ padding: '0 18px', display: 'grid', gap: 6 }}>
        {[
          { k: 'A', en: 'Use elevator #3 or #4' },
          { k: 'B', en: 'Contact Building Operations by Oct 20', selected: true },
          { k: 'C', en: 'File a formal complaint' },
          { k: 'D', en: 'Find their own freight access' },
        ].map((c) => (
          <div key={c.k} style={{ padding: '10px 12px', borderRadius: 12,
            background: c.selected ? P3.brand : P3.surface,
            border: `1.5px solid ${c.selected ? P3.brandDeep : P3.line}`,
            display: 'flex', alignItems: 'center', gap: 10, color: c.selected ? '#fff' : P3.ink }}>
            <div style={{ width: 22, height: 22, borderRadius: 7, fontSize: 11, fontWeight: 800,
              background: c.selected ? 'rgba(255,255,255,0.22)' : P3.brandSoft,
              color: c.selected ? '#fff' : P3.brandDeep,
              display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{c.k}</div>
            <div style={{ fontSize: 13, flex: 1, fontWeight: 600 }}>{c.en}</div>
          </div>
        ))}
      </div>

      <div style={{ position: 'absolute', bottom: 24, left: 18, right: 18, display: 'flex', gap: 10 }}>
        <button style={{ width: 56, height: 52, borderRadius: 16, border: `1.5px solid ${P3.line}`, background: P3.surface, fontSize: 12, color: P3.ink2, fontWeight: 700 }}>← 上題</button>
        <button style={{ flex: 1, padding: '14px', borderRadius: 16, border: 'none',
          background: `linear-gradient(180deg, ${P3.brand}, ${P3.brandDeep})`, color: '#fff', fontSize: 15, fontWeight: 800,
          boxShadow: '0 8px 20px rgba(230,140,30,0.4), inset 0 -3px 0 rgba(0,0,0,0.15)' }}>下一題 →</button>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Question Bank Browser — 5,000+ categorized questions
// ─────────────────────────────────────────────────────────────
function AQuestionBank() {
  return (
    <div style={ex3Styles.page}>
      <IOSStatusBar/>

      <div style={{ padding: '60px 22px 14px', display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
        <div>
          <div style={{ fontSize: 13, color: P3.ink2, fontWeight: 600, letterSpacing: 1, textTransform: 'uppercase' }}>QUESTION BANK</div>
          <div style={{ fontSize: 28, fontWeight: 800, fontFamily: P3.display, color: P3.ink, letterSpacing: -0.5 }}>題目分類庫</div>
        </div>
        <div style={{ width: 38, height: 38, borderRadius: 12, background: P3.surface, border: `1px solid ${P3.line}`,
          display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{Ic.filter(P3.ink2, 18)}</div>
      </div>

      {/* Search */}
      <div style={{ margin: '0 18px 14px', padding: '12px 14px', borderRadius: 14, background: P3.surface,
        border: `1px solid ${P3.line}`, display: 'flex', alignItems: 'center', gap: 10 }}>
        <span style={{ fontSize: 16, color: P3.ink3 }}>🔍</span>
        <div style={{ flex: 1, fontSize: 14, color: P3.ink3 }}>搜尋單字、題型、主題...</div>
        <div style={{ fontSize: 11, fontWeight: 700, color: P3.brandDeep, padding: '4px 8px', borderRadius: 8,
          background: P3.brandSoft }}>5,234 題</div>
      </div>

      {/* Counter banner */}
      <div style={{ margin: '0 18px 16px', padding: '16px', borderRadius: 22,
        background: `linear-gradient(135deg, #2A1F0F, #4A3520)`, color: '#FFF8E7',
        display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 4 }}>
        {[
          { l: '總題數', v: '5,234', c: P3.brand },
          { l: '已練習', v: '1,842', c: '#7FE9A3' },
          { l: '正確率', v: '78%', c: P3.brandSoft },
        ].map((s, i) => (
          <div key={i} style={{ textAlign: 'center', borderLeft: i > 0 ? '1px solid rgba(255,248,231,0.1)' : 'none' }}>
            <div style={{ fontSize: 20, fontWeight: 800, fontFamily: P3.display, color: s.c }}>{s.v}</div>
            <div style={{ fontSize: 11, color: 'rgba(255,248,231,0.7)', fontWeight: 600 }}>{s.l}</div>
          </div>
        ))}
      </div>

      {/* Sections — Part categories */}
      <div style={{ padding: '0 22px 8px', fontSize: 13, fontWeight: 800, color: P3.ink }}>📦 依 Part 分類</div>
      <div style={{ padding: '0 18px 14px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
        {[
          { p: 'Part 1', n: 'Photographs', q: 320, acc: 92, c: '#FCE4B6', cd: '#8B4513' },
          { p: 'Part 2', n: 'Q-Response', q: 624, acc: 84, c: '#FBE8D6', cd: '#C66D0F' },
          { p: 'Part 3', n: 'Conversations', q: 891, acc: 79, c: '#FFE3D6', cd: '#C4441C' },
          { p: 'Part 4', n: 'Talks', q: 720, acc: 76, c: '#FEF3C7', cd: '#92400E' },
          { p: 'Part 5', n: 'Sentences', q: 1280, acc: 81, c: '#E0E7FF', cd: '#4338CA' },
          { p: 'Part 6', n: 'Cloze', q: 432, acc: 74, c: '#F3E8FF', cd: '#7C3AED' },
        ].map((s, i) => (
          <div key={i} style={{ padding: '12px', borderRadius: 16, background: s.c, position: 'relative' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
              <div style={{ fontSize: 13, fontWeight: 800, color: s.cd }}>{s.p}</div>
              <div style={{ fontSize: 11, fontWeight: 800, color: s.cd, padding: '2px 6px', borderRadius: 6,
                background: 'rgba(255,255,255,0.4)' }}>{s.acc}%</div>
            </div>
            <div style={{ fontSize: 11, color: s.cd, opacity: 0.85, fontWeight: 600 }}>{s.n}</div>
            <div style={{ fontSize: 18, fontWeight: 800, fontFamily: P3.display, color: s.cd, marginTop: 4 }}>{s.q}</div>
            <div style={{ fontSize: 10, color: s.cd, opacity: 0.7, fontWeight: 600 }}>題</div>
          </div>
        ))}
      </div>

      {/* Part 7 full width */}
      <div style={{ margin: '0 18px 14px', padding: '14px 16px', borderRadius: 16,
        background: '#E0F2FE', display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{ fontSize: 13, fontWeight: 800, color: '#075985' }}>Part 7</div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 11, color: '#075985', opacity: 0.85, fontWeight: 600 }}>Reading Comprehension · 967 題 · 含單篇 / 雙篇 / 三篇 / 對話</div>
        </div>
        <div style={{ fontSize: 12, fontWeight: 800, color: '#075985', padding: '4px 10px', borderRadius: 8, background: 'rgba(255,255,255,0.5)' }}>72%</div>
      </div>

      {/* Topic tags */}
      <div style={{ padding: '0 22px 8px', fontSize: 13, fontWeight: 800, color: P3.ink }}>🏷️ 熱門主題</div>
      <div style={{ padding: '0 18px 100px', display: 'flex', flexWrap: 'wrap', gap: 6 }}>
        {[
          { t: '商業會議', n: 421 },
          { t: '電子郵件', n: 380 },
          { t: '行銷廣告', n: 320 },
          { t: '人資招募', n: 280 },
          { t: '客戶服務', n: 256 },
          { t: '財務報表', n: 210 },
          { t: '產品發表', n: 185 },
          { t: '差旅出差', n: 174 },
          { t: '訂購流程', n: 168 },
          { t: '採購供應', n: 152 },
          { t: '合約法律', n: 145 },
          { t: '建築工程', n: 134 },
          { t: '科技資訊', n: 128 },
          { t: '保險理賠', n: 92 },
          { t: '零售銷售', n: 86 },
        ].map((tg, i) => (
          <div key={i} style={{ padding: '7px 12px', borderRadius: 999, background: P3.surface,
            border: `1px solid ${P3.line}`, fontSize: 12, color: P3.ink, fontWeight: 700,
            display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            {tg.t}
            <span style={{ fontSize: 10, color: P3.ink3, fontWeight: 700, padding: '1px 6px', borderRadius: 999,
              background: P3.bg }}>{tg.n}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

Object.assign(window, {
  APart1Outdoor, APart2Negative, APart5Connective, APart5Passive,
  APart7Chat, APart7Notice, AQuestionBank,
});
