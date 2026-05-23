// More TOEIC sample questions — Part 3, Part 4, Part 5 variants, Part 7
// single & triple passages, and a 200-question answer sheet review.
// All Style A · Amber.

const P2 = window.PaletteA;

const ex2Styles = {
  page: { minHeight: '100%', background: P2.bg, fontFamily: P2.font, color: P2.ink },
};

function E2Header({ part, qNum, qTotal, time, danger }) {
  return (
    <div style={{ padding: '10px 18px 14px', display: 'flex', alignItems: 'center', gap: 12 }}>
      <div style={{ width: 38, height: 38, borderRadius: 12, background: P2.surface, border: `1px solid ${P2.line}`,
        display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, color: P2.ink }}>×</div>
      <div style={{ flex: 1, textAlign: 'center' }}>
        <div style={{ fontSize: 11, color: P2.ink3, fontWeight: 700 }}>{part}</div>
        <div style={{ fontSize: 14, color: P2.ink, fontWeight: 800 }}>Q {qNum} / {qTotal}</div>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 4, padding: '6px 10px', borderRadius: 999,
        background: danger ? '#FFE3D6' : P2.brandSoft, color: danger ? '#C4441C' : P2.brandDeep,
        fontSize: 12, fontWeight: 800, fontVariantNumeric: 'tabular-nums' }}>⏱ {time}</div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Part 3 — Conversation with visual info (table/chart)
