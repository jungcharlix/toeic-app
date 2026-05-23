// Style A — Amber Warmth: chosen aesthetic
// Warm cream + amber + deep brown ink. Soft, premium, paper-textured feel.
// 9 screens: Dashboard, Vocab, Listening, Reading, Mock Result, Mistakes, Plan, Profile, Login

const P = window.PaletteA;

// ─────────────────────────────────────────────────────────────
// Shared widgets
// ─────────────────────────────────────────────────────────────
const aStyles = {
  font: { fontFamily: P.font, color: P.ink },
  page: { minHeight: '100%', background: P.bg, fontFamily: P.font, color: P.ink },
};

function ATopBar({ title, sub, right }) {
  return (
    <div style={{ padding: '60px 22px 14px', display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
      <div>
        {sub && <div style={{ fontSize: 13, color: P.ink2, fontWeight: 600, letterSpacing: 1, textTransform: 'uppercase', marginBottom: 4 }}>{sub}</div>}
        <div style={{ fontSize: 28, fontWeight: 800, fontFamily: P.display, letterSpacing: -0.5, color: P.ink }}>{title}</div>
      </div>
      {right}
    </div>
  );
}

function APill({ icon, label, color = P.brand }) {
  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '6px 12px', borderRadius: 999,
      background: 'rgba(255,255,255,0.7)', border: `1.5px solid ${P.line}`, color: P.ink, fontSize: 13, fontWeight: 700 }}>
      {icon}{label}
    </div>
  );
}

function ABottomTab({ active }) {
  const items = [
    { k: 'home', icon: Ic.home, label: '首頁' },
    { k: 'study', icon: Ic.book, label: '學習' },
    { k: 'plan', icon: Ic.calendar, label: '計畫' },
    { k: 'me', icon: Ic.user, label: '我' },
  ];
  return (
    <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '8px 10px 28px',
      background: 'rgba(255, 248, 231, 0.92)', backdropFilter: 'blur(20px)',
      borderTop: `1px solid ${P.line}`, display: 'flex', justifyContent: 'space-around' }}>
      {items.map((it) => {
        const on = it.k === active;
        return (
          <div key={it.k} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, padding: '6px 10px', borderRadius: 14,
            background: on ? P.brandSoft : 'transparent' }}>
            {it.icon(on ? P.brandDeep : P.ink3, 22)}
            <div style={{ fontSize: 11, fontWeight: 700, color: on ? P.brandDeep : P.ink3 }}>{it.label}</div>
          </div>
        );
      })}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// 1. Dashboard
