// Style C — Candy Pop: bright, playful, sticker-style
// White surface + royal violet + hot pink. Bouncy, illustrated, Duolingo-vibes.

const PC = window.PaletteC;

const cStyles = {
  page: { minHeight: '100%', background: PC.bg, fontFamily: PC.font, color: PC.ink, position: 'relative' },
};

function CChip({ children, color = PC.brand, bg }) {
  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: 5, padding: '5px 10px', borderRadius: 999,
      background: bg || color + '22', color, fontSize: 11, fontWeight: 800 }}>{children}</div>
  );
}

function CTopBar({ title, sub, right }) {
  return (
    <div style={{ padding: '60px 22px 12px', display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
      <div>
        {sub && <div style={{ fontSize: 12, color: PC.brand, fontWeight: 800, marginBottom: 4 }}>{sub}</div>}
        <div style={{ fontSize: 28, fontWeight: 800, fontFamily: PC.display, letterSpacing: -0.5, color: PC.ink }}>{title}</div>
      </div>
      {right}
    </div>
  );
}

function CBottomTab({ active }) {
  const items = [
    { k: 'home', icon: Ic.home, label: '首頁' },
    { k: 'study', icon: Ic.book, label: '學習' },
    { k: 'plan', icon: Ic.calendar, label: '計畫' },
    { k: 'me', icon: Ic.user, label: '我' },
  ];
  return (
    <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '10px 14px 28px',
      background: 'rgba(255,255,255,0.95)', backdropFilter: 'blur(20px)',
      borderTop: `1px solid ${PC.line}`, display: 'flex', justifyContent: 'space-around' }}>
      {items.map((it) => {
        const on = it.k === active;
        return (
          <div key={it.k} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, padding: '6px 12px', borderRadius: 14,
            background: on ? PC.brandSoft : 'transparent' }}>
            {it.icon(on ? PC.brand : '#9690AD', 22)}
            <div style={{ fontSize: 11, fontWeight: 700, color: on ? PC.brand : '#9690AD' }}>{it.label}</div>
          </div>
        );
      })}
    </div>
  );
}

// Sticker button — bouncy 3D effect
function StickerBtn({ children, color, deep, style }) {
  return (
    <button style={{ padding: '15px 20px', borderRadius: 18, border: 'none',
      background: color, color: '#fff', fontSize: 16, fontWeight: 800, fontFamily: PC.font,
      boxShadow: `0 5px 0 ${deep}, 0 8px 16px ${color}55`,
      ...style }}>{children}</button>
  );
}