// ─────────────────────────────────────────────────────────────
function APart3WithVisual() {
  return (
    <div style={ex2Styles.page}>
      <IOSStatusBar/>
      <E2Header part="Part 3 · 含圖表對話" qNum={62} qTotal={100} time="92:14"/>

      {/* Compact audio */}
      <div style={{ margin: '4px 18px 12px', padding: '12px 14px', borderRadius: 18,
        background: `linear-gradient(135deg, ${P2.brandDeep}, #4A2810)`, color: '#FFF8E7',
        display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{ width: 38, height: 38, borderRadius: 12, background: 'rgba(255,248,231,0.15)',
          display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{Ic.headphones('#FFF8E7', 20)}</div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 12, fontWeight: 800 }}>Conversation 23 · 兩位同事</div>
          <Waveform progress={0.65} color={P2.brand} dim="rgba(255,248,231,0.2)" w={200} h={20} bars={36}/>
        </div>
        <div style={{ fontSize: 11, fontWeight: 700, color: P2.brand }}>0:42</div>
      </div>

      {/* Visual: schedule table */}
      <div style={{ margin: '0 18px 14px', padding: '14px 16px', borderRadius: 18, background: P2.surface, border: `1px solid ${P2.line}` }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
          <div style={{ fontSize: 12, fontWeight: 800, color: P2.brandDeep }}>📋 BOARD MEETING AGENDA</div>
          <div style={{ fontSize: 10, color: P2.ink3, fontWeight: 600 }}>Conference Room B</div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '60px 1fr 70px', gap: 8, fontSize: 12 }}>
          {[
            ['09:00', 'Welcome remarks', 'Tina C.'],
            ['09:15', 'Q3 financial review', 'David K.'],
            ['10:00', 'Marketing strategy', 'Maya T.', 'hl'],
            ['10:45', 'Coffee break', '—'],
            ['11:00', 'Product roadmap', 'Kevin L.'],
          ].map((r, i) => (
            <React.Fragment key={i}>
              <div style={{ fontFamily: 'ui-monospace, monospace', fontWeight: 700, color: r[3] === 'hl' ? P2.brandDeep : P2.ink2 }}>{r[0]}</div>
              <div style={{ fontWeight: r[3] === 'hl' ? 800 : 600, color: P2.ink,
                background: r[3] === 'hl' ? '#FFF2A8' : 'transparent',
                padding: r[3] === 'hl' ? '2px 6px' : 0, borderRadius: 4 }}>{r[1]}</div>
              <div style={{ fontSize: 11, color: P2.ink3, fontWeight: 600 }}>{r[2]}</div>
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Question */}
      <div style={{ padding: '0 22px 8px' }}>
        <div style={{ fontSize: 11, color: P2.brandDeep, fontWeight: 800 }}>Q 62 · 看圖題</div>
        <div style={{ fontSize: 14, fontWeight: 700, color: P2.ink, marginTop: 2, lineHeight: 1.45 }}>
          Look at the graphic. Who will the woman most likely meet first?
        </div>
      </div>
      <div style={{ padding: '0 18px', display: 'grid', gap: 7 }}>
        {[
          { k: 'A', en: 'Tina C.' },
          { k: 'B', en: 'David K.' },
          { k: 'C', en: 'Maya T.', selected: true },
          { k: 'D', en: 'Kevin L.' },
        ].map((c) => (
          <div key={c.k} style={{ padding: '11px 14px', borderRadius: 12,
            background: c.selected ? P2.brand : P2.surface,
            border: `1.5px solid ${c.selected ? P2.brandDeep : P2.line}`,
            display: 'flex', alignItems: 'center', gap: 10, color: c.selected ? '#fff' : P2.ink }}>
            <div style={{ width: 24, height: 24, borderRadius: 8, fontSize: 11, fontWeight: 800,
              background: c.selected ? 'rgba(255,255,255,0.22)' : P2.brandSoft,
              color: c.selected ? '#fff' : P2.brandDeep,
              display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{c.k}</div>
            <div style={{ fontSize: 13, flex: 1, fontWeight: 600 }}>{c.en}</div>
          </div>
        ))}
      </div>

      <div style={{ position: 'absolute', bottom: 24, left: 18, right: 18, display: 'flex', gap: 10 }}>
        <button style={{ width: 56, height: 52, borderRadius: 16, border: `1.5px solid ${P2.line}`, background: P2.surface, fontSize: 13, color: P2.ink2, fontWeight: 700 }}>🚩</button>
        <button style={{ flex: 1, padding: '14px', borderRadius: 16, border: 'none',
          background: `linear-gradient(180deg, ${P2.brand}, ${P2.brandDeep})`, color: '#fff', fontSize: 15, fontWeight: 800,
          boxShadow: '0 8px 20px rgba(230,140,30,0.4), inset 0 -3px 0 rgba(0,0,0,0.15)' }}>下一題 →</button>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Part 4 — Talk / Announcement (long monologue)
// ─────────────────────────────────────────────────────────────
function APart4Talk() {
  return (
    <div style={ex2Styles.page}>
      <IOSStatusBar/>
      <E2Header part="Part 4 · Short Talks" qNum={89} qTotal={100} time="78:32"/>

      {/* Announcement player */}
      <div style={{ margin: '4px 18px 12px', padding: '16px', borderRadius: 22,
        background: `linear-gradient(135deg, ${P2.brandDeep}, #4A2810)`, color: '#FFF8E7' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
          <div style={{ width: 44, height: 44, borderRadius: 14, background: 'rgba(255,248,231,0.15)',
            display: 'flex', alignItems: 'center', justifyContent: 'center' }}>📢</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 13, fontWeight: 800 }}>Airport Announcement</div>
            <div style={{ fontSize: 11, opacity: 0.7 }}>1 speaker · 0:48 · 涵蓋題 89-91</div>
          </div>
          <div style={{ padding: '5px 9px', borderRadius: 9, background: 'rgba(255,255,255,0.1)',
            fontSize: 11, color: P2.brand, fontWeight: 800 }}>1.0×</div>
        </div>
        <Waveform progress={0.78} color={P2.brand} dim="rgba(255,248,231,0.2)" w={324} h={36}/>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 16, marginTop: 10 }}>
          <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'rgba(255,255,255,0.1)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, fontWeight: 700, color: '#FFF8E7' }}>−5</div>
          <div style={{ width: 44, height: 44, borderRadius: '50%', background: P2.brand,
            display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 12px rgba(230,140,30,0.5)' }}>
            {Ic.pause('#fff', 18)}
          </div>
          <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'rgba(255,255,255,0.1)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, fontWeight: 700, color: '#FFF8E7' }}>+5</div>
        </div>
      </div>

      {/* Question set indicator */}
      <div style={{ padding: '0 22px 8px', display: 'flex', gap: 6, alignItems: 'center' }}>
        <span style={{ fontSize: 11, color: P2.ink3, fontWeight: 700 }}>本題組:</span>
        {[89, 90, 91].map((q) => (
          <div key={q} style={{ padding: '3px 9px', borderRadius: 999, fontSize: 11, fontWeight: 800,
            background: q === 89 ? P2.brand : P2.brandSoft,
            color: q === 89 ? '#fff' : P2.brandDeep }}>Q{q}</div>
        ))}
      </div>

      {/* Q & options */}
      <div style={{ padding: '0 22px 10px' }}>
        <div style={{ fontSize: 15, fontWeight: 700, color: P2.ink, lineHeight: 1.45 }}>
          Where is the announcement most likely being made?
        </div>
      </div>
      <div style={{ padding: '0 18px', display: 'grid', gap: 8 }}>
        {[
          { k: 'A', en: 'At a train station' },
          { k: 'B', en: 'On an airplane' },
          { k: 'C', en: 'At a boarding gate', selected: true },
          { k: 'D', en: 'In a hotel lobby' },
        ].map((c) => (
          <div key={c.k} style={{ padding: '13px 14px', borderRadius: 14,
            background: c.selected ? P2.brand : P2.surface,
            border: `1.5px solid ${c.selected ? P2.brandDeep : P2.line}`,
            display: 'flex', alignItems: 'center', gap: 12, color: c.selected ? '#fff' : P2.ink }}>
            <div style={{ width: 28, height: 28, borderRadius: 9,
              background: c.selected ? 'rgba(255,255,255,0.22)' : P2.brandSoft,
              color: c.selected ? '#fff' : P2.brandDeep,
              display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 12 }}>{c.k}</div>
            <div style={{ fontSize: 14, fontWeight: 600, flex: 1 }}>{c.en}</div>
          </div>
        ))}
      </div>

      {/* Note hint */}
      <div style={{ margin: '12px 18px 0', padding: '10px 12px', borderRadius: 12,
        background: '#FBF1D8', display: 'flex', alignItems: 'center', gap: 8 }}>
        <span style={{ fontSize: 13 }}>💡</span>
        <div style={{ fontSize: 11, color: P2.brandDeep, fontWeight: 700, flex: 1, lineHeight: 1.4 }}>
          這段音檔將播放 1 次,聽完後依序回答 Q 89、90、91
        </div>
      </div>

      <div style={{ position: 'absolute', bottom: 24, left: 18, right: 18, display: 'flex', gap: 10 }}>
        <button style={{ width: 56, height: 56, borderRadius: 18, border: `1.5px solid ${P2.line}`, background: P2.surface, fontSize: 13, color: P2.ink2, fontWeight: 700 }}>🚩</button>
        <button style={{ flex: 1, padding: '16px', borderRadius: 18, border: 'none',
          background: `linear-gradient(180deg, ${P2.brand}, ${P2.brandDeep})`, color: '#fff', fontSize: 16, fontWeight: 800,
          boxShadow: '0 8px 20px rgba(230,140,30,0.4), inset 0 -3px 0 rgba(0,0,0,0.15)' }}>Q 90 →</button>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Part 5 · Verb Tense
// ─────────────────────────────────────────────────────────────
function APart5VerbTense() {
  return (
    <div style={ex2Styles.page}>
      <IOSStatusBar/>
      <E2Header part="Part 5 · Verb Tense" qNum={115} qTotal={200} time="62:50"/>

      <div style={{ padding: '0 18px 14px' }}>
        <div style={{ display: 'flex', gap: 3 }}>
          {Array.from({ length: 30 }).map((_, i) => (
            <div key={i} style={{ flex: 1, height: 4, borderRadius: 1,
              background: i < 15 ? P2.brand : i === 15 ? P2.brandDeep : P2.brandSoft }}/>
          ))}
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 4, fontSize: 10, color: P2.ink3, fontWeight: 700 }}>
          <span>Part 5: 第 16 / 30 題</span><span>剩 15 題</span>
        </div>
      </div>

      <div style={{ margin: '0 18px 16px', padding: '22px', borderRadius: 24,
        background: P2.surface, border: `1px solid ${P2.line}` }}>
        <div style={{ fontSize: 11, color: P2.brandDeep, fontWeight: 800, letterSpacing: 1, background: P2.brandSoft,
          padding: '4px 10px', borderRadius: 999, display: 'inline-block', marginBottom: 12 }}>
          📝 文法 · 動詞時態
        </div>
        <div style={{ fontSize: 17, lineHeight: 1.65, color: P2.ink, fontWeight: 500 }}>
          By the time the auditor arrives next month, the accounting team{' '}
          <span style={{ color: P2.brandDeep, fontWeight: 800, padding: '0 4px' }}>______</span>
          {' '}all the quarterly reports.
        </div>
        <div style={{ marginTop: 14, padding: 10, borderRadius: 10, background: '#FBF1D8',
          fontSize: 11, color: P2.brandDeep, fontWeight: 600, lineHeight: 1.4 }}>
          🔍 關鍵字: <b>By the time ... arrives</b> (未來時間點)
        </div>
      </div>

      <div style={{ padding: '4px 22px 10px', fontSize: 12, fontWeight: 700, color: P2.ink2, letterSpacing: 1, textTransform: 'uppercase' }}>
        選出正確的動詞時態
      </div>
      <div style={{ padding: '0 18px', display: 'grid', gap: 8 }}>
        {[
          { k: 'A', en: 'has finished' },
          { k: 'B', en: 'will have finished', selected: true },
          { k: 'C', en: 'finished' },
          { k: 'D', en: 'is finishing' },
        ].map((c) => (
          <div key={c.k} style={{ padding: '14px 16px', borderRadius: 14,
            background: c.selected ? P2.brand : P2.surface,
            border: `1.5px solid ${c.selected ? P2.brandDeep : P2.line}`,
            display: 'flex', alignItems: 'center', gap: 14, color: c.selected ? '#fff' : P2.ink }}>
            <div style={{ width: 30, height: 30, borderRadius: 10,
              background: c.selected ? 'rgba(255,255,255,0.22)' : P2.brandSoft,
              color: c.selected ? '#fff' : P2.brandDeep,
              display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 13 }}>{c.k}</div>
            <div style={{ flex: 1, fontSize: 15, fontWeight: 700, fontFamily: P2.display, letterSpacing: -0.2 }}>{c.en}</div>
          </div>
        ))}
      </div>

      <div style={{ position: 'absolute', bottom: 24, left: 18, right: 18, display: 'flex', gap: 10 }}>
        <button style={{ width: 56, height: 56, borderRadius: 18, border: `1.5px solid ${P2.line}`, background: P2.surface, fontSize: 13, color: P2.ink2, fontWeight: 700 }}>🚩</button>
        <button style={{ flex: 1, padding: '16px', borderRadius: 18, border: 'none',
          background: `linear-gradient(180deg, ${P2.brand}, ${P2.brandDeep})`, color: '#fff', fontSize: 16, fontWeight: 800,
          boxShadow: '0 8px 20px rgba(230,140,30,0.4), inset 0 -3px 0 rgba(0,0,0,0.15)' }}>下一題 →</button>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Part 5 · Vocabulary (word choice)
// ─────────────────────────────────────────────────────────────
function APart5Vocab() {
  return (
    <div style={ex2Styles.page}>
      <IOSStatusBar/>
      <E2Header part="Part 5 · Vocabulary" qNum={124} qTotal={200} time="58:12"/>

      <div style={{ padding: '0 18px 14px' }}>
        <div style={{ display: 'flex', gap: 3 }}>
          {Array.from({ length: 30 }).map((_, i) => (
            <div key={i} style={{ flex: 1, height: 4, borderRadius: 1,
              background: i < 24 ? P2.brand : i === 24 ? P2.brandDeep : P2.brandSoft }}/>
          ))}
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 4, fontSize: 10, color: P2.ink3, fontWeight: 700 }}>
          <span>Part 5: 第 25 / 30 題</span><span>剩 6 題</span>
        </div>
      </div>

      <div style={{ margin: '0 18px 16px', padding: '22px', borderRadius: 24,
        background: P2.surface, border: `1px solid ${P2.line}` }}>
        <div style={{ fontSize: 11, color: P2.brandDeep, fontWeight: 800, letterSpacing: 1, background: P2.brandSoft,
          padding: '4px 10px', borderRadius: 999, display: 'inline-block', marginBottom: 12 }}>
          📚 詞彙 · 商務用字
        </div>
        <div style={{ fontSize: 17, lineHeight: 1.65, color: P2.ink, fontWeight: 500 }}>
          The CEO emphasized that any deviation from the established protocol must be{' '}
          <span style={{ color: P2.brandDeep, fontWeight: 800, padding: '0 4px' }}>______</span>
          {' '}by the compliance department in writing.
        </div>
      </div>

      <div style={{ padding: '4px 22px 10px', fontSize: 12, fontWeight: 700, color: P2.ink2, letterSpacing: 1, textTransform: 'uppercase' }}>
        選出最適合的字
      </div>
      <div style={{ padding: '0 18px', display: 'grid', gap: 8 }}>
        {[
          { k: 'A', en: 'authorized', tw: '授權的', selected: true },
          { k: 'B', en: 'authorize', tw: '授權 (v.)' },
          { k: 'C', en: 'authorization', tw: '授權 (n.)' },
          { k: 'D', en: 'authoritative', tw: '權威的' },
        ].map((c) => (
          <div key={c.k} style={{ padding: '12px 14px', borderRadius: 14,
            background: c.selected ? P2.brand : P2.surface,
            border: `1.5px solid ${c.selected ? P2.brandDeep : P2.line}`,
            display: 'flex', alignItems: 'center', gap: 14, color: c.selected ? '#fff' : P2.ink }}>
            <div style={{ width: 30, height: 30, borderRadius: 10,
              background: c.selected ? 'rgba(255,255,255,0.22)' : P2.brandSoft,
              color: c.selected ? '#fff' : P2.brandDeep,
              display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 13 }}>{c.k}</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 15, fontWeight: 700, fontFamily: P2.display, letterSpacing: -0.2 }}>{c.en}</div>
              <div style={{ fontSize: 11, opacity: 0.75, marginTop: 2 }}>{c.tw}</div>
            </div>
          </div>
        ))}
      </div>

      <div style={{ position: 'absolute', bottom: 24, left: 18, right: 18, display: 'flex', gap: 10 }}>
        <button style={{ width: 56, height: 56, borderRadius: 18, border: `1.5px solid ${P2.line}`, background: P2.surface, fontSize: 13, color: P2.ink2, fontWeight: 700 }}>🚩</button>
        <button style={{ flex: 1, padding: '16px', borderRadius: 18, border: 'none',
          background: `linear-gradient(180deg, ${P2.brand}, ${P2.brandDeep})`, color: '#fff', fontSize: 16, fontWeight: 800,
          boxShadow: '0 8px 20px rgba(230,140,30,0.4), inset 0 -3px 0 rgba(0,0,0,0.15)' }}>下一題 →</button>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Part 7 — Single passage (advertisement)
// ─────────────────────────────────────────────────────────────
function APart7Single() {
  return (
    <div style={ex2Styles.page}>
      <IOSStatusBar/>
      <E2Header part="Part 7 · Single Passage" qNum={158} qTotal={200} time="38:24"/>

      <div style={{ padding: '0 18px 10px', display: 'flex', gap: 6 }}>
        <div style={{ padding: '8px 14px', borderRadius: 12, fontSize: 12, fontWeight: 700,
          background: P2.ink, color: '#FFF8E7', border: `1px solid ${P2.ink}` }}>📢 Advertisement</div>
        <div style={{ padding: '8px 14px', borderRadius: 12, fontSize: 12, fontWeight: 700,
          background: P2.surface, color: P2.ink2, border: `1px solid ${P2.line}` }}>❓ Questions</div>
        <div style={{ flex: 1 }}/>
        <div style={{ padding: '8px 12px', borderRadius: 12, background: P2.surface, border: `1px solid ${P2.line}`, fontSize: 12, color: P2.ink2, fontWeight: 700 }}>Aa</div>
      </div>

      <div style={{ margin: '0 18px 12px', padding: '18px', borderRadius: 18, background: P2.surface,
        border: `1px solid ${P2.line}`, maxHeight: 270, overflow: 'auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
          <span style={{ fontSize: 11, fontWeight: 700, color: P2.brandDeep, background: P2.brandSoft,
            padding: '4px 10px', borderRadius: 999 }}>📢 ADVERTISEMENT</span>
          <span style={{ fontSize: 10, color: P2.ink3, fontWeight: 600 }}>180 words · ~ 90 sec</span>
        </div>
        <div style={{ fontSize: 16, fontWeight: 800, color: P2.ink, fontFamily: P2.display, marginBottom: 4 }}>
          GRAND OPENING — Maple Grove Conference Center
        </div>
        <div style={{ fontSize: 12, color: P2.brandDeep, fontWeight: 700, marginBottom: 12 }}>Now booking events for Spring 2025</div>
        <div style={{ fontSize: 13, lineHeight: 1.7, color: P2.ink }}>
          After 18 months of construction, Maple Grove proudly opens its doors with{' '}
          <mark style={{ background: '#FFF2A8', padding: '0 3px', borderRadius: 3 }}>12 versatile meeting rooms</mark>
          , a 400-seat auditorium, and state-of-the-art audio-visual equipment included with every reservation.
          <br/><br/>
          <b>SPECIAL OPENING OFFER:</b> Book your event before <mark style={{ background: '#FFF2A8', padding: '0 3px', borderRadius: 3 }}>February 28</mark> and receive 20% off the venue rental,
          complimentary continental breakfast for up to 50 guests, and free on-site parking.
          <br/><br/>
          Located 5 minutes from Maple Grove Station, our facility is fully accessible and offers
          catering services in partnership with three award-winning local restaurants.
          <br/><br/>
          Reserve at <b>maplegrove-events.com</b> or call (555) 247-3300.
        </div>
      </div>

      <div style={{ padding: '0 22px 8px' }}>
        <div style={{ fontSize: 11, color: P2.brandDeep, fontWeight: 800 }}>Q 158 · 細節題</div>
        <div style={{ fontSize: 14, fontWeight: 700, color: P2.ink, marginTop: 2 }}>What is NOT included in the opening offer?</div>
      </div>
      <div style={{ padding: '0 18px', display: 'grid', gap: 6 }}>
        {[
          { k: 'A', en: '20% off venue rental' },
          { k: 'B', en: 'Free breakfast for up to 50' },
          { k: 'C', en: 'On-site parking' },
          { k: 'D', en: 'Free catering service', selected: true },
        ].map((c) => (
          <div key={c.k} style={{ padding: '10px 12px', borderRadius: 12,
            background: c.selected ? P2.brand : P2.surface,
            border: `1.5px solid ${c.selected ? P2.brandDeep : P2.line}`,
            display: 'flex', alignItems: 'center', gap: 10, color: c.selected ? '#fff' : P2.ink }}>
            <div style={{ width: 22, height: 22, borderRadius: 7, fontSize: 11, fontWeight: 800,
              background: c.selected ? 'rgba(255,255,255,0.22)' : P2.brandSoft,
              color: c.selected ? '#fff' : P2.brandDeep,
              display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{c.k}</div>
            <div style={{ fontSize: 13, flex: 1, fontWeight: 600 }}>{c.en}</div>
          </div>
        ))}
      </div>

      <div style={{ position: 'absolute', bottom: 24, left: 18, right: 18, display: 'flex', gap: 10 }}>
        <button style={{ width: 56, height: 52, borderRadius: 16, border: `1.5px solid ${P2.line}`, background: P2.surface, fontSize: 12, color: P2.ink2, fontWeight: 700 }}>← 上題</button>
        <button style={{ flex: 1, padding: '14px', borderRadius: 16, border: 'none',
          background: `linear-gradient(180deg, ${P2.brand}, ${P2.brandDeep})`, color: '#fff', fontSize: 15, fontWeight: 800,
          boxShadow: '0 8px 20px rgba(230,140,30,0.4), inset 0 -3px 0 rgba(0,0,0,0.15)' }}>下一題 →</button>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Part 7 — Triple Passages (with chart)
// ─────────────────────────────────────────────────────────────
function APart7Triple() {
  return (
    <div style={ex2Styles.page}>
      <IOSStatusBar/>
      <E2Header part="Part 7 · Triple Passages" qNum={196} qTotal={200} time="08:42" danger/>

      <div style={{ padding: '0 18px 10px', display: 'flex', gap: 5, overflowX: 'auto' }}>
        {['📰 Article', '📊 Chart', '📧 Email'].map((t, i) => (
          <div key={i} style={{ padding: '7px 11px', borderRadius: 10, fontSize: 11, fontWeight: 700, whiteSpace: 'nowrap',
            background: i === 1 ? P2.ink : P2.surface, color: i === 1 ? '#FFF8E7' : P2.ink2,
            border: `1px solid ${i === 1 ? P2.ink : P2.line}` }}>{t}</div>
        ))}
        <div style={{ flex: 1 }}/>
        <div style={{ padding: '7px 10px', borderRadius: 10, background: P2.surface, border: `1px solid ${P2.line}`,
          fontSize: 10, color: P2.ink2, fontWeight: 700 }}>2 / 3</div>
      </div>

      {/* Chart passage */}
      <div style={{ margin: '0 18px 12px', padding: '16px', borderRadius: 18, background: P2.surface,
        border: `1px solid ${P2.line}`, maxHeight: 280, overflow: 'auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12 }}>
          <span style={{ fontSize: 10, fontWeight: 800, color: P2.brandDeep, background: P2.brandSoft,
            padding: '3px 8px', borderRadius: 999 }}>📊 Passage 2 of 3</span>
          <span style={{ fontSize: 10, color: P2.ink3, fontWeight: 600 }}>Q3 SALES REPORT</span>
        </div>
        <div style={{ fontSize: 13, fontWeight: 700, color: P2.ink, marginBottom: 12 }}>
          Northeast Region · Top 4 Products (Q3 2024)
        </div>
        {/* Bar chart */}
        <div style={{ display: 'grid', gap: 8 }}>
          {[
            { name: 'CloudSync Pro', val: 142, max: 160 },
            { name: 'DataGuard Suite', val: 118, max: 160, hl: true },
            { name: 'TeamFlow Lite', val: 95, max: 160 },
            { name: 'SecureVault', val: 68, max: 160 },
          ].map((b, i) => (
            <div key={i} style={{ display: 'grid', gridTemplateColumns: '110px 1fr 50px', gap: 8, alignItems: 'center' }}>
              <div style={{ fontSize: 12, fontWeight: b.hl ? 800 : 600, color: P2.ink }}>{b.name}</div>
              <div style={{ height: 18, borderRadius: 4, background: 'rgba(60,30,10,0.05)', overflow: 'hidden', position: 'relative' }}>
                <div style={{ width: `${(b.val/b.max)*100}%`, height: '100%',
                  background: b.hl ? P2.brand : 'rgba(230,140,30,0.5)' }}/>
                {b.hl && <mark style={{ position: 'absolute', top: -2, left: '-2px', right: '-2px', bottom: -2,
                  border: `2px solid ${P2.brandDeep}`, borderRadius: 6, pointerEvents: 'none', background: 'transparent' }}/>}
              </div>
              <div style={{ fontSize: 12, fontWeight: 800, color: P2.ink, textAlign: 'right', fontFamily: 'ui-monospace, monospace' }}>${b.val}K</div>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 12, padding: 10, borderRadius: 10, background: '#FBF1D8' }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: P2.brandDeep, marginBottom: 4 }}>📈 KEY INSIGHTS</div>
          <div style={{ fontSize: 12, color: P2.ink2, lineHeight: 1.5 }}>
            CloudSync Pro retained top spot. <b>DataGuard Suite climbed 28%</b> due to new compliance regulations.
          </div>
        </div>
      </div>

      <div style={{ padding: '0 22px 8px' }}>
        <div style={{ fontSize: 11, color: P2.brandDeep, fontWeight: 800 }}>Q 196 · 跨文章整合題</div>
        <div style={{ fontSize: 13, fontWeight: 700, color: P2.ink, marginTop: 2, lineHeight: 1.4 }}>
          Which product is most likely benefiting from the regulation Mr. Chen mentioned?
        </div>
      </div>
      <div style={{ padding: '0 18px', display: 'grid', gap: 5 }}>
        {[
          { k: 'A', en: 'CloudSync Pro' },
          { k: 'B', en: 'DataGuard Suite', selected: true },
          { k: 'C', en: 'TeamFlow Lite' },
          { k: 'D', en: 'SecureVault' },
        ].map((c) => (
          <div key={c.k} style={{ padding: '9px 12px', borderRadius: 11,
            background: c.selected ? P2.brand : P2.surface,
            border: `1.5px solid ${c.selected ? P2.brandDeep : P2.line}`,
            display: 'flex', alignItems: 'center', gap: 8, color: c.selected ? '#fff' : P2.ink }}>
            <div style={{ width: 20, height: 20, borderRadius: 6, fontSize: 10, fontWeight: 800,
              background: c.selected ? 'rgba(255,255,255,0.22)' : P2.brandSoft,
              color: c.selected ? '#fff' : P2.brandDeep,
              display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{c.k}</div>
            <div style={{ fontSize: 12, flex: 1, fontWeight: 600 }}>{c.en}</div>
          </div>
        ))}
      </div>

      <div style={{ position: 'absolute', bottom: 24, left: 18, right: 18, display: 'flex', gap: 10 }}>
        <button style={{ width: 56, height: 52, borderRadius: 16, border: `1.5px solid ${P2.line}`, background: P2.surface, fontSize: 12, color: P2.ink2, fontWeight: 700 }}>← 上題</button>
        <button style={{ flex: 1, padding: '14px', borderRadius: 16, border: 'none',
          background: `linear-gradient(180deg, ${P2.brand}, ${P2.brandDeep})`, color: '#fff', fontSize: 15, fontWeight: 800,
          boxShadow: '0 8px 20px rgba(230,140,30,0.4), inset 0 -3px 0 rgba(0,0,0,0.15)' }}>Q 197 →</button>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Answer Sheet — review grid of all 200 questions
// ─────────────────────────────────────────────────────────────
function AAnswerSheet() {
  // Generate 200 answer states
  const rand = (s) => {
    let x = s; x = (x * 9301 + 49297) % 233280; return x / 233280;
  };
  const items = Array.from({ length: 200 }, (_, i) => {
    const r = rand(i + 7);
    let state;
    if (i >= 178) state = 'unanswered';
    else if (r < 0.13) state = 'flagged';
    else if (r < 0.2) state = 'unanswered';
    else state = 'answered';
    const ans = ['A', 'B', 'C', 'D'][Math.floor(rand(i + 31) * 4)];
    return { i: i + 1, state, ans };
  });
  const stats = {
    answered: items.filter(x => x.state === 'answered').length,
    flagged: items.filter(x => x.state === 'flagged').length,
    blank: items.filter(x => x.state === 'unanswered').length,
  };

  return (
    <div style={ex2Styles.page}>
      <IOSStatusBar/>
      <div style={{ padding: '10px 18px 14px', display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{ width: 38, height: 38, borderRadius: 12, background: P2.surface, border: `1px solid ${P2.line}`,
          display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>×</div>
        <div style={{ flex: 1, textAlign: 'center' }}>
          <div style={{ fontSize: 11, color: P2.ink3, fontWeight: 700 }}>答題卡 · ANSWER SHEET</div>
          <div style={{ fontSize: 14, color: P2.ink, fontWeight: 800 }}>Test 24 · 模擬考</div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 4, padding: '6px 10px', borderRadius: 999,
          background: '#FFE3D6', color: '#C4441C', fontSize: 12, fontWeight: 800 }}>⏱ 04:18</div>
      </div>

      {/* Stats */}
      <div style={{ margin: '0 18px 14px', padding: '12px 14px', borderRadius: 16,
        background: P2.surface, border: `1px solid ${P2.line}`,
        display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 6 }}>
        {[
          { l: '已作答', v: stats.answered, c: P2.success, bg: '#E6F5EA' },
          { l: '已標記', v: stats.flagged, c: P2.warn, bg: '#FEF3C7' },
          { l: '未作答', v: stats.blank, c: P2.danger, bg: '#FCEDED' },
        ].map((s, i) => (
          <div key={i} style={{ padding: '8px', borderRadius: 12, background: s.bg, textAlign: 'center' }}>
            <div style={{ fontSize: 20, fontWeight: 800, fontFamily: P2.display, color: s.c }}>{s.v}</div>
            <div style={{ fontSize: 11, color: P2.ink2, fontWeight: 700 }}>{s.l}</div>
          </div>
        ))}
      </div>

      {/* Part section tabs */}
      <div style={{ padding: '0 18px 8px', display: 'flex', gap: 5, overflowX: 'auto' }}>
        {[
          { l: 'P1 1-6', start: 1, end: 6 },
          { l: 'P2 7-31', start: 7, end: 31 },
          { l: 'P3 32-70', start: 32, end: 70 },
          { l: 'P4 71-100', start: 71, end: 100 },
          { l: 'P5 101-130', start: 101, end: 130 },
          { l: 'P6 131-146', start: 131, end: 146, hl: true },
          { l: 'P7 147-200', start: 147, end: 200 },
        ].map((p, i) => (
          <div key={i} style={{ padding: '6px 10px', borderRadius: 999, fontSize: 10, fontWeight: 800, whiteSpace: 'nowrap',
            background: p.hl ? P2.brand : P2.surface, color: p.hl ? '#fff' : P2.ink2,
            border: `1px solid ${p.hl ? P2.brandDeep : P2.line}` }}>{p.l}</div>
        ))}
      </div>

      {/* Grid */}
      <div style={{ padding: '0 18px 100px' }}>
        {[
          { name: 'Part 5 · Incomplete Sentences', range: [101, 130] },
          { name: 'Part 6 · Text Completion', range: [131, 146] },
          { name: 'Part 7 · Reading', range: [147, 200] },
        ].map((sec) => (
          <div key={sec.name} style={{ marginTop: 12 }}>
            <div style={{ fontSize: 12, fontWeight: 800, color: P2.ink2, marginBottom: 6, padding: '0 2px' }}>{sec.name}</div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(8, 1fr)', gap: 4 }}>
              {items.slice(sec.range[0] - 1, sec.range[1]).map((it) => {
                const bg = it.state === 'flagged' ? '#FEF3C7'
                  : it.state === 'unanswered' ? P2.bg
                  : P2.brand;
                const color = it.state === 'flagged' ? '#92400E'
                  : it.state === 'unanswered' ? P2.ink3
                  : '#fff';
                const border = it.state === 'flagged' ? '#FDE68A'
                  : it.state === 'unanswered' ? P2.line
                  : P2.brandDeep;
                return (
                  <div key={it.i} style={{ position: 'relative', aspectRatio: '1', borderRadius: 8,
                    background: bg, border: `1.5px solid ${border}`,
                    display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                    fontSize: 9, fontWeight: 800, color: color, fontFamily: 'ui-monospace, monospace' }}>
                    <div style={{ fontSize: 9, lineHeight: 1, opacity: 0.85 }}>{it.i}</div>
                    {it.state === 'answered' && <div style={{ fontSize: 11, fontWeight: 800, fontFamily: P2.display, marginTop: 1 }}>{it.ans}</div>}
                    {it.state === 'flagged' && <div style={{ fontSize: 9, marginTop: 1 }}>🚩</div>}
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <div style={{ position: 'absolute', bottom: 24, left: 18, right: 18, display: 'flex', gap: 10 }}>
        <button style={{ flex: 1, padding: '14px', borderRadius: 16, border: `1.5px solid ${P2.line}`, background: P2.surface, color: P2.ink, fontSize: 14, fontWeight: 800 }}>
          返回作答
        </button>
        <button style={{ flex: 1, padding: '14px', borderRadius: 16, border: 'none',
          background: P2.danger, color: '#fff', fontSize: 14, fontWeight: 800,
          boxShadow: '0 6px 16px rgba(220,38,38,0.35)' }}>提前交卷</button>
      </div>
    </div>
  );
}

Object.assign(window, {
  APart3WithVisual, APart4Talk, APart5VerbTense, APart5Vocab,
  APart7Single, APart7Triple, AAnswerSheet,
});