// ─────────────────────────────────────────────────────────────
function ADashboard() {
  const u = MOCK.user;
  const goalPct = (u.currentScore - 400) / (u.goal - 400);
  return (
    <div style={aStyles.page}>
      {/* Status bar */}
      <IOSStatusBar />

      {/* Hero greeting */}
      <div style={{ padding: '8px 22px 12px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ width: 44, height: 44, borderRadius: 14, background: `linear-gradient(135deg, ${P.brand}, ${P.brandDeep})`,
            display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 800, fontSize: 18,
            boxShadow: '0 6px 14px rgba(230,140,30,0.32)' }}>T</div>
          <div>
            <div style={{ fontSize: 12, color: P.ink2, fontWeight: 600 }}>早安, Tina 👋</div>
            <div style={{ fontSize: 16, fontWeight: 800, color: P.ink }}>Lv.{u.level} · {u.xp}/{u.xpToNext} XP</div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <APill icon={Ic.fire('#F2602C', 14)} label={u.streak} />
          <APill icon={Ic.gem('#06B6D4')} label={u.gems} />
        </div>
      </div>

      {/* Goal hero card */}
      <div style={{ margin: '8px 18px 16px', padding: '20px 22px 22px', borderRadius: 28,
        background: `linear-gradient(135deg, #2A1F0F 0%, #4A3520 100%)`, color: '#FFF8E7', position: 'relative', overflow: 'hidden' }}>
        {/* deco rings */}
        <svg width="200" height="200" viewBox="0 0 200 200" style={{ position: 'absolute', right: -50, top: -50, opacity: 0.18 }}>
          <circle cx="100" cy="100" r="90" stroke={P.brand} strokeWidth="1" fill="none"/>
          <circle cx="100" cy="100" r="60" stroke={P.brand} strokeWidth="1" fill="none"/>
          <circle cx="100" cy="100" r="30" stroke={P.brand} strokeWidth="1" fill="none"/>
        </svg>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'relative' }}>
          <div>
            <div style={{ fontSize: 11, color: P.brandSoft, fontWeight: 700, letterSpacing: 1, textTransform: 'uppercase' }}>距離目標</div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, marginTop: 6 }}>
              <div style={{ fontSize: 44, fontWeight: 800, fontFamily: P.display, lineHeight: 1, color: '#FFF8E7' }}>{u.goal - u.currentScore}</div>
              <div style={{ fontSize: 13, color: P.brand, fontWeight: 600 }}>分</div>
            </div>
            <div style={{ fontSize: 12, color: 'rgba(255,248,231,0.6)', marginTop: 4 }}>預估 38 天達標 · 850 分</div>
          </div>
          <Ring size={92} stroke={9} value={goalPct} color={P.brand} track="rgba(230,140,30,0.18)">
            <div style={{ fontSize: 19, fontWeight: 800, color: '#fff', fontFamily: P.display }}>{u.currentScore}</div>
            <div style={{ fontSize: 10, color: P.brandSoft }}>目前</div>
          </Ring>
        </div>
        {/* Progress mini */}
        <div style={{ marginTop: 16, display: 'flex', alignItems: 'center', gap: 10, position: 'relative' }}>
          <div style={{ flex: 1, height: 6, borderRadius: 3, background: 'rgba(255,248,231,0.12)', overflow: 'hidden' }}>
            <div style={{ width: `${goalPct*100}%`, height: '100%', background: `linear-gradient(90deg, ${P.brand}, #FFD86B)` }}/>
          </div>
          <div style={{ fontSize: 12, color: P.brandSoft, fontWeight: 700 }}>{Math.round(goalPct*100)}%</div>
        </div>
      </div>

      {/* Today */}
      <div style={{ padding: '0 22px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
        <div style={{ fontSize: 18, fontWeight: 800, fontFamily: P.display, color: P.ink }}>今日任務</div>
        <div style={{ fontSize: 12, color: P.ink2, fontWeight: 600 }}>2/4 完成</div>
      </div>
      <div style={{ padding: '0 18px 12px', display: 'grid', gap: 10 }}>
        {MOCK.todayTasks.map((t) => {
          const pct = t.done / t.target;
          const done = t.complete;
          return (
            <div key={t.id} style={{ background: P.surface, borderRadius: 18, padding: '14px 16px',
              border: `1px solid ${P.line}`, display: 'flex', alignItems: 'center', gap: 14,
              opacity: done ? 0.7 : 1 }}>
              <div style={{ width: 44, height: 44, borderRadius: 14,
                background: done ? P.success : P.brandSoft, color: done ? '#fff' : P.brandDeep,
                display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {done ? Ic.check('#fff', 22) : Ic[t.icon](P.brandDeep, 22)}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                  <div style={{ fontSize: 15, fontWeight: 700, color: P.ink, textDecoration: done ? 'line-through' : 'none' }}>{t.name}</div>
                  <div style={{ fontSize: 12, color: P.ink2, fontWeight: 700, fontVariantNumeric: 'tabular-nums' }}>{t.done}/{t.target}</div>
                </div>
                <div style={{ height: 5, borderRadius: 3, background: P.brandSoft, overflow: 'hidden' }}>
                  <div style={{ width: `${pct*100}%`, height: '100%', background: done ? P.success : P.brand }}/>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 3, color: P.brandDeep, fontWeight: 800, fontSize: 12 }}>
                +{t.xp} XP
              </div>
            </div>
          );
        })}
      </div>

      {/* AI shortcut */}
      <div style={{ margin: '4px 18px 14px', padding: '14px 16px', borderRadius: 20,
        background: `linear-gradient(135deg, ${P.accent}, #4F1FB8)`, color: '#fff', display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{ width: 38, height: 38, borderRadius: 12, background: 'rgba(255,255,255,0.2)',
          display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{Ic.ai('#fff', 22)}</div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 14, fontWeight: 800 }}>AI 商務對話練習</div>
          <div style={{ fontSize: 11, opacity: 0.85 }}>今天試試「會議簡報」場景</div>
        </div>
        {Ic.arrowR('#fff', 20)}
      </div>

      {/* Weekly streak */}
      <div style={{ margin: '0 18px 100px', padding: '18px 18px 20px', background: P.surface, borderRadius: 22, border: `1px solid ${P.line}` }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
          <div style={{ fontSize: 15, fontWeight: 800, color: P.ink }}>本週學習</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 12, color: P.streak, fontWeight: 700 }}>
            {Ic.fire(P.streak, 14)} 連續 47 天
          </div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
          {MOCK.weeklyProgress.map((d) => {
            const h = Math.max(8, d.xp / 6);
            return (
              <div key={d.d} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
                <div style={{ width: 22, height: 80, display: 'flex', alignItems: 'flex-end' }}>
                  <div style={{ width: '100%', height: h, borderRadius: 6,
                    background: d.today ? `linear-gradient(180deg, ${P.brand}, ${P.brandDeep})` :
                      d.ok ? P.brandSoft : 'rgba(60,30,10,0.06)' }}/>
                </div>
                <div style={{ fontSize: 10, color: d.today ? P.brandDeep : P.ink3, fontWeight: 700 }}>{d.d}</div>
              </div>
            );
          })}
        </div>
      </div>

      <ABottomTab active="home"/>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// 2. Vocab Practice (flashcard + answer)
// ─────────────────────────────────────────────────────────────
function AVocab() {
  const v = MOCK.vocabCard;
  return (
    <div style={aStyles.page}>
      <IOSStatusBar/>
      {/* header */}
      <div style={{ padding: '10px 18px 16px', display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{ width: 38, height: 38, borderRadius: 12, background: P.surface, border: `1px solid ${P.line}`,
          display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, color: P.ink }}>←</div>
        <div style={{ flex: 1 }}>
          <div style={{ height: 8, borderRadius: 4, background: P.brandSoft, overflow: 'hidden' }}>
            <div style={{ width: '60%', height: '100%', background: `linear-gradient(90deg, ${P.brand}, ${P.brandDeep})` }}/>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 6, fontSize: 11, color: P.ink2, fontWeight: 700 }}>
            <span>第 18 / 30 題</span>
            <span>單字進度</span>
          </div>
        </div>
        <APill icon={Ic.fire(P.streak, 12)} label="47"/>
      </div>

      {/* Flash card */}
      <div style={{ margin: '8px 18px 14px', padding: '28px 22px 24px', borderRadius: 28,
        background: P.surface, border: `1px solid ${P.line}`,
        boxShadow: '0 12px 30px rgba(60,30,10,0.06)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
          <span style={{ fontSize: 11, fontWeight: 700, color: P.brandDeep, background: P.brandSoft, padding: '4px 10px', borderRadius: 999 }}>
            {v.freq}
          </span>
          <span style={{ fontSize: 11, color: P.ink3, fontWeight: 600 }}>已看 {v.seen} 次</span>
        </div>
        <div style={{ fontSize: 36, fontWeight: 800, fontFamily: P.display, color: P.ink, letterSpacing: -0.5 }}>{v.word}</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 6 }}>
          <span style={{ fontSize: 13, color: P.ink2 }}>{v.pos}</span>
          <span style={{ fontSize: 13, color: P.ink2, fontStyle: 'italic' }}>{v.phonetic}</span>
          <div style={{ width: 28, height: 28, borderRadius: 8, background: P.brandSoft, display: 'flex', alignItems: 'center', justifyContent: 'center', marginLeft: 'auto' }}>
            {Ic.play(P.brandDeep, 14)}
          </div>
        </div>
        <div style={{ marginTop: 18, padding: 14, borderRadius: 14, background: '#FBF1D8', borderLeft: `3px solid ${P.brand}` }}>
          <div style={{ fontSize: 13, color: P.ink, lineHeight: 1.5, fontWeight: 500 }}>{v.example}</div>
          <div style={{ fontSize: 12, color: P.ink2, marginTop: 6 }}>{v.exampleTw}</div>
        </div>
      </div>

      {/* Question prompt */}
      <div style={{ padding: '6px 22px 12px', fontSize: 15, fontWeight: 700, color: P.ink }}>
        選出正確的中文意思
      </div>

      {/* Choices */}
      <div style={{ padding: '0 18px', display: 'grid', gap: 10 }}>
        {MOCK.vocabChoices.map((c, i) => {
          const k = ['A','B','C','D'][i];
          const isCorrect = c.correct;
          return (
            <div key={i} style={{ padding: '14px 16px', borderRadius: 16,
              background: isCorrect ? '#E6F5EA' : P.surface,
              border: `1.5px solid ${isCorrect ? P.success : P.line}`,
              display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{ width: 30, height: 30, borderRadius: 10,
                background: isCorrect ? P.success : P.brandSoft,
                color: isCorrect ? '#fff' : P.brandDeep,
                display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 13 }}>
                {isCorrect ? Ic.check('#fff', 16) : k}
              </div>
              <div style={{ flex: 1, fontSize: 15, fontWeight: 600, color: P.ink }}>{c.en}</div>
              {isCorrect && <span style={{ fontSize: 11, color: P.success, fontWeight: 800 }}>+12 XP</span>}
            </div>
          );
        })}
      </div>

      {/* Continue button */}
      <div style={{ position: 'absolute', bottom: 24, left: 18, right: 18 }}>
        <button style={{ width: '100%', padding: '16px', borderRadius: 18, border: 'none',
          background: `linear-gradient(180deg, ${P.brand}, ${P.brandDeep})`,
          color: '#fff', fontSize: 16, fontWeight: 800, fontFamily: P.font,
          boxShadow: '0 8px 20px rgba(230,140,30,0.4), inset 0 -3px 0 rgba(0,0,0,0.15)' }}>
          下一題
        </button>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// 3. Listening Test in progress
// ─────────────────────────────────────────────────────────────
function AListening() {
  const l = MOCK.listeningQ;
  return (
    <div style={aStyles.page}>
      <IOSStatusBar/>
      <div style={{ padding: '10px 18px 14px', display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{ width: 38, height: 38, borderRadius: 12, background: P.surface, border: `1px solid ${P.line}`,
          display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>×</div>
        <div style={{ flex: 1, textAlign: 'center' }}>
          <div style={{ fontSize: 12, color: P.ink3, fontWeight: 700 }}>{l.part}</div>
          <div style={{ fontSize: 14, color: P.ink, fontWeight: 800 }}>Q 14 of 39</div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 4, padding: '6px 10px', borderRadius: 999,
          background: '#FFE3D6', color: '#C4441C', fontSize: 12, fontWeight: 800 }}>
          ⏱ 12:34
        </div>
      </div>

      {/* Audio player card */}
      <div style={{ margin: '4px 18px 14px', padding: '22px 20px 18px', borderRadius: 28,
        background: `linear-gradient(135deg, ${P.brandDeep} 0%, #4A2810 100%)`, color: '#FFF8E7' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 18 }}>
          <div style={{ width: 56, height: 56, borderRadius: 16, background: 'rgba(255,248,231,0.15)',
            display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            {Ic.headphones('#FFF8E7', 26)}
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 14, fontWeight: 800 }}>Office Conversation 14</div>
            <div style={{ fontSize: 12, opacity: 0.7 }}>2 speakers · 38 seconds</div>
          </div>
          <div style={{ fontSize: 12, fontWeight: 700, color: P.brand }}>1.0×</div>
        </div>
        <Waveform progress={0.42} color={P.brand} dim="rgba(255,248,231,0.18)" w={324} h={48}/>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 6, fontSize: 11, fontVariantNumeric: 'tabular-nums', opacity: 0.7 }}>
          <span>0:16</span><span>0:38</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 18, marginTop: 14, alignItems: 'center' }}>
          <div style={{ width: 36, height: 36, borderRadius: 18, background: 'rgba(255,255,255,0.1)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, color: '#FFF8E7', fontWeight: 700 }}>−5s</div>
          <div style={{ width: 56, height: 56, borderRadius: 28, background: P.brand,
            display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 8px 20px rgba(230,140,30,0.5)' }}>
            {Ic.pause('#fff', 22)}
          </div>
          <div style={{ width: 36, height: 36, borderRadius: 18, background: 'rgba(255,255,255,0.1)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, color: '#FFF8E7', fontWeight: 700 }}>+5s</div>
        </div>
      </div>

      {/* Question */}
      <div style={{ padding: '0 22px 14px' }}>
        <div style={{ fontSize: 11, color: P.ink2, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 8 }}>Question</div>
        <div style={{ fontSize: 17, fontWeight: 700, color: P.ink, lineHeight: 1.4 }}>{l.q}</div>
      </div>

      {/* Options */}
      <div style={{ padding: '0 18px', display: 'grid', gap: 8 }}>
        {l.options.map((o, i) => {
          const isSel = i === 1;
          return (
            <div key={i} style={{ padding: '13px 14px', borderRadius: 14,
              background: isSel ? P.brand : P.surface,
              border: `1.5px solid ${isSel ? P.brandDeep : P.line}`,
              display: 'flex', alignItems: 'center', gap: 12,
              color: isSel ? '#fff' : P.ink }}>
              <div style={{ width: 28, height: 28, borderRadius: 9,
                background: isSel ? 'rgba(255,255,255,0.25)' : P.brandSoft,
                color: isSel ? '#fff' : P.brandDeep,
                display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 12 }}>
                {o.k}
              </div>
              <div style={{ fontSize: 14, fontWeight: 600, flex: 1 }}>{o.en}</div>
            </div>
          );
        })}
      </div>

      {/* Bottom action */}
      <div style={{ position: 'absolute', bottom: 24, left: 18, right: 18, display: 'flex', gap: 10 }}>
        <button style={{ width: 56, height: 56, borderRadius: 18, border: `1.5px solid ${P.line}`,
          background: P.surface, fontSize: 13, color: P.ink2, fontWeight: 700 }}>🚩</button>
        <button style={{ flex: 1, padding: '16px', borderRadius: 18, border: 'none',
          background: `linear-gradient(180deg, ${P.brand}, ${P.brandDeep})`,
          color: '#fff', fontSize: 16, fontWeight: 800,
          boxShadow: '0 8px 20px rgba(230,140,30,0.4), inset 0 -3px 0 rgba(0,0,0,0.15)' }}>
          下一題 →
        </button>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// 4. Reading Test
// ─────────────────────────────────────────────────────────────
function AReading() {
  const r = MOCK.readingQ;
  return (
    <div style={aStyles.page}>
      <IOSStatusBar/>
      <div style={{ padding: '10px 18px 12px', display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{ width: 38, height: 38, borderRadius: 12, background: P.surface, border: `1px solid ${P.line}`,
          display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>×</div>
        <div style={{ flex: 1, textAlign: 'center' }}>
          <div style={{ fontSize: 12, color: P.ink3, fontWeight: 700 }}>{r.part}</div>
          <div style={{ fontSize: 14, color: P.ink, fontWeight: 800 }}>Q 22 of 54</div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 4, padding: '6px 10px', borderRadius: 999,
          background: '#FFE3D6', color: '#C4441C', fontSize: 12, fontWeight: 800 }}>⏱ 51:08</div>
      </div>

      {/* Tabs */}
      <div style={{ padding: '0 18px 10px', display: 'flex', gap: 6 }}>
        {['📄 Passage', '❓ Question'].map((t, i) => (
          <div key={i} style={{ padding: '8px 14px', borderRadius: 12, fontSize: 12, fontWeight: 700,
            background: i === 0 ? P.ink : P.surface, color: i === 0 ? '#FFF8E7' : P.ink2,
            border: `1px solid ${i === 0 ? P.ink : P.line}` }}>{t}</div>
        ))}
        <div style={{ flex: 1 }}/>
        <div style={{ padding: '8px 12px', borderRadius: 12, background: P.surface, border: `1px solid ${P.line}`, fontSize: 12, color: P.ink2, fontWeight: 700 }}>Aa</div>
      </div>

      {/* Passage */}
      <div style={{ margin: '0 18px 14px', padding: '18px 18px', borderRadius: 18, background: P.surface,
        border: `1px solid ${P.line}`, maxHeight: 290, overflow: 'auto' }}>
        <div style={{ fontSize: 11, fontWeight: 700, color: P.brandDeep, background: P.brandSoft,
          padding: '4px 10px', borderRadius: 999, display: 'inline-block', marginBottom: 10 }}>📋 NOTICE · 38 words/min</div>
        {r.passage.split('\n\n').map((p, i) => (
          <div key={i} style={{ fontSize: 14, lineHeight: 1.65, color: P.ink, marginBottom: 10,
            fontWeight: i === 0 ? 800 : 500, fontFamily: i === 0 ? P.display : P.font }}>
            {i === 1 ? <>Beginning November 1, the staff cafeteria will undergo renovations to <mark style={{ background: '#FFF2A8', padding: '0 2px' }}>expand seating capacity by 40%</mark>. During this six-week period, complimentary lunch vouchers will be distributed.</>
              : p}
          </div>
        ))}
      </div>

      {/* Question */}
      <div style={{ padding: '0 22px 10px' }}>
        <div style={{ fontSize: 15, fontWeight: 700, color: P.ink }}>{r.q}</div>
      </div>
      <div style={{ padding: '0 18px', display: 'grid', gap: 7 }}>
        {r.options.map((o, i) => (
          <div key={i} style={{ padding: '11px 14px', borderRadius: 12,
            background: i === 1 ? P.brand : P.surface, border: `1.5px solid ${i === 1 ? P.brandDeep : P.line}`,
            display: 'flex', alignItems: 'center', gap: 10, color: i === 1 ? '#fff' : P.ink }}>
            <div style={{ width: 24, height: 24, borderRadius: 8, fontSize: 11, fontWeight: 800,
              background: i === 1 ? 'rgba(255,255,255,0.25)' : P.brandSoft,
              color: i === 1 ? '#fff' : P.brandDeep,
              display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{o.k}</div>
            <div style={{ fontSize: 13, flex: 1 }}>{o.en}</div>
          </div>
        ))}
      </div>

      <div style={{ position: 'absolute', bottom: 24, left: 18, right: 18, display: 'flex', gap: 10 }}>
        <button style={{ width: 56, height: 52, borderRadius: 16, border: `1.5px solid ${P.line}`, background: P.surface, fontSize: 13, color: P.ink2, fontWeight: 700 }}>← 上題</button>
        <button style={{ flex: 1, padding: '14px', borderRadius: 16, border: 'none',
          background: `linear-gradient(180deg, ${P.brand}, ${P.brandDeep})`, color: '#fff', fontSize: 15, fontWeight: 800,
          boxShadow: '0 8px 20px rgba(230,140,30,0.4), inset 0 -3px 0 rgba(0,0,0,0.15)' }}>下一題 →</button>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// 5. Mock Exam Result
// ─────────────────────────────────────────────────────────────
function AMockResult() {
  const m = MOCK.mockResult;
  return (
    <div style={aStyles.page}>
      <IOSStatusBar/>
      <div style={{ padding: '10px 18px 10px', display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{ width: 38, height: 38, borderRadius: 12, background: P.surface, border: `1px solid ${P.line}`,
          display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>←</div>
        <div style={{ flex: 1, fontSize: 16, fontWeight: 800, color: P.ink, textAlign: 'center' }}>模擬考結果</div>
        <div style={{ width: 38 }}/>
      </div>

      {/* Hero result */}
      <div style={{ margin: '0 18px 16px', padding: '24px 22px 26px', borderRadius: 28, color: '#FFF8E7',
        background: `linear-gradient(135deg, #2A1F0F, #4A3520)`, position: 'relative', overflow: 'hidden', textAlign: 'center' }}>
        <svg width="120" height="120" viewBox="0 0 120 120" style={{ position: 'absolute', right: -30, top: -30, opacity: 0.2 }}>
          {Array.from({ length: 8 }).map((_, i) => (
            <path key={i} d={`M60 60 L${60 + 50 * Math.cos(i * Math.PI / 4)} ${60 + 50 * Math.sin(i * Math.PI / 4)}`}
              stroke={P.brand} strokeWidth="2"/>
          ))}
        </svg>
        <div style={{ fontSize: 11, color: P.brand, fontWeight: 800, letterSpacing: 2, textTransform: 'uppercase' }}>FULL SCORE 990</div>
        <div style={{ fontSize: 72, fontWeight: 800, fontFamily: P.display, lineHeight: 1, color: '#FFF8E7', margin: '8px 0 4px' }}>{m.total}</div>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 4, padding: '4px 12px', borderRadius: 999,
          background: 'rgba(34,197,94,0.2)', color: '#7FE9A3', fontSize: 12, fontWeight: 800 }}>
          ↗ +{m.delta} vs 上次 ({m.prev})
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-around', marginTop: 20, paddingTop: 18, borderTop: '1px solid rgba(255,248,231,0.1)' }}>
          <div>
            <div style={{ fontSize: 11, color: P.brandSoft, fontWeight: 700 }}>LISTENING</div>
            <div style={{ fontSize: 26, fontWeight: 800, fontFamily: P.display, color: '#FFF8E7', marginTop: 2 }}>{m.listen}<span style={{ fontSize: 13, color: P.brandSoft }}>/495</span></div>
          </div>
          <div style={{ width: 1, background: 'rgba(255,248,231,0.1)' }}/>
          <div>
            <div style={{ fontSize: 11, color: P.brandSoft, fontWeight: 700 }}>READING</div>
            <div style={{ fontSize: 26, fontWeight: 800, fontFamily: P.display, color: '#FFF8E7', marginTop: 2 }}>{m.read}<span style={{ fontSize: 13, color: P.brandSoft }}>/495</span></div>
          </div>
        </div>
      </div>

      {/* breakdown */}
      <div style={{ margin: '0 18px 16px', padding: '16px 18px 12px', borderRadius: 22, background: P.surface, border: `1px solid ${P.line}` }}>
        <div style={{ fontSize: 14, fontWeight: 800, color: P.ink, marginBottom: 12 }}>分項表現</div>
        <div style={{ display: 'grid', gap: 9 }}>
          {m.breakdown.map((b) => (
            <div key={b.part} style={{ display: 'grid', gridTemplateColumns: '64px 1fr 50px', gap: 10, alignItems: 'center' }}>
              <div>
                <div style={{ fontSize: 11, fontWeight: 800, color: P.ink }}>{b.part}</div>
                <div style={{ fontSize: 10, color: P.ink3 }}>{b.name}</div>
              </div>
              <div style={{ height: 7, borderRadius: 4, background: 'rgba(60,30,10,0.05)', overflow: 'hidden' }}>
                <div style={{ width: `${b.acc*100}%`, height: '100%',
                  background: b.acc > 0.85 ? P.success : b.acc > 0.8 ? P.brand : '#E55F2F' }}/>
              </div>
              <div style={{ fontSize: 12, fontWeight: 800, color: P.ink, textAlign: 'right', fontVariantNumeric: 'tabular-nums' }}>{b.score}/{b.max}</div>
            </div>
          ))}
        </div>
      </div>

      {/* AI insights */}
      <div style={{ margin: '0 18px 100px', padding: '16px 18px', borderRadius: 22,
        background: `linear-gradient(135deg, ${P.accent}, #4F1FB8)`, color: '#fff' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
          {Ic.ai('#fff', 18)}
          <div style={{ fontSize: 13, fontWeight: 800 }}>AI 建議</div>
        </div>
        <div style={{ fontSize: 13, lineHeight: 1.55, opacity: 0.95 }}>
          你的閱讀 Part 7 推論題正確率 76%，建議花 2 週加強長篇閱讀掃描技巧，預期可再 +20 分。
        </div>
        <button style={{ marginTop: 12, padding: '9px 14px', borderRadius: 12, border: 'none',
          background: 'rgba(255,255,255,0.22)', color: '#fff', fontWeight: 800, fontSize: 13 }}>
          立即生成個人化計畫 →
        </button>
      </div>

      <div style={{ position: 'absolute', bottom: 24, left: 18, right: 18, display: 'flex', gap: 10 }}>
        <button style={{ flex: 1, padding: '14px', borderRadius: 16, border: `1.5px solid ${P.line}`, background: P.surface,
          color: P.ink, fontSize: 14, fontWeight: 800 }}>檢視錯題</button>
        <button style={{ flex: 1, padding: '14px', borderRadius: 16, border: 'none',
          background: `linear-gradient(180deg, ${P.brand}, ${P.brandDeep})`, color: '#fff', fontSize: 14, fontWeight: 800,
          boxShadow: '0 6px 16px rgba(230,140,30,0.4)' }}>再考一次</button>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// 6. Mistake Review
// ─────────────────────────────────────────────────────────────
function AMistakes() {
  return (
    <div style={aStyles.page}>
      <IOSStatusBar/>
      <ATopBar title="錯題複習" sub="REVIEW · 27 題待解"
        right={<div style={{ width: 38, height: 38, borderRadius: 12, background: P.surface, border: `1px solid ${P.line}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{Ic.filter(P.ink2, 18)}</div>}/>

      {/* Filter chips */}
      <div style={{ padding: '0 18px 12px', display: 'flex', gap: 6, overflowX: 'auto' }}>
        {['全部 27', 'Part 5  9', 'Part 7  6', 'Part 4  5', '單字 7'].map((t, i) => (
          <div key={i} style={{ padding: '8px 14px', borderRadius: 999, fontSize: 12, fontWeight: 700, whiteSpace: 'nowrap',
            background: i === 0 ? P.ink : P.surface, color: i === 0 ? '#FFF8E7' : P.ink2,
            border: `1px solid ${i === 0 ? P.ink : P.line}` }}>{t}</div>
        ))}
      </div>

      {/* AI insights banner */}
      <div style={{ margin: '0 18px 14px', padding: '12px 14px', borderRadius: 16, background: P.brandSoft,
        border: `1px dashed ${P.brand}`, display: 'flex', alignItems: 'center', gap: 10 }}>
        {Ic.spark(P.brandDeep, 18)}
        <div style={{ flex: 1, fontSize: 12, fontWeight: 600, color: P.brandDeep, lineHeight: 1.4 }}>
          <b>常見錯誤模式:</b> 詞性混淆 (43%) — AI 已生成 10 題針對性練習
        </div>
      </div>

      {/* Cards */}
      <div style={{ padding: '0 18px 100px', display: 'grid', gap: 10 }}>
        {MOCK.mistakes.map((m) => (
          <div key={m.id} style={{ background: P.surface, borderRadius: 18, padding: '14px 16px',
            border: `1px solid ${P.line}` }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
              <div style={{ display: 'flex', gap: 6 }}>
                <span style={{ fontSize: 10, fontWeight: 800, color: P.brandDeep, background: P.brandSoft,
                  padding: '3px 8px', borderRadius: 999 }}>{m.tag}</span>
                <span style={{ fontSize: 10, fontWeight: 600, color: P.ink2, background: 'rgba(60,30,10,0.05)',
                  padding: '3px 8px', borderRadius: 999 }}>{m.topic}</span>
              </div>
              <span style={{ fontSize: 11, color: P.ink3, fontWeight: 600 }}>{m.date}</span>
            </div>
            <div style={{ fontSize: 14, color: P.ink, fontWeight: 600, lineHeight: 1.45, marginBottom: 10 }}>{m.q}</div>
            <div style={{ display: 'flex', gap: 10, fontSize: 12 }}>
              <div style={{ flex: 1, padding: '8px 10px', borderRadius: 10, background: '#FCEDED', color: '#A8312A' }}>
                <div style={{ fontSize: 10, fontWeight: 700, opacity: 0.7 }}>你的答案</div>
                <div style={{ fontWeight: 700, marginTop: 2, textDecoration: 'line-through' }}>{m.user}</div>
              </div>
              <div style={{ flex: 1, padding: '8px 10px', borderRadius: 10, background: '#E6F5EA', color: '#1F7A3A' }}>
                <div style={{ fontSize: 10, fontWeight: 700, opacity: 0.7 }}>正確答案</div>
                <div style={{ fontWeight: 700, marginTop: 2 }}>{m.ans}</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <ABottomTab active="study"/>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// 7. Study Plan
// ─────────────────────────────────────────────────────────────
function APlan() {
  return (
    <div style={aStyles.page}>
      <IOSStatusBar/>
      <ATopBar title="38 天衝 850" sub="個人化學習計畫"
        right={<div style={{ width: 38, height: 38, borderRadius: 12, background: P.surface, border: `1px solid ${P.line}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{Ic.ai(P.brandDeep, 18)}</div>}/>

      {/* progress strip */}
      <div style={{ margin: '0 18px 16px', padding: '16px 18px', borderRadius: 22, background: P.surface, border: `1px solid ${P.line}` }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
          <div>
            <div style={{ fontSize: 11, color: P.ink2, fontWeight: 700 }}>WEEK 3 / 6</div>
            <div style={{ fontSize: 22, fontWeight: 800, fontFamily: P.display, color: P.ink, marginTop: 2 }}>第 17 天</div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: P.success, fontWeight: 800,
            padding: '6px 12px', borderRadius: 999, background: '#E6F5EA' }}>✓ 進度超前 2 天</div>
        </div>
        {/* week dots */}
        <div style={{ display: 'flex', gap: 5 }}>
          {Array.from({ length: 38 }).map((_, i) => (
            <div key={i} style={{ flex: 1, height: 8, borderRadius: 2,
              background: i < 17 ? P.brand : i === 17 ? P.brandDeep : P.brandSoft }}/>
          ))}
        </div>
      </div>

      {/* timeline */}
      <div style={{ padding: '0 22px 8px', fontSize: 14, fontWeight: 800, color: P.ink }}>本週重點</div>
      <div style={{ padding: '0 18px 100px', display: 'grid', gap: 10 }}>
        {[
          { day: '今天', date: '10/24', focus: 'Part 7 推論題 + 商務單字 30 字', time: '50 min', xp: 180, status: 'active' },
          { day: '明天', date: '10/25', focus: 'Part 3 短對話 · 速度 1.2×', time: '40 min', xp: 150 },
          { day: '週三', date: '10/26', focus: 'AI 商務情境對話練習', time: '25 min', xp: 100 },
          { day: '週四', date: '10/27', focus: 'Part 5 文法錯題重做', time: '30 min', xp: 120 },
          { day: '週五', date: '10/28', focus: '迷你模擬考 (50 題)', time: '60 min', xp: 220, milestone: true },
        ].map((d, i) => (
          <div key={i} style={{ display: 'flex', gap: 12 }}>
            <div style={{ width: 52, textAlign: 'center', flexShrink: 0 }}>
              <div style={{ fontSize: 10, fontWeight: 700, color: P.ink3, textTransform: 'uppercase' }}>{d.day}</div>
              <div style={{ fontSize: 14, fontWeight: 800, color: P.ink, fontFamily: P.display }}>{d.date}</div>
            </div>
            <div style={{ flex: 1, padding: '12px 14px', borderRadius: 16,
              background: d.status === 'active' ? P.brand : P.surface,
              border: `1.5px solid ${d.status === 'active' ? P.brandDeep : P.line}`,
              color: d.status === 'active' ? '#fff' : P.ink }}>
              <div style={{ fontSize: 14, fontWeight: 700, lineHeight: 1.35 }}>
                {d.milestone && <span style={{ fontSize: 11, marginRight: 6, padding: '2px 6px', borderRadius: 6,
                  background: P.brandSoft, color: P.brandDeep, fontWeight: 800 }}>🎯 里程碑</span>}
                {d.focus}
              </div>
              <div style={{ display: 'flex', gap: 10, marginTop: 6, fontSize: 11,
                color: d.status === 'active' ? 'rgba(255,255,255,0.85)' : P.ink2, fontWeight: 600 }}>
                <span>⏱ {d.time}</span>
                <span>⚡ +{d.xp} XP</span>
                {d.status === 'active' && <span style={{ marginLeft: 'auto', fontWeight: 800 }}>開始 →</span>}
              </div>
            </div>
          </div>
        ))}
      </div>
      <ABottomTab active="plan"/>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// 8. Profile / Achievements
// ─────────────────────────────────────────────────────────────
function AProfile() {
  const u = MOCK.user;
  return (
    <div style={aStyles.page}>
      <IOSStatusBar/>

      {/* Hero — banner */}
      <div style={{ paddingTop: 56, paddingBottom: 80, background: `linear-gradient(180deg, ${P.brandSoft}, ${P.bg})`, textAlign: 'center', position: 'relative' }}>
        <div style={{ width: 96, height: 96, borderRadius: 32, margin: '0 auto 12px',
          background: `linear-gradient(135deg, ${P.brand}, ${P.brandDeep})`, color: '#fff',
          display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 36, fontWeight: 800,
          fontFamily: P.display, boxShadow: '0 14px 30px rgba(230,140,30,0.32)', border: '4px solid #fff' }}>T</div>
        <div style={{ fontSize: 22, fontWeight: 800, color: P.ink, fontFamily: P.display }}>{u.name}</div>
        <div style={{ fontSize: 13, color: P.ink2, fontWeight: 600 }}>@tinachen · 加入 312 天</div>
        {/* Level pill */}
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '6px 14px', borderRadius: 999,
          background: P.ink, color: '#FFF8E7', marginTop: 10, fontSize: 13, fontWeight: 800 }}>
          ⭐ Lv. {u.level} · 進階學習者
        </div>
      </div>

      {/* Stats row */}
      <div style={{ margin: '-60px 18px 16px', padding: '18px 14px', borderRadius: 22,
        background: P.surface, border: `1px solid ${P.line}`,
        boxShadow: '0 14px 30px rgba(60,30,10,0.06)',
        display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 4 }}>
        {[
          { l: '預估分', v: u.currentScore, c: P.brand },
          { l: '連擊', v: u.streak, c: P.streak },
          { l: '寶石', v: u.gems, c: P.gem },
          { l: '徽章', v: '24', c: P.gold },
        ].map((s, i) => (
          <div key={i} style={{ textAlign: 'center', borderLeft: i > 0 ? `1px solid ${P.line}` : 'none' }}>
            <div style={{ fontSize: 22, fontWeight: 800, fontFamily: P.display, color: s.c }}>{s.v}</div>
            <div style={{ fontSize: 11, color: P.ink2, fontWeight: 600 }}>{s.l}</div>
          </div>
        ))}
      </div>

      {/* Score chart */}
      <div style={{ margin: '0 18px 16px', padding: '16px 18px 14px', borderRadius: 22, background: P.surface, border: `1px solid ${P.line}` }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
          <div style={{ fontSize: 14, fontWeight: 800, color: P.ink }}>分數趨勢</div>
          <div style={{ fontSize: 11, color: P.ink2, fontWeight: 700 }}>近 12 週</div>
        </div>
        {/* Mini line chart */}
        <svg width="100%" height="100" viewBox="0 0 320 100" preserveAspectRatio="none">
          <defs>
            <linearGradient id="aGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={P.brand} stopOpacity="0.3"/>
              <stop offset="100%" stopColor={P.brand} stopOpacity="0"/>
            </linearGradient>
          </defs>
          {/* Listen */}
          <path d="M0 70 L60 55 L120 48 L180 40 L240 30 L320 22"
            stroke={P.brand} strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M0 70 L60 55 L120 48 L180 40 L240 30 L320 22 L320 100 L0 100 Z" fill="url(#aGrad)"/>
          {/* Read */}
          <path d="M0 85 L60 78 L120 72 L180 65 L240 55 L320 42"
            stroke={P.accent} strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="0"/>
          {[0,60,120,180,240,320].map((x, i) => (
            <circle key={i} cx={x} cy={[70,55,48,40,30,22][i]} r="3" fill="#fff" stroke={P.brand} strokeWidth="2"/>
          ))}
        </svg>
        <div style={{ display: 'flex', gap: 16, marginTop: 6 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 11, color: P.ink2, fontWeight: 700 }}>
            <div style={{ width: 10, height: 3, borderRadius: 2, background: P.brand }}/>Listening
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 11, color: P.ink2, fontWeight: 700 }}>
            <div style={{ width: 10, height: 3, borderRadius: 2, background: P.accent }}/>Reading
          </div>
        </div>
      </div>

      {/* Achievements */}
      <div style={{ padding: '0 22px 8px', fontSize: 14, fontWeight: 800, color: P.ink, display: 'flex', justifyContent: 'space-between' }}>
        <span>成就徽章</span><span style={{ fontSize: 12, color: P.brandDeep, fontWeight: 700 }}>看全部 →</span>
      </div>
      <div style={{ margin: '0 18px 100px', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
        {MOCK.achievements.map((a) => (
          <div key={a.id} style={{ padding: '14px 8px 10px', borderRadius: 16, textAlign: 'center',
            background: a.earned ? P.surface : 'rgba(60,30,10,0.04)',
            border: `1.5px solid ${a.earned ? (a.rare === 'epic' ? P.accent : a.rare === 'rare' ? P.brand : P.line) : P.line}`,
            opacity: a.earned ? 1 : 0.5 }}>
            <div style={{ fontSize: 32, marginBottom: 4, filter: a.earned ? 'none' : 'grayscale(1)' }}>{a.emoji}</div>
            <div style={{ fontSize: 11, fontWeight: 800, color: P.ink }}>{a.name}</div>
            {a.rare === 'epic' && <div style={{ fontSize: 9, color: P.accent, fontWeight: 800, marginTop: 2 }}>★ EPIC</div>}
            {a.rare === 'rare' && <div style={{ fontSize: 9, color: P.brandDeep, fontWeight: 800, marginTop: 2 }}>RARE</div>}
          </div>
        ))}
      </div>

      <ABottomTab active="me"/>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// 9. Login / Onboarding
// ─────────────────────────────────────────────────────────────
function ALogin() {
  return (
    <div style={{ ...aStyles.page, position: 'relative', overflow: 'hidden' }}>
      <IOSStatusBar/>
      {/* deco */}
      <svg width="402" height="280" viewBox="0 0 402 280" style={{ position: 'absolute', top: 40, left: 0 }}>
        <defs>
          <linearGradient id="alBg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={P.brand}/><stop offset="100%" stopColor={P.brandDeep}/>
          </linearGradient>
        </defs>
        <circle cx="320" cy="80" r="70" fill={P.brandSoft}/>
        <circle cx="80" cy="180" r="50" fill="url(#alBg)" opacity="0.15"/>
        <circle cx="200" cy="120" r="20" fill={P.accent} opacity="0.2"/>
      </svg>

      {/* Logo + hero */}
      <div style={{ padding: '60px 32px 28px', textAlign: 'center', position: 'relative' }}>
        <div style={{ width: 76, height: 76, borderRadius: 24, margin: '0 auto 16px',
          background: `linear-gradient(135deg, ${P.brand}, ${P.brandDeep})`,
          display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 14px 30px rgba(230,140,30,0.4)' }}>
          <span style={{ fontSize: 36, fontWeight: 800, fontFamily: P.display, color: '#fff' }}>T</span>
        </div>
        <div style={{ fontSize: 30, fontWeight: 800, fontFamily: P.display, color: P.ink, letterSpacing: -0.5 }}>登入 TOEIC Hero</div>
        <div style={{ fontSize: 14, color: P.ink2, marginTop: 6, fontWeight: 500 }}>讓 AI 教練陪你衝 850+</div>
      </div>

      {/* Form card */}
      <div style={{ margin: '0 22px', padding: '24px 22px', borderRadius: 28,
        background: P.surface, border: `1px solid ${P.line}`,
        boxShadow: '0 16px 36px rgba(60,30,10,0.08)' }}>
        <div style={{ fontSize: 12, color: P.ink2, fontWeight: 700, marginBottom: 6 }}>EMAIL</div>
        <div style={{ padding: '12px 14px', borderRadius: 14, background: P.bg, border: `1.5px solid ${P.line}`,
          fontSize: 15, color: P.ink, fontWeight: 600, marginBottom: 14 }}>tina.chen@gmail.com</div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
          <div style={{ fontSize: 12, color: P.ink2, fontWeight: 700 }}>PASSWORD</div>
          <div style={{ fontSize: 11, color: P.brandDeep, fontWeight: 700 }}>忘記密碼?</div>
        </div>
        <div style={{ padding: '12px 14px', borderRadius: 14, background: P.bg, border: `1.5px solid ${P.brand}`,
          fontSize: 15, color: P.ink, fontWeight: 600, display: 'flex', justifyContent: 'space-between' }}>
          <span>•••••••••</span>{Ic.lock(P.ink3, 16)}
        </div>

        <button style={{ width: '100%', padding: '15px', borderRadius: 16, border: 'none', marginTop: 18,
          background: `linear-gradient(180deg, ${P.brand}, ${P.brandDeep})`, color: '#fff', fontSize: 16, fontWeight: 800,
          boxShadow: '0 8px 20px rgba(230,140,30,0.4), inset 0 -3px 0 rgba(0,0,0,0.15)' }}>
          登入
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10, margin: '18px 0 14px' }}>
          <div style={{ flex: 1, height: 1, background: P.line }}/>
          <div style={{ fontSize: 11, color: P.ink3, fontWeight: 700 }}>或使用</div>
          <div style={{ flex: 1, height: 1, background: P.line }}/>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          {['', '', ''].map((_, i) => (
            <div key={i} style={{ flex: 1, padding: '10px', borderRadius: 12, background: P.bg, border: `1px solid ${P.line}`,
              fontSize: 18, textAlign: 'center' }}>{['🍎','G','F'][i]}</div>
          ))}
        </div>
      </div>

      <div style={{ position: 'absolute', bottom: 38, left: 0, right: 0, textAlign: 'center',
        fontSize: 13, color: P.ink2 }}>
        還沒有帳號? <b style={{ color: P.brandDeep }}>立即註冊</b>
      </div>
    </div>
  );
}

Object.assign(window, {
  ADashboard, AVocab, AListening, AReading, AMockResult, AMistakes, APlan, AProfile, ALogin,
});