// ─────────────────────────────────────────────────────────────
// 1. Dashboard
// ─────────────────────────────────────────────────────────────
function CDashboard() {
  const u = MOCK.user;
  const goalPct = (u.currentScore - 400) / (u.goal - 400);
  return (
    <div style={cStyles.page}>
      <IOSStatusBar/>

      <div style={{ padding: '8px 18px 14px', display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{ width: 44, height: 44, borderRadius: '50%', overflow: 'hidden',
          background: `linear-gradient(135deg, ${PC.brand}, ${PC.accent})`,
          display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 800, fontSize: 18,
          border: '3px solid #fff', boxShadow: '0 4px 12px rgba(91,61,245,0.3)' }}>T</div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 12, color: PC.ink2, fontWeight: 600 }}>嗨, Tina! 💪</div>
          <div style={{ fontSize: 15, fontWeight: 800, color: PC.ink }}>Lv.{u.level} · 加把勁!</div>
        </div>
        <div style={{ display: 'flex', gap: 6 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 4, padding: '6px 10px', borderRadius: 999,
            background: '#FFE0E9', color: PC.streak, fontSize: 12, fontWeight: 800 }}>
            {Ic.fire(PC.streak, 14)} {u.streak}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 4, padding: '6px 10px', borderRadius: 999,
            background: '#D9F4F8', color: '#0891B2', fontSize: 12, fontWeight: 800 }}>
            {Ic.gem(PC.gem)} {u.gems}
          </div>
        </div>
      </div>

      {/* Goal hero — bright sticker card */}
      <div style={{ margin: '4px 18px 16px', padding: '22px 22px 22px', borderRadius: 32,
        background: `linear-gradient(135deg, ${PC.brand}, ${PC.brandDeep})`, color: '#fff', position: 'relative', overflow: 'hidden',
        boxShadow: '0 12px 30px rgba(91,61,245,0.32)' }}>
        {/* sticker shapes */}
        <svg width="160" height="160" viewBox="0 0 160 160" style={{ position: 'absolute', right: -20, top: -30, opacity: 0.25 }}>
          <circle cx="100" cy="60" r="50" fill="#fff"/>
          <circle cx="50" cy="120" r="30" fill="#fff"/>
        </svg>
        <div style={{ position: 'relative' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <div style={{ fontSize: 12, opacity: 0.85, fontWeight: 600 }}>🎯 目標分數</div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, marginTop: 4 }}>
                <div style={{ fontSize: 56, fontWeight: 800, fontFamily: PC.display, lineHeight: 1 }}>{u.currentScore}</div>
                <div style={{ fontSize: 16, opacity: 0.7 }}>/ {u.goal}</div>
              </div>
              <div style={{ fontSize: 12, opacity: 0.85, marginTop: 4 }}>還差 <b>{u.goal - u.currentScore}</b> 分 · 38 天達標 ✨</div>
            </div>
            <Ring size={88} stroke={9} value={goalPct} color="#fff" track="rgba(255,255,255,0.2)">
              <div style={{ fontSize: 20, fontWeight: 800, fontFamily: PC.display }}>{Math.round(goalPct*100)}%</div>
            </Ring>
          </div>
          {/* XP bar */}
          <div style={{ marginTop: 18, padding: '10px 12px', borderRadius: 14,
            background: 'rgba(255,255,255,0.15)', display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 28, height: 28, borderRadius: 10, background: PC.gold,
              display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{Ic.spark('#fff', 14)}</div>
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, opacity: 0.85, fontWeight: 600 }}>
                <span>Lv.24 → Lv.25</span><span>{u.xp}/{u.xpToNext} XP</span>
              </div>
              <div style={{ height: 5, borderRadius: 3, background: 'rgba(0,0,0,0.2)', marginTop: 4, overflow: 'hidden' }}>
                <div style={{ width: `${(u.xp/u.xpToNext)*100}%`, height: '100%',
                  background: `linear-gradient(90deg, ${PC.gold}, #FFD86B)` }}/>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Daily quests */}
      <div style={{ padding: '0 22px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
        <div style={{ fontSize: 18, fontWeight: 800, fontFamily: PC.display, color: PC.ink }}>今日任務 🎯</div>
        <CChip color={PC.success}>2/4 完成</CChip>
      </div>
      <div style={{ padding: '0 18px 12px', display: 'grid', gap: 10 }}>
        {MOCK.todayTasks.map((t, i) => {
          const pct = t.done / t.target;
          const done = t.complete;
          const colors = [PC.brand, '#FF7AB3', '#5B98F5', '#22C55E'];
          const cc = colors[i % 4];
          return (
            <div key={t.id} style={{ background: PC.surface, borderRadius: 20, padding: '14px 16px',
              border: `1.5px solid ${done ? PC.success : PC.line}`,
              display: 'flex', alignItems: 'center', gap: 14,
              opacity: done ? 0.65 : 1 }}>
              <div style={{ width: 44, height: 44, borderRadius: '50%',
                background: done ? PC.success : cc + '22',
                display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {done ? Ic.check('#fff', 22) : Ic[t.icon](cc, 22)}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                  <div style={{ fontSize: 15, fontWeight: 700, color: PC.ink, textDecoration: done ? 'line-through' : 'none' }}>{t.name}</div>
                  <div style={{ fontSize: 11, color: PC.ink2, fontWeight: 700, fontVariantNumeric: 'tabular-nums' }}>{t.done}/{t.target}</div>
                </div>
                <div style={{ height: 6, borderRadius: 3, background: PC.bg, overflow: 'hidden' }}>
                  <div style={{ width: `${pct*100}%`, height: '100%', background: done ? PC.success : cc, borderRadius: 3 }}/>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 2, color: PC.gold, fontWeight: 800, fontSize: 12 }}>
                {Ic.spark(PC.gold, 12)} {t.xp}
              </div>
            </div>
          );
        })}
      </div>

      {/* AI shortcut */}
      <div style={{ margin: '4px 18px 16px', padding: '14px 16px', borderRadius: 22,
        background: `linear-gradient(135deg, ${PC.accent}, #FF8FAE)`,
        boxShadow: '0 8px 20px rgba(255,90,135,0.25)',
        color: '#fff', display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{ width: 44, height: 44, borderRadius: '50%', background: 'rgba(255,255,255,0.25)',
          display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{Ic.ai('#fff', 22)}</div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 14, fontWeight: 800 }}>AI 對話 · 場景挑戰 ✨</div>
          <div style={{ fontSize: 11, opacity: 0.9 }}>跨國會議主持 · 進階</div>
        </div>
        <div style={{ padding: '5px 10px', borderRadius: 10, background: 'rgba(255,255,255,0.25)', fontSize: 11, fontWeight: 800 }}>GO →</div>
      </div>

      {/* Weekly */}
      <div style={{ margin: '0 18px 100px', padding: '18px 18px 20px', background: PC.surface, borderRadius: 22, border: `1px solid ${PC.line}` }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
          <div style={{ fontSize: 15, fontWeight: 800, color: PC.ink }}>本週紀錄 📊</div>
          <CChip color={PC.streak} bg="#FFE0E9">🔥 47 天</CChip>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
          {MOCK.weeklyProgress.map((d, i) => {
            const h = Math.max(8, d.xp / 6);
            return (
              <div key={d.d} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
                <div style={{ width: 22, height: 80, display: 'flex', alignItems: 'flex-end' }}>
                  <div style={{ width: '100%', height: h, borderRadius: 6,
                    background: d.today ? `linear-gradient(180deg, ${PC.brand}, ${PC.brandDeep})` :
                      d.ok ? PC.brandSoft : '#EFECF6' }}/>
                </div>
                <div style={{ fontSize: 10, color: d.today ? PC.brand : PC.ink3, fontWeight: 700 }}>{d.d}</div>
              </div>
            );
          })}
        </div>
      </div>

      <CBottomTab active="home"/>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// 2. Vocab
// ─────────────────────────────────────────────────────────────
function CVocab() {
  const v = MOCK.vocabCard;
  return (
    <div style={cStyles.page}>
      <IOSStatusBar/>
      <div style={{ padding: '10px 18px 16px', display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{ width: 38, height: 38, borderRadius: '50%', background: PC.surface, border: `1px solid ${PC.line}`,
          display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>←</div>
        <div style={{ flex: 1 }}>
          <div style={{ height: 10, borderRadius: 5, background: PC.bg, overflow: 'hidden' }}>
            <div style={{ width: '60%', height: '100%', background: `linear-gradient(90deg, ${PC.brand}, ${PC.accent})`, borderRadius: 5 }}/>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 4, fontSize: 11, color: PC.ink2, fontWeight: 700 }}>
            <span>第 18 / 30 題</span><span style={{ color: PC.brand }}>🔥 連對 7</span>
          </div>
        </div>
        <CChip color={PC.streak} bg="#FFE0E9">{Ic.fire(PC.streak, 12)} 47</CChip>
      </div>

      {/* Flash card */}
      <div style={{ margin: '8px 18px 16px', padding: '24px 22px', borderRadius: 32,
        background: PC.surface, border: `2px solid ${PC.line}`,
        boxShadow: '0 12px 24px rgba(91,61,245,0.08)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 14 }}>
          <CChip color={PC.gold} bg="#FEF3C7">⭐ TOEIC 高頻</CChip>
          <div style={{ fontSize: 11, color: PC.ink3, fontWeight: 600 }}>已看 {v.seen} 次</div>
        </div>
        <div style={{ fontSize: 38, fontWeight: 800, fontFamily: PC.display, color: PC.ink, letterSpacing: -0.5 }}>{v.word}</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 6 }}>
          <span style={{ fontSize: 13, color: PC.brand, fontWeight: 800 }}>{v.pos}</span>
          <span style={{ fontSize: 13, color: PC.ink2, fontStyle: 'italic' }}>{v.phonetic}</span>
          <div style={{ marginLeft: 'auto', width: 34, height: 34, borderRadius: '50%',
            background: PC.brand, display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 4px 0 ' + PC.brandDeep }}>
            {Ic.play('#fff', 14)}
          </div>
        </div>
        <div style={{ marginTop: 16, padding: 14, borderRadius: 16, background: PC.brandSoft }}>
          <div style={{ fontSize: 13, color: PC.ink, lineHeight: 1.5, fontWeight: 500 }}>{v.example}</div>
          <div style={{ fontSize: 12, color: PC.ink2, marginTop: 6 }}>{v.exampleTw}</div>
        </div>
      </div>

      <div style={{ padding: '6px 22px 12px', fontSize: 15, fontWeight: 800, color: PC.ink }}>
        ✨ 選出正確的中文意思
      </div>

      <div style={{ padding: '0 18px', display: 'grid', gap: 10 }}>
        {MOCK.vocabChoices.map((c, i) => {
          const k = ['A','B','C','D'][i];
          const isCorrect = c.correct;
          return (
            <div key={i} style={{ padding: '14px 16px', borderRadius: 18,
              background: isCorrect ? '#DCFCE7' : PC.surface,
              border: `2px solid ${isCorrect ? PC.success : PC.line}`,
              boxShadow: isCorrect ? `0 4px 0 ${PC.success}88` : 'none',
              display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{ width: 30, height: 30, borderRadius: '50%',
                background: isCorrect ? PC.success : PC.brandSoft,
                color: isCorrect ? '#fff' : PC.brand,
                display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 13 }}>
                {isCorrect ? Ic.check('#fff', 16) : k}
              </div>
              <div style={{ flex: 1, fontSize: 15, fontWeight: 700, color: PC.ink }}>{c.en}</div>
              {isCorrect && <span style={{ fontSize: 11, color: PC.success, fontWeight: 800 }}>+12 XP</span>}
            </div>
          );
        })}
      </div>

      <div style={{ position: 'absolute', bottom: 24, left: 18, right: 18 }}>
        <StickerBtn color={PC.brand} deep={PC.brandDeep} style={{ width: '100%' }}>
          下一題 →
        </StickerBtn>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// 3. Listening
// ─────────────────────────────────────────────────────────────
function CListening() {
  const l = MOCK.listeningQ;
  return (
    <div style={cStyles.page}>
      <IOSStatusBar/>
      <div style={{ padding: '10px 18px 14px', display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{ width: 38, height: 38, borderRadius: '50%', background: PC.surface, border: `1px solid ${PC.line}`,
          display: 'flex', alignItems: 'center', justifyContent: 'center' }}>×</div>
        <div style={{ flex: 1, textAlign: 'center' }}>
          <div style={{ fontSize: 11, color: PC.brand, fontWeight: 800 }}>{l.part}</div>
          <div style={{ fontSize: 14, color: PC.ink, fontWeight: 800 }}>Q 14 / 39</div>
        </div>
        <CChip color={PC.streak} bg="#FFE0E9">⏱ 12:34</CChip>
      </div>

      {/* Player — bright pop */}
      <div style={{ margin: '6px 18px 18px', padding: '24px 22px', borderRadius: 32,
        background: `linear-gradient(135deg, ${PC.brand}, ${PC.accent})`,
        color: '#fff', position: 'relative', overflow: 'hidden',
        boxShadow: '0 12px 28px rgba(91,61,245,0.32)' }}>
        <svg width="200" height="200" viewBox="0 0 200 200" style={{ position: 'absolute', right: -40, top: -40, opacity: 0.18 }}>
          <circle cx="100" cy="100" r="80" fill="#fff"/>
          <circle cx="100" cy="100" r="50" fill="none" stroke="#fff" strokeWidth="2"/>
        </svg>
        <div style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: 14, marginBottom: 16 }}>
          <div style={{ width: 56, height: 56, borderRadius: '50%', background: 'rgba(255,255,255,0.22)',
            display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            {Ic.headphones('#fff', 26)}
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 15, fontWeight: 800 }}>Office Conversation 14</div>
            <div style={{ fontSize: 12, opacity: 0.85 }}>2 speakers · 0:38</div>
          </div>
          <div style={{ padding: '6px 10px', borderRadius: 10, background: 'rgba(255,255,255,0.2)', fontSize: 11, fontWeight: 800 }}>1.0×</div>
        </div>
        <div style={{ position: 'relative' }}>
          <Waveform progress={0.42} color="#fff" dim="rgba(255,255,255,0.3)" w={324} h={48}/>
        </div>
        <div style={{ position: 'relative', display: 'flex', justifyContent: 'space-between', marginTop: 6, fontSize: 11, opacity: 0.9, fontVariantNumeric: 'tabular-nums' }}>
          <span>0:16</span><span>0:38</span>
        </div>
        <div style={{ position: 'relative', display: 'flex', justifyContent: 'center', gap: 18, marginTop: 16, alignItems: 'center' }}>
          <div style={{ width: 38, height: 38, borderRadius: '50%', background: 'rgba(255,255,255,0.18)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 800 }}>−5s</div>
          <div style={{ width: 62, height: 62, borderRadius: '50%', background: '#fff',
            display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 6px 0 rgba(0,0,0,0.15)' }}>
            {Ic.pause(PC.brand, 24)}
          </div>
          <div style={{ width: 38, height: 38, borderRadius: '50%', background: 'rgba(255,255,255,0.18)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 800 }}>+5s</div>
        </div>
      </div>

      <div style={{ padding: '0 22px 14px' }}>
        <div style={{ fontSize: 17, fontWeight: 700, color: PC.ink, lineHeight: 1.4 }}>{l.q}</div>
      </div>

      <div style={{ padding: '0 18px', display: 'grid', gap: 10 }}>
        {l.options.map((o, i) => {
          const sel = i === 1;
          return (
            <div key={i} style={{ padding: '14px 16px', borderRadius: 18,
              background: sel ? PC.brand : PC.surface,
              border: `2px solid ${sel ? PC.brandDeep : PC.line}`,
              boxShadow: sel ? `0 5px 0 ${PC.brandDeep}` : 'none',
              display: 'flex', alignItems: 'center', gap: 12, color: sel ? '#fff' : PC.ink }}>
              <div style={{ width: 30, height: 30, borderRadius: '50%',
                background: sel ? 'rgba(255,255,255,0.22)' : PC.brandSoft,
                color: sel ? '#fff' : PC.brand,
                display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 13 }}>
                {o.k}
              </div>
              <div style={{ fontSize: 14, fontWeight: 700, flex: 1 }}>{o.en}</div>
            </div>
          );
        })}
      </div>

      <div style={{ position: 'absolute', bottom: 24, left: 18, right: 18, display: 'flex', gap: 10 }}>
        <button style={{ width: 56, height: 56, borderRadius: 18, border: `2px solid ${PC.line}`,
          background: PC.surface, fontSize: 18, color: PC.ink2 }}>🚩</button>
        <StickerBtn color={PC.brand} deep={PC.brandDeep} style={{ flex: 1 }}>下一題 →</StickerBtn>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// 4. Reading
// ─────────────────────────────────────────────────────────────
function CReading() {
  const r = MOCK.readingQ;
  return (
    <div style={cStyles.page}>
      <IOSStatusBar/>
      <div style={{ padding: '10px 18px 12px', display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{ width: 38, height: 38, borderRadius: '50%', background: PC.surface, border: `1px solid ${PC.line}`,
          display: 'flex', alignItems: 'center', justifyContent: 'center' }}>×</div>
        <div style={{ flex: 1, textAlign: 'center' }}>
          <div style={{ fontSize: 11, color: PC.brand, fontWeight: 800 }}>{r.part}</div>
          <div style={{ fontSize: 14, color: PC.ink, fontWeight: 800 }}>Q 22 / 54</div>
        </div>
        <CChip color={PC.streak} bg="#FFE0E9">⏱ 51:08</CChip>
      </div>

      <div style={{ padding: '0 18px 10px', display: 'flex', gap: 6 }}>
        {[' Passage', ' Question'].map((t, i) => (
          <div key={i} style={{ padding: '8px 14px', borderRadius: 12, fontSize: 12, fontWeight: 800,
            background: i === 0 ? PC.brand : PC.surface, color: i === 0 ? '#fff' : PC.ink2,
            border: `1.5px solid ${i === 0 ? PC.brand : PC.line}` }}>{t}</div>
        ))}
        <div style={{ flex: 1 }}/>
        <div style={{ padding: '8px 12px', borderRadius: 12, background: PC.surface, border: `1.5px solid ${PC.line}`, fontSize: 12, color: PC.ink2, fontWeight: 800 }}>Aa</div>
      </div>

      <div style={{ margin: '0 18px 14px', padding: '18px', borderRadius: 22, background: PC.surface,
        border: `2px solid ${PC.line}`, maxHeight: 290, overflow: 'auto' }}>
        <CChip color={PC.accent} bg="#FFE0E9">📋 NOTICE</CChip>
        <div style={{ marginTop: 12, fontSize: 14, lineHeight: 1.7, color: PC.ink }}>
          <div style={{ fontWeight: 800, marginBottom: 10, fontFamily: PC.display }}>NOTICE TO ALL EMPLOYEES</div>
          Beginning November 1, the staff cafeteria will undergo renovations to{' '}
          <mark style={{ background: '#FEF3C7', color: PC.ink, padding: '0 4px', borderRadius: 4 }}>expand seating capacity by 40%</mark>. During this six-week period, complimentary lunch vouchers will be distributed for use at participating restaurants within a two-block radius.
          <div style={{ marginTop: 10 }}>We apologize for any inconvenience and appreciate your patience.</div>
          <div style={{ marginTop: 6, color: PC.ink2, fontStyle: 'italic' }}>— HR Department</div>
        </div>
      </div>

      <div style={{ padding: '0 22px 10px' }}>
        <div style={{ fontSize: 15, fontWeight: 700, color: PC.ink }}>{r.q}</div>
      </div>
      <div style={{ padding: '0 18px', display: 'grid', gap: 7 }}>
        {r.options.map((o, i) => (
          <div key={i} style={{ padding: '11px 14px', borderRadius: 14,
            background: i === 1 ? PC.brand : PC.surface, border: `2px solid ${i === 1 ? PC.brandDeep : PC.line}`,
            boxShadow: i === 1 ? `0 4px 0 ${PC.brandDeep}` : 'none',
            display: 'flex', alignItems: 'center', gap: 10, color: i === 1 ? '#fff' : PC.ink }}>
            <div style={{ width: 24, height: 24, borderRadius: '50%', fontSize: 11, fontWeight: 800,
              background: i === 1 ? 'rgba(255,255,255,0.22)' : PC.brandSoft,
              color: i === 1 ? '#fff' : PC.brand,
              display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{o.k}</div>
            <div style={{ fontSize: 13, flex: 1, fontWeight: 600 }}>{o.en}</div>
          </div>
        ))}
      </div>

      <div style={{ position: 'absolute', bottom: 24, left: 18, right: 18, display: 'flex', gap: 10 }}>
        <button style={{ width: 60, height: 52, borderRadius: 16, border: `2px solid ${PC.line}`, background: PC.surface, fontSize: 12, color: PC.ink2, fontWeight: 800 }}>← 上題</button>
        <StickerBtn color={PC.brand} deep={PC.brandDeep} style={{ flex: 1, padding: 14, fontSize: 15 }}>下一題 →</StickerBtn>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// 5. Mock Result — Confetti vibes
// ─────────────────────────────────────────────────────────────
function CMockResult() {
  const m = MOCK.mockResult;
  return (
    <div style={cStyles.page}>
      <IOSStatusBar/>
      <div style={{ padding: '10px 18px 10px', display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{ width: 38, height: 38, borderRadius: '50%', background: PC.surface, border: `1px solid ${PC.line}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>←</div>
        <div style={{ flex: 1, fontSize: 16, fontWeight: 800, color: PC.ink, textAlign: 'center' }}>模擬考結果</div>
        <div style={{ width: 38 }}/>
      </div>

      {/* hero */}
      <div style={{ margin: '0 18px 16px', padding: '26px 22px', borderRadius: 32, position: 'relative', overflow: 'hidden',
        background: `linear-gradient(135deg, ${PC.brand}, ${PC.accent})`, color: '#fff', textAlign: 'center',
        boxShadow: '0 14px 30px rgba(91,61,245,0.32)' }}>
        {/* confetti */}
        <svg width="360" height="180" viewBox="0 0 360 180" style={{ position: 'absolute', inset: 0, opacity: 0.85 }}>
          {[
            ['rect', 30, 30, '#FFD86B', 8, 8, 25],
            ['rect', 320, 40, '#86EFAC', 12, 4, -15],
            ['circle', 60, 80, '#FFD86B', 5],
            ['circle', 310, 90, '#86EFAC', 4],
            ['rect', 80, 130, '#FFE0E9', 10, 4, 30],
            ['circle', 340, 140, '#FFD86B', 6],
            ['rect', 18, 150, '#5B98F5', 8, 8, 15],
            ['circle', 280, 22, '#FFE0E9', 4],
          ].map((d, i) => d[0] === 'rect'
            ? <rect key={i} x={d[1]} y={d[2]} width={d[4]} height={d[5]} fill={d[3]} transform={`rotate(${d[6]} ${d[1]} ${d[2]})`}/>
            : <circle key={i} cx={d[1]} cy={d[2]} r={d[4]} fill={d[3]}/>
          )}
        </svg>
        <div style={{ position: 'relative' }}>
          <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: 2, textTransform: 'uppercase', opacity: 0.95 }}>🎉 個人新高 🎉</div>
          <div style={{ fontSize: 72, fontWeight: 800, fontFamily: PC.display, lineHeight: 1.05, margin: '6px 0' }}>{m.total}</div>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 5, padding: '5px 12px', borderRadius: 999,
            background: 'rgba(255,255,255,0.22)', fontSize: 12, fontWeight: 800 }}>
            ↗ +{m.delta} 比上次進步
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-around', marginTop: 18, paddingTop: 16, borderTop: '1px solid rgba(255,255,255,0.25)' }}>
            <div>
              <div style={{ fontSize: 10, opacity: 0.9, fontWeight: 800, letterSpacing: 1.5 }}>LISTENING</div>
              <div style={{ fontSize: 26, fontWeight: 800, fontFamily: PC.display }}>{m.listen}<span style={{ fontSize: 12, opacity: 0.7 }}>/495</span></div>
            </div>
            <div style={{ width: 1, background: 'rgba(255,255,255,0.25)' }}/>
            <div>
              <div style={{ fontSize: 10, opacity: 0.9, fontWeight: 800, letterSpacing: 1.5 }}>READING</div>
              <div style={{ fontSize: 26, fontWeight: 800, fontFamily: PC.display }}>{m.read}<span style={{ fontSize: 12, opacity: 0.7 }}>/495</span></div>
            </div>
          </div>
        </div>
      </div>

      {/* rewards row */}
      <div style={{ margin: '0 18px 14px', display: 'flex', gap: 8 }}>
        {[
          { ic: Ic.gem(PC.gem, 20), v: '+25', l: '寶石', c: PC.gem, bg: '#D9F4F8' },
          { ic: Ic.coin(PC.gold, 20), v: '+180', l: '金幣', c: PC.gold, bg: '#FEF3C7' },
          { ic: Ic.spark(PC.brand, 16), v: '+650', l: 'XP', c: PC.brand, bg: PC.brandSoft },
        ].map((r, i) => (
          <div key={i} style={{ flex: 1, padding: '12px 8px', borderRadius: 18, background: r.bg, textAlign: 'center' }}>
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 4 }}>{r.ic}</div>
            <div style={{ fontSize: 18, fontWeight: 800, color: r.c, fontFamily: PC.display }}>{r.v}</div>
            <div style={{ fontSize: 11, color: PC.ink2, fontWeight: 700 }}>{r.l}</div>
          </div>
        ))}
      </div>

      {/* breakdown */}
      <div style={{ margin: '0 18px 14px', padding: '16px 18px 12px', borderRadius: 22, background: PC.surface, border: `1.5px solid ${PC.line}` }}>
        <div style={{ fontSize: 14, fontWeight: 800, color: PC.ink, marginBottom: 10 }}>分項表現</div>
        <div style={{ display: 'grid', gap: 8 }}>
          {m.breakdown.map((b) => (
            <div key={b.part} style={{ display: 'grid', gridTemplateColumns: '64px 1fr 50px', gap: 10, alignItems: 'center' }}>
              <div>
                <div style={{ fontSize: 11, fontWeight: 800, color: PC.ink }}>{b.part}</div>
                <div style={{ fontSize: 10, color: PC.ink3 }}>{b.name}</div>
              </div>
              <div style={{ height: 8, borderRadius: 4, background: PC.bg, overflow: 'hidden' }}>
                <div style={{ width: `${b.acc*100}%`, height: '100%', borderRadius: 4,
                  background: b.acc > 0.85 ? PC.success : b.acc > 0.8 ? PC.brand : PC.streak }}/>
              </div>
              <div style={{ fontSize: 12, fontWeight: 800, color: PC.ink, textAlign: 'right', fontVariantNumeric: 'tabular-nums' }}>{b.score}/{b.max}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ position: 'absolute', bottom: 24, left: 18, right: 18, display: 'flex', gap: 10 }}>
        <button style={{ flex: 1, padding: '14px', borderRadius: 16, border: `2px solid ${PC.line}`, background: PC.surface, color: PC.ink, fontSize: 14, fontWeight: 800,
          boxShadow: `0 4px 0 ${PC.line}` }}>檢視錯題</button>
        <StickerBtn color={PC.brand} deep={PC.brandDeep} style={{ flex: 1, padding: 14, fontSize: 14 }}>再考一次</StickerBtn>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// 6. Mistakes
// ─────────────────────────────────────────────────────────────
function CMistakes() {
  return (
    <div style={cStyles.page}>
      <IOSStatusBar/>
      <CTopBar title="錯題複習" sub="27 題待解 ✏️"
        right={<div style={{ width: 38, height: 38, borderRadius: '50%', background: PC.surface, border: `1px solid ${PC.line}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{Ic.filter(PC.ink2, 18)}</div>}/>

      <div style={{ padding: '0 18px 12px', display: 'flex', gap: 6, overflowX: 'auto' }}>
        {['全部 27', 'Part 5  9', 'Part 7  6', 'Part 4  5', '單字 7'].map((t, i) => (
          <div key={i} style={{ padding: '8px 14px', borderRadius: 999, fontSize: 12, fontWeight: 800, whiteSpace: 'nowrap',
            background: i === 0 ? PC.brand : PC.surface, color: i === 0 ? '#fff' : PC.ink2,
            border: `1.5px solid ${i === 0 ? PC.brandDeep : PC.line}`,
            boxShadow: i === 0 ? `0 3px 0 ${PC.brandDeep}` : 'none' }}>{t}</div>
        ))}
      </div>

      <div style={{ margin: '0 18px 14px', padding: '14px 16px', borderRadius: 18,
        background: '#FFE6F0', border: `1.5px dashed ${PC.accent}88`,
        display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{ width: 32, height: 32, borderRadius: '50%', background: PC.accent, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          {Ic.ai('#fff', 16)}
        </div>
        <div style={{ flex: 1, fontSize: 12, fontWeight: 600, color: PC.ink, lineHeight: 1.4 }}>
          <b style={{ color: PC.accent }}>AI 觀察:</b> 詞性混淆是你最常見錯誤 (43%) · 已生成 10 題練習
        </div>
      </div>

      <div style={{ padding: '0 18px 100px', display: 'grid', gap: 10 }}>
        {MOCK.mistakes.map((m) => (
          <div key={m.id} style={{ background: PC.surface, borderRadius: 20, padding: '14px 16px',
            border: `1.5px solid ${PC.line}` }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
              <div style={{ display: 'flex', gap: 6 }}>
                <CChip color={PC.brand}>{m.tag}</CChip>
                <CChip color={PC.ink2} bg="#EFECF6">{m.topic}</CChip>
              </div>
              <span style={{ fontSize: 11, color: PC.ink3, fontWeight: 600 }}>{m.date}</span>
            </div>
            <div style={{ fontSize: 14, color: PC.ink, fontWeight: 600, lineHeight: 1.45, marginBottom: 10 }}>{m.q}</div>
            <div style={{ display: 'flex', gap: 8, fontSize: 12 }}>
              <div style={{ flex: 1, padding: '10px', borderRadius: 12, background: '#FEE2E2', color: '#B91C1C' }}>
                <div style={{ fontSize: 10, fontWeight: 800, opacity: 0.7 }}>你的答案</div>
                <div style={{ fontWeight: 700, marginTop: 2, textDecoration: 'line-through' }}>{m.user}</div>
              </div>
              <div style={{ flex: 1, padding: '10px', borderRadius: 12, background: '#DCFCE7', color: '#15803D' }}>
                <div style={{ fontSize: 10, fontWeight: 800, opacity: 0.7 }}>正確答案</div>
                <div style={{ fontWeight: 700, marginTop: 2 }}>{m.ans}</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <CBottomTab active="study"/>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// 7. Plan
// ─────────────────────────────────────────────────────────────
function CPlan() {
  return (
    <div style={cStyles.page}>
      <IOSStatusBar/>
      <CTopBar title="38 天衝 850 ⚡" sub="個人化學習計畫"
        right={<div style={{ width: 38, height: 38, borderRadius: '50%', background: PC.brandSoft, border: `1px solid ${PC.brand}55`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{Ic.ai(PC.brand, 18)}</div>}/>

      <div style={{ margin: '0 18px 16px', padding: '18px', borderRadius: 22, background: PC.surface, border: `2px solid ${PC.line}` }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
          <div>
            <div style={{ fontSize: 11, color: PC.brand, fontWeight: 800 }}>WEEK 3 / 6</div>
            <div style={{ fontSize: 22, fontWeight: 800, fontFamily: PC.display, color: PC.ink, marginTop: 2 }}>第 17 天 🎯</div>
          </div>
          <CChip color={PC.success} bg="#DCFCE7">✓ 超前 2 天</CChip>
        </div>
        <div style={{ display: 'flex', gap: 4 }}>
          {Array.from({ length: 38 }).map((_, i) => (
            <div key={i} style={{ flex: 1, height: 10, borderRadius: 3,
              background: i < 17 ? PC.brand : i === 17 ? PC.accent : '#EFECF6' }}/>
          ))}
        </div>
      </div>

      <div style={{ padding: '0 22px 8px', fontSize: 14, fontWeight: 800, color: PC.ink }}>本週重點</div>
      <div style={{ padding: '0 18px 100px', display: 'grid', gap: 10 }}>
        {[
          { day: '今天', date: '10/24', focus: 'Part 7 推論題 + 商務單字 30 字', time: '50 min', xp: 180, status: 'active', em: '🔥' },
          { day: '明天', date: '10/25', focus: 'Part 3 短對話 · 速度 1.2×', time: '40 min', xp: 150, em: '🎧' },
          { day: '週三', date: '10/26', focus: 'AI 商務情境對話練習', time: '25 min', xp: 100, em: '🤖' },
          { day: '週四', date: '10/27', focus: 'Part 5 文法錯題重做', time: '30 min', xp: 120, em: '📚' },
          { day: '週五', date: '10/28', focus: '迷你模擬考 (50 題)', time: '60 min', xp: 220, milestone: true, em: '🏆' },
        ].map((d, i) => (
          <div key={i} style={{ display: 'flex', gap: 12 }}>
            <div style={{ width: 52, textAlign: 'center', flexShrink: 0 }}>
              <div style={{ fontSize: 22, marginBottom: 0 }}>{d.em}</div>
              <div style={{ fontSize: 10, fontWeight: 800, color: PC.ink3 }}>{d.date}</div>
            </div>
            <div style={{ flex: 1, padding: '13px 14px', borderRadius: 18,
              background: d.status === 'active' ? PC.brand : PC.surface,
              border: `2px solid ${d.status === 'active' ? PC.brandDeep : PC.line}`,
              boxShadow: d.status === 'active' ? `0 4px 0 ${PC.brandDeep}` : 'none',
              color: d.status === 'active' ? '#fff' : PC.ink }}>
              <div style={{ fontSize: 14, fontWeight: 700, lineHeight: 1.35 }}>
                {d.milestone && <span style={{ fontSize: 10, marginRight: 6, padding: '2px 6px', borderRadius: 6, background: '#FEF3C7', color: '#92400E', fontWeight: 800 }}>BOSS</span>}
                {d.focus}
              </div>
              <div style={{ display: 'flex', gap: 10, marginTop: 6, fontSize: 11, color: d.status === 'active' ? 'rgba(255,255,255,0.9)' : PC.ink2, fontWeight: 700 }}>
                <span>⏱ {d.time}</span>
                <span>⚡ +{d.xp} XP</span>
                {d.status === 'active' && <span style={{ marginLeft: 'auto', fontWeight: 800 }}>開始 →</span>}
              </div>
            </div>
          </div>
        ))}
      </div>
      <CBottomTab active="plan"/>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// 8. Profile
// ─────────────────────────────────────────────────────────────
function CProfile() {
  const u = MOCK.user;
  return (
    <div style={cStyles.page}>
      <IOSStatusBar/>

      <div style={{ paddingTop: 56, paddingBottom: 80, position: 'relative',
        background: `linear-gradient(180deg, ${PC.brandSoft} 0%, ${PC.bg} 100%)`, textAlign: 'center' }}>
        {/* confetti dots */}
        <svg width="402" height="200" viewBox="0 0 402 200" style={{ position: 'absolute', inset: 0, opacity: 0.6 }}>
          {[[60,40,'#FF7AB3',5],[340,60,'#5B98F5',6],[80,140,'#22C55E',4],[330,150,'#F59E0B',5],[200,30,'#A78BFA',4]].map((d,i) =>
            <circle key={i} cx={d[0]} cy={d[1]} r={d[3]} fill={d[2]}/>
          )}
        </svg>
        <div style={{ position: 'relative' }}>
          <div style={{ position: 'relative', width: 96, height: 96, margin: '0 auto 12px' }}>
            <div style={{ width: '100%', height: '100%', borderRadius: '50%',
              background: `linear-gradient(135deg, ${PC.brand}, ${PC.accent})`,
              display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 36, fontWeight: 800,
              color: '#fff', fontFamily: PC.display,
              boxShadow: '0 12px 24px rgba(91,61,245,0.32)', border: '4px solid #fff' }}>T</div>
            <div style={{ position: 'absolute', bottom: -4, right: -4, padding: '4px 10px', borderRadius: 999,
              background: PC.gold, color: '#fff', fontSize: 11, fontWeight: 800, border: '3px solid #fff' }}>Lv.{u.level}</div>
          </div>
          <div style={{ fontSize: 22, fontWeight: 800, color: PC.ink, fontFamily: PC.display }}>{u.name}</div>
          <div style={{ fontSize: 13, color: PC.ink2, fontWeight: 600 }}>加入 312 天 · 排名 #28 🏆</div>
        </div>
      </div>

      <div style={{ margin: '-60px 18px 16px', padding: '18px 14px', borderRadius: 24,
        background: PC.surface, border: `2px solid ${PC.line}`,
        boxShadow: '0 14px 30px rgba(91,61,245,0.1)',
        display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 4 }}>
        {[
          { l: '預估分', v: u.currentScore, c: PC.brand, em: '🎯' },
          { l: '連擊', v: u.streak, c: PC.streak, em: '🔥' },
          { l: '寶石', v: u.gems, c: PC.gem, em: '💎' },
          { l: '徽章', v: '24', c: PC.gold, em: '🏅' },
        ].map((s, i) => (
          <div key={i} style={{ textAlign: 'center', borderLeft: i > 0 ? `1px solid ${PC.line}` : 'none' }}>
            <div style={{ fontSize: 16, marginBottom: 2 }}>{s.em}</div>
            <div style={{ fontSize: 20, fontWeight: 800, fontFamily: PC.display, color: s.c }}>{s.v}</div>
            <div style={{ fontSize: 10, color: PC.ink2, fontWeight: 600 }}>{s.l}</div>
          </div>
        ))}
      </div>

      <div style={{ margin: '0 18px 16px', padding: '16px 18px', borderRadius: 22, background: PC.surface, border: `1.5px solid ${PC.line}` }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
          <div style={{ fontSize: 14, fontWeight: 800, color: PC.ink }}>分數趨勢 📈</div>
          <CChip color={PC.success} bg="#DCFCE7">↗ +130</CChip>
        </div>
        <svg width="100%" height="100" viewBox="0 0 320 100" preserveAspectRatio="none">
          <defs>
            <linearGradient id="cGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={PC.brand} stopOpacity="0.3"/>
              <stop offset="100%" stopColor={PC.brand} stopOpacity="0"/>
            </linearGradient>
          </defs>
          <path d="M0 70 L60 55 L120 48 L180 40 L240 30 L320 22" stroke={PC.brand} strokeWidth="3" fill="none" strokeLinecap="round"/>
          <path d="M0 70 L60 55 L120 48 L180 40 L240 30 L320 22 L320 100 L0 100 Z" fill="url(#cGrad)"/>
          <path d="M0 85 L60 78 L120 72 L180 65 L240 55 L320 42" stroke={PC.accent} strokeWidth="3" fill="none" strokeLinecap="round"/>
          {[[0,70],[60,55],[120,48],[180,40],[240,30],[320,22]].map((p, i) => (
            <circle key={i} cx={p[0]} cy={p[1]} r="4" fill="#fff" stroke={PC.brand} strokeWidth="2.5"/>
          ))}
        </svg>
        <div style={{ display: 'flex', gap: 16, marginTop: 4 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 11, color: PC.ink2, fontWeight: 700 }}>
            <div style={{ width: 10, height: 3, background: PC.brand, borderRadius: 2 }}/>Listening
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 11, color: PC.ink2, fontWeight: 700 }}>
            <div style={{ width: 10, height: 3, background: PC.accent, borderRadius: 2 }}/>Reading
          </div>
        </div>
      </div>

      <div style={{ padding: '0 22px 8px', fontSize: 14, fontWeight: 800, color: PC.ink, display: 'flex', justifyContent: 'space-between' }}>
        <span>成就徽章 🏅</span><span style={{ fontSize: 12, color: PC.brand, fontWeight: 700 }}>看全部 →</span>
      </div>
      <div style={{ margin: '0 18px 100px', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
        {MOCK.achievements.map((a) => {
          const bg = a.earned ? (a.rare === 'epic' ? '#FFE0E9' : a.rare === 'rare' ? PC.brandSoft : '#FEF3C7') : '#EFECF6';
          const border = a.earned ? (a.rare === 'epic' ? PC.accent : a.rare === 'rare' ? PC.brand : PC.gold) : '#D6D2E5';
          return (
            <div key={a.id} style={{ padding: '14px 8px 10px', borderRadius: 18, textAlign: 'center',
              background: bg, border: `2px solid ${border}`,
              boxShadow: a.earned ? `0 4px 0 ${border}55` : 'none',
              opacity: a.earned ? 1 : 0.5 }}>
              <div style={{ fontSize: 36, marginBottom: 2, filter: a.earned ? 'none' : 'grayscale(1)' }}>{a.emoji}</div>
              <div style={{ fontSize: 11, fontWeight: 800, color: PC.ink }}>{a.name}</div>
              {a.rare === 'epic' && <div style={{ fontSize: 9, color: PC.accent, fontWeight: 800, marginTop: 2 }}>★ EPIC</div>}
              {a.rare === 'rare' && <div style={{ fontSize: 9, color: PC.brand, fontWeight: 800, marginTop: 2 }}>RARE</div>}
            </div>
          );
        })}
      </div>

      <CBottomTab active="me"/>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// 9. Login
// ─────────────────────────────────────────────────────────────
function CLogin() {
  return (
    <div style={{ ...cStyles.page, overflow: 'hidden' }}>
      <IOSStatusBar/>
      {/* sticker deco */}
      <svg width="402" height="300" viewBox="0 0 402 300" style={{ position: 'absolute', top: 30, left: 0, opacity: 0.6 }}>
        <circle cx="60" cy="80" r="40" fill={PC.brandSoft}/>
        <circle cx="340" cy="60" r="30" fill="#FFE0E9"/>
        <circle cx="380" cy="200" r="20" fill="#FEF3C7"/>
        <circle cx="30" cy="240" r="25" fill="#DCFCE7"/>
        {/* dots */}
        {[[120,50,'#FF7AB3',4],[250,40,'#5B98F5',5],[200,140,PC.brand,3]].map((d,i) =>
          <circle key={i} cx={d[0]} cy={d[1]} r={d[3]} fill={d[2]}/>
        )}
      </svg>

      <div style={{ padding: '70px 32px 28px', textAlign: 'center', position: 'relative' }}>
        <div style={{ width: 76, height: 76, borderRadius: 24, margin: '0 auto 18px',
          background: `linear-gradient(135deg, ${PC.brand}, ${PC.accent})`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: `0 8px 0 ${PC.brandDeep}, 0 12px 30px rgba(91,61,245,0.32)` }}>
          <span style={{ fontSize: 36, fontWeight: 800, fontFamily: PC.display, color: '#fff' }}>T</span>
        </div>
        <div style={{ fontSize: 30, fontWeight: 800, fontFamily: PC.display, color: PC.ink, letterSpacing: -0.5 }}>歡迎回來!</div>
        <div style={{ fontSize: 14, color: PC.ink2, marginTop: 6, fontWeight: 500 }}>來繼續挑戰 850+ 🎯</div>
      </div>

      <div style={{ margin: '0 22px', padding: '24px 22px', borderRadius: 28,
        background: PC.surface, border: `2px solid ${PC.line}`,
        boxShadow: '0 16px 40px rgba(91,61,245,0.12)' }}>
        <div style={{ fontSize: 12, color: PC.ink2, fontWeight: 800, marginBottom: 6 }}>📧 EMAIL</div>
        <div style={{ padding: '13px 14px', borderRadius: 14, background: PC.bg, border: `1.5px solid ${PC.line}`,
          fontSize: 15, color: PC.ink, fontWeight: 600, marginBottom: 14 }}>tina.chen@gmail.com</div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
          <div style={{ fontSize: 12, color: PC.ink2, fontWeight: 800 }}>🔒 PASSWORD</div>
          <div style={{ fontSize: 11, color: PC.brand, fontWeight: 700 }}>忘記密碼?</div>
        </div>
        <div style={{ padding: '13px 14px', borderRadius: 14, background: PC.bg, border: `2px solid ${PC.brand}`,
          fontSize: 15, color: PC.ink, display: 'flex', justifyContent: 'space-between' }}>
          <span>•••••••••</span>{Ic.lock(PC.brand, 16)}
        </div>

        <StickerBtn color={PC.brand} deep={PC.brandDeep} style={{ width: '100%', marginTop: 18 }}>
          登入 ✨
        </StickerBtn>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10, margin: '18px 0 14px' }}>
          <div style={{ flex: 1, height: 1, background: PC.line }}/>
          <div style={{ fontSize: 11, color: PC.ink3, fontWeight: 700 }}>或使用</div>
          <div style={{ flex: 1, height: 1, background: PC.line }}/>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          {['🍎', 'G', 'f'].map((s, i) => (
            <div key={i} style={{ flex: 1, padding: '12px', borderRadius: 14, background: PC.bg, border: `1.5px solid ${PC.line}`,
              fontSize: 18, textAlign: 'center', fontWeight: 800, color: PC.ink }}>{s}</div>
          ))}
        </div>
      </div>

      <div style={{ position: 'absolute', bottom: 38, left: 0, right: 0, textAlign: 'center', fontSize: 13, color: PC.ink2 }}>
        新朋友? <b style={{ color: PC.brand }}>立即註冊 · 送 100💎</b>
      </div>
    </div>
  );
}

Object.assign(window, {
  CDashboard, CVocab, CListening, CReading, CMockResult, CMistakes, CPlan, CProfile, CLogin,
});
