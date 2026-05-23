// Style B — Premium Dark: gamified, neon, gem-driven
// Deep purple/navy background with violet + cyan accents. Feels like a game HUD.

const PB = window.PaletteB;

const bStyles = {
  page: { minHeight: '100%', background: PB.bg, fontFamily: PB.font, color: PB.ink, position: 'relative' },
};

function BPill({ children, color = PB.brand, bg }) {
  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: 5, padding: '5px 10px', borderRadius: 999,
      background: bg || PB.brandSoft, color, fontSize: 12, fontWeight: 800,
      border: `1px solid ${color}33` }}>{children}</div>
  );
}

function BTopBar({ title, sub, right }) {
  return (
    <div style={{ padding: '60px 22px 14px', display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
      <div>
        {sub && <div style={{ fontSize: 11, color: PB.brand, fontWeight: 800, letterSpacing: 2, textTransform: 'uppercase', marginBottom: 4 }}>{sub}</div>}
        <div style={{ fontSize: 28, fontWeight: 800, fontFamily: PB.display, letterSpacing: -0.5, color: PB.ink }}>{title}</div>
      </div>
      {right}
    </div>
  );
}

function BBottomTab({ active }) {
  const items = [
    { k: 'home', icon: Ic.home, label: '首頁' },
    { k: 'study', icon: Ic.book, label: '學習' },
    { k: 'plan', icon: Ic.calendar, label: '計畫' },
    { k: 'me', icon: Ic.user, label: '我' },
  ];
  return (
    <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '8px 10px 28px',
      background: 'rgba(11,10,20,0.85)', backdropFilter: 'blur(20px)',
      borderTop: `1px solid ${PB.line}`, display: 'flex', justifyContent: 'space-around' }}>
      {items.map((it) => {
        const on = it.k === active;
        return (
          <div key={it.k} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, padding: '6px 12px', borderRadius: 14,
            background: on ? PB.brandSoft : 'transparent' }}>
            {it.icon(on ? PB.brand : PB.ink3, 22)}
            <div style={{ fontSize: 11, fontWeight: 700, color: on ? PB.brand : PB.ink3 }}>{it.label}</div>
          </div>
        );
      })}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// 1. Dashboard — Game HUD style
// ─────────────────────────────────────────────────────────────
function BDashboard() {
  const u = MOCK.user;
  const goalPct = (u.currentScore - 400) / (u.goal - 400);
  return (
    <div style={bStyles.page}>
      <IOSStatusBar dark/>

      {/* Game HUD */}
      <div style={{ padding: '8px 18px 14px', display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{ position: 'relative' }}>
          <div style={{ width: 48, height: 48, borderRadius: 16,
            background: `linear-gradient(135deg, ${PB.brand}, ${PB.brandDeep})`,
            display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 800, fontSize: 20,
            boxShadow: `0 0 24px ${PB.brand}99` }}>T</div>
          <div style={{ position: 'absolute', bottom: -4, right: -4, width: 22, height: 22, borderRadius: 8,
            background: PB.gold, color: '#000', fontSize: 11, fontWeight: 800,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            border: `2px solid ${PB.bg}` }}>{u.level}</div>
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 13, color: PB.ink, fontWeight: 800 }}>Tina Chen</div>
          {/* XP bar */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 4 }}>
            <div style={{ flex: 1, height: 6, borderRadius: 3, background: 'rgba(255,255,255,0.08)', overflow: 'hidden' }}>
              <div style={{ width: `${(u.xp/u.xpToNext)*100}%`, height: '100%',
                background: `linear-gradient(90deg, ${PB.brand}, ${PB.accent})` }}/>
            </div>
            <div style={{ fontSize: 10, color: PB.ink2, fontWeight: 700, fontVariantNumeric: 'tabular-nums' }}>{u.xp}/{u.xpToNext}</div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 6 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 3, padding: '5px 9px', borderRadius: 10,
            background: PB.card, border: `1px solid ${PB.line}`, fontSize: 12, fontWeight: 800, color: PB.streak }}>
            {Ic.fire(PB.streak, 14)} {u.streak}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 3, padding: '5px 9px', borderRadius: 10,
            background: PB.card, border: `1px solid ${PB.line}`, fontSize: 12, fontWeight: 800, color: PB.gem }}>
            {Ic.gem(PB.gem)} {u.gems}
          </div>
        </div>
      </div>

      {/* Goal hero — neon panel */}
      <div style={{ margin: '4px 18px 16px', padding: '20px 22px 22px', borderRadius: 28, position: 'relative',
        background: PB.card, border: `1px solid ${PB.brandSoft}`, overflow: 'hidden' }}>
        {/* glow */}
        <div style={{ position: 'absolute', top: -100, right: -50, width: 220, height: 220, borderRadius: '50%',
          background: `radial-gradient(${PB.brand}50, transparent 60%)` }}/>
        <div style={{ position: 'absolute', bottom: -80, left: -30, width: 180, height: 180, borderRadius: '50%',
          background: `radial-gradient(${PB.accent}40, transparent 60%)` }}/>
        <div style={{ position: 'relative', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
          <div>
            <div style={{ fontSize: 10, color: PB.accent, fontWeight: 800, letterSpacing: 2, textTransform: 'uppercase' }}>NEXT BOSS</div>
            <div style={{ fontSize: 13, color: PB.ink2, marginTop: 4 }}>目標分數 850</div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, marginTop: 8 }}>
              <div style={{ fontSize: 56, fontWeight: 800, fontFamily: PB.display, lineHeight: 1, color: PB.ink,
                textShadow: `0 0 20px ${PB.brand}66` }}>{u.currentScore}</div>
              <div style={{ fontSize: 14, color: PB.success, fontWeight: 800 }}>↗ +30</div>
            </div>
            <div style={{ fontSize: 12, color: PB.ink2, marginTop: 2 }}>還差 <b style={{ color: PB.brand }}>{u.goal - u.currentScore}</b> 分</div>
          </div>
          <Ring size={88} stroke={8} value={goalPct} color={PB.brand} track="rgba(255,255,255,0.08)">
            <div style={{ fontSize: 16, fontWeight: 800, color: PB.ink }}>{Math.round(goalPct*100)}%</div>
            <div style={{ fontSize: 9, color: PB.ink2 }}>到目標</div>
          </Ring>
        </div>
        <div style={{ position: 'relative', marginTop: 16, padding: 12, borderRadius: 12,
          background: 'rgba(34, 211, 238, 0.08)', border: `1px solid ${PB.accent}33`,
          display: 'flex', alignItems: 'center', gap: 10 }}>
          {Ic.ai(PB.accent, 18)}
          <div style={{ flex: 1, fontSize: 12, color: PB.ink2, lineHeight: 1.4 }}>
            預估 <b style={{ color: PB.ink }}>38 天</b> 達標 · 持續每日 30 分鐘
          </div>
          {Ic.arrowR(PB.accent, 16)}
        </div>
      </div>

      {/* Daily quests */}
      <div style={{ padding: '0 22px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
        <div style={{ fontSize: 16, fontWeight: 800, fontFamily: PB.display, color: PB.ink }}>每日任務</div>
        <BPill color={PB.success} bg="rgba(52,211,153,0.12)">2/4 已完成</BPill>
      </div>
      <div style={{ padding: '0 18px 14px', display: 'grid', gap: 10 }}>
        {MOCK.todayTasks.map((t, i) => {
          const pct = t.done / t.target;
          const done = t.complete;
          return (
            <div key={t.id} style={{ background: PB.card, borderRadius: 18, padding: '14px 16px',
              border: `1px solid ${done ? PB.success + '55' : PB.line}`,
              display: 'flex', alignItems: 'center', gap: 14 }}>
              <div style={{ width: 44, height: 44, borderRadius: 12,
                background: done ? PB.success : PB.brandSoft,
                boxShadow: done ? `0 0 16px ${PB.success}66` : 'none',
                display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {done ? Ic.check('#0B0A14', 22) : Ic[t.icon](PB.brand, 22)}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                  <div style={{ fontSize: 15, fontWeight: 700, color: PB.ink }}>{t.name}</div>
                  <div style={{ fontSize: 11, color: PB.ink2, fontWeight: 700, fontVariantNumeric: 'tabular-nums' }}>{t.done}/{t.target}</div>
                </div>
                <div style={{ height: 4, borderRadius: 2, background: 'rgba(255,255,255,0.06)', overflow: 'hidden' }}>
                  <div style={{ width: `${pct*100}%`, height: '100%',
                    background: done ? PB.success : `linear-gradient(90deg, ${PB.brand}, ${PB.accent})` }}/>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                {Ic.spark(PB.gold, 12)}<span style={{ color: PB.gold, fontWeight: 800, fontSize: 12 }}>{t.xp}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* AI shortcut */}
      <div style={{ margin: '4px 18px 14px', padding: '14px 16px', borderRadius: 20,
        background: `linear-gradient(135deg, ${PB.accent}22, ${PB.brand}22)`, border: `1px solid ${PB.accent}55`,
        display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{ width: 40, height: 40, borderRadius: 12, background: PB.accent,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: `0 0 18px ${PB.accent}88` }}>{Ic.ai('#0B0A14', 20)}</div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 13, fontWeight: 800, color: PB.ink }}>AI 商務情境對話</div>
          <div style={{ fontSize: 11, color: PB.ink2 }}>場景: 跨國會議主持 (Hard)</div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 3, padding: '4px 8px', borderRadius: 8, background: 'rgba(255,255,255,0.08)' }}>
          {Ic.gem(PB.gem, 12)}<span style={{ color: PB.gem, fontWeight: 800, fontSize: 11 }}>15</span>
        </div>
      </div>

      {/* Leaderboard preview */}
      <div style={{ margin: '0 18px 100px', padding: '14px 16px', borderRadius: 18, background: PB.card, border: `1px solid ${PB.line}` }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
          <div style={{ fontSize: 14, fontWeight: 800, color: PB.ink }}>🏆 本週排行 · 鑽石聯盟</div>
          <div style={{ fontSize: 11, color: PB.brand, fontWeight: 700 }}>看全部 →</div>
        </div>
        {[
          { r: 1, n: 'Kevin L.', xp: 4820, you: false, color: PB.gold },
          { r: 2, n: 'Tina Chen', xp: 4340, you: true, color: '#C0C0C0' },
          { r: 3, n: 'Wendy K.', xp: 3920, you: false, color: '#CD7F32' },
        ].map((u) => (
          <div key={u.r} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '6px 0' }}>
            <div style={{ width: 24, height: 24, borderRadius: 8, background: u.color,
              display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#000', fontWeight: 800, fontSize: 12 }}>{u.r}</div>
            <div style={{ flex: 1, fontSize: 13, fontWeight: u.you ? 800 : 600, color: u.you ? PB.brand : PB.ink }}>
              {u.n}{u.you && <span style={{ marginLeft: 6, fontSize: 10, color: PB.accent }}>YOU</span>}
            </div>
            <div style={{ fontSize: 12, fontWeight: 800, color: PB.ink2, fontVariantNumeric: 'tabular-nums' }}>{u.xp} XP</div>
          </div>
        ))}
      </div>

      <BBottomTab active="home"/>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// 2. Vocab
// ─────────────────────────────────────────────────────────────
function BVocab() {
  const v = MOCK.vocabCard;
  return (
    <div style={bStyles.page}>
      <IOSStatusBar dark/>
      <div style={{ padding: '10px 18px 16px', display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{ width: 38, height: 38, borderRadius: 12, background: PB.card, border: `1px solid ${PB.line}`,
          display: 'flex', alignItems: 'center', justifyContent: 'center', color: PB.ink2 }}>←</div>
        <div style={{ flex: 1 }}>
          <div style={{ height: 8, borderRadius: 4, background: 'rgba(255,255,255,0.06)', overflow: 'hidden' }}>
            <div style={{ width: '60%', height: '100%', background: `linear-gradient(90deg, ${PB.brand}, ${PB.accent})`,
              boxShadow: `0 0 8px ${PB.brand}` }}/>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 4, fontSize: 11, color: PB.ink2, fontWeight: 700 }}>
            <span>第 18 / 30 題</span><span style={{ color: PB.brand }}>連對 7 ⚡</span>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 3, padding: '5px 9px', borderRadius: 999,
          background: 'rgba(251,146,60,0.15)', color: PB.streak, fontSize: 12, fontWeight: 800 }}>
          {Ic.fire(PB.streak, 12)} 47
        </div>
      </div>

      {/* Card */}
      <div style={{ margin: '10px 18px 16px', padding: '28px 22px', borderRadius: 28,
        background: `linear-gradient(135deg, ${PB.card} 0%, #251F35 100%)`,
        border: `1px solid ${PB.brandSoft}`, position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: -40, right: -40, width: 180, height: 180, borderRadius: '50%',
          background: `radial-gradient(${PB.brand}55, transparent 60%)` }}/>
        <div style={{ position: 'relative' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 14 }}>
            <BPill color={PB.gold} bg="rgba(252,211,77,0.12)">★★★★★ TOEIC</BPill>
            <div style={{ fontSize: 11, color: PB.ink3, fontWeight: 600 }}>已看 124 次</div>
          </div>
          <div style={{ fontSize: 38, fontWeight: 800, fontFamily: PB.display, color: PB.ink, letterSpacing: -0.5 }}>{v.word}</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 6 }}>
            <span style={{ fontSize: 13, color: PB.brand, fontWeight: 700 }}>{v.pos}</span>
            <span style={{ fontSize: 13, color: PB.ink2, fontStyle: 'italic' }}>{v.phonetic}</span>
            <div style={{ marginLeft: 'auto', width: 30, height: 30, borderRadius: 10, background: PB.brandSoft,
              display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 0 12px ${PB.brand}55` }}>
              {Ic.play(PB.brand, 14)}
            </div>
          </div>
          <div style={{ marginTop: 18, padding: 14, borderRadius: 14, background: 'rgba(255,255,255,0.04)', borderLeft: `3px solid ${PB.brand}` }}>
            <div style={{ fontSize: 13, color: PB.ink, lineHeight: 1.5 }}>{v.example}</div>
            <div style={{ fontSize: 12, color: PB.ink2, marginTop: 6 }}>{v.exampleTw}</div>
          </div>
        </div>
      </div>

      <div style={{ padding: '6px 22px 12px', fontSize: 14, fontWeight: 700, color: PB.ink2, letterSpacing: 0.3, textTransform: 'uppercase' }}>
        ⚡ QUICK PICK · 選擇中文意思
      </div>
      <div style={{ padding: '0 18px', display: 'grid', gap: 10 }}>
        {MOCK.vocabChoices.map((c, i) => {
          const k = ['A','B','C','D'][i];
          const isCorrect = c.correct;
          return (
            <div key={i} style={{ padding: '14px 16px', borderRadius: 14,
              background: isCorrect ? 'rgba(52,211,153,0.12)' : PB.card,
              border: `1.5px solid ${isCorrect ? PB.success : PB.line}`,
              boxShadow: isCorrect ? `0 0 16px ${PB.success}33` : 'none',
              display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{ width: 30, height: 30, borderRadius: 10,
                background: isCorrect ? PB.success : 'rgba(167,139,250,0.15)',
                color: isCorrect ? '#0B0A14' : PB.brand,
                display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 13 }}>
                {isCorrect ? Ic.check('#0B0A14', 16) : k}
              </div>
              <div style={{ flex: 1, fontSize: 15, fontWeight: 600, color: PB.ink }}>{c.en}</div>
              {isCorrect && <span style={{ fontSize: 11, color: PB.success, fontWeight: 800 }}>+12 XP</span>}
            </div>
          );
        })}
      </div>

      <div style={{ position: 'absolute', bottom: 24, left: 18, right: 18 }}>
        <button style={{ width: '100%', padding: '15px', borderRadius: 18, border: 'none',
          background: `linear-gradient(180deg, ${PB.brand}, ${PB.brandDeep})`, color: '#fff', fontSize: 16, fontWeight: 800,
          boxShadow: `0 0 24px ${PB.brand}88, inset 0 -3px 0 rgba(0,0,0,0.3)` }}>
          下一題 →
        </button>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// 3. Listening
// ─────────────────────────────────────────────────────────────
function BListening() {
  const l = MOCK.listeningQ;
  return (
    <div style={bStyles.page}>
      <IOSStatusBar dark/>
      <div style={{ padding: '10px 18px 14px', display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{ width: 38, height: 38, borderRadius: 12, background: PB.card, border: `1px solid ${PB.line}`,
          display: 'flex', alignItems: 'center', justifyContent: 'center', color: PB.ink2 }}>×</div>
        <div style={{ flex: 1, textAlign: 'center' }}>
          <div style={{ fontSize: 11, color: PB.brand, fontWeight: 800, letterSpacing: 1.5 }}>{l.part}</div>
          <div style={{ fontSize: 14, color: PB.ink, fontWeight: 800 }}>Q 14 / 39</div>
        </div>
        <BPill color={PB.streak} bg="rgba(251,146,60,0.15)">⏱ 12:34</BPill>
      </div>

      {/* Player */}
      <div style={{ margin: '6px 18px 16px', padding: '20px', borderRadius: 28,
        background: `linear-gradient(135deg, ${PB.brandDeep}, ${PB.bg})`,
        border: `1px solid ${PB.brand}88`, position: 'relative', overflow: 'hidden' }}>
        {/* glow */}
        <div style={{ position: 'absolute', inset: -10, borderRadius: 28, opacity: 0.6,
          boxShadow: `0 0 30px ${PB.brand}33 inset`, pointerEvents: 'none' }}/>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 16 }}>
          <div style={{ width: 56, height: 56, borderRadius: 18,
            background: `linear-gradient(135deg, ${PB.brand}, ${PB.accent})`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: `0 0 22px ${PB.brand}aa` }}>
            {Ic.headphones('#fff', 26)}
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 14, fontWeight: 800, color: PB.ink }}>Office Conversation 14</div>
            <div style={{ fontSize: 11, color: PB.ink2 }}>2 speakers · 0:38</div>
          </div>
          <div style={{ padding: '6px 10px', borderRadius: 10, background: 'rgba(255,255,255,0.08)',
            fontSize: 11, color: PB.accent, fontWeight: 800 }}>1.0×</div>
        </div>
        <Waveform progress={0.42} color={PB.accent} dim="rgba(255,255,255,0.12)" w={324} h={48}/>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 6, fontSize: 11, color: PB.ink2, fontVariantNumeric: 'tabular-nums' }}>
          <span>0:16</span><span>0:38</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 18, marginTop: 14, alignItems: 'center' }}>
          <div style={{ width: 36, height: 36, borderRadius: 18, background: 'rgba(255,255,255,0.08)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', color: PB.ink2, fontSize: 11, fontWeight: 700 }}>−5s</div>
          <div style={{ width: 60, height: 60, borderRadius: 30,
            background: `linear-gradient(135deg, ${PB.brand}, ${PB.accent})`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: `0 0 28px ${PB.brand}aa` }}>
            {Ic.pause('#fff', 24)}
          </div>
          <div style={{ width: 36, height: 36, borderRadius: 18, background: 'rgba(255,255,255,0.08)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', color: PB.ink2, fontSize: 11, fontWeight: 700 }}>+5s</div>
        </div>
      </div>

      <div style={{ padding: '0 22px 14px' }}>
        <div style={{ fontSize: 17, fontWeight: 700, color: PB.ink, lineHeight: 1.4 }}>{l.q}</div>
      </div>

      <div style={{ padding: '0 18px', display: 'grid', gap: 8 }}>
        {l.options.map((o, i) => {
          const sel = i === 1;
          return (
            <div key={i} style={{ padding: '13px 14px', borderRadius: 14,
              background: sel ? `linear-gradient(135deg, ${PB.brand}, ${PB.brandDeep})` : PB.card,
              border: `1.5px solid ${sel ? PB.brand : PB.line}`,
              boxShadow: sel ? `0 0 18px ${PB.brand}66` : 'none',
              display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{ width: 28, height: 28, borderRadius: 9,
                background: sel ? 'rgba(255,255,255,0.2)' : 'rgba(167,139,250,0.15)',
                color: sel ? '#fff' : PB.brand,
                display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 12 }}>{o.k}</div>
              <div style={{ fontSize: 14, fontWeight: 600, flex: 1, color: sel ? '#fff' : PB.ink }}>{o.en}</div>
            </div>
          );
        })}
      </div>

      <div style={{ position: 'absolute', bottom: 24, left: 18, right: 18, display: 'flex', gap: 10 }}>
        <button style={{ width: 56, height: 56, borderRadius: 18, border: `1.5px solid ${PB.line}`,
          background: PB.card, fontSize: 16, color: PB.ink2 }}>🚩</button>
        <button style={{ flex: 1, padding: '16px', borderRadius: 18, border: 'none',
          background: `linear-gradient(180deg, ${PB.brand}, ${PB.brandDeep})`, color: '#fff', fontSize: 16, fontWeight: 800,
          boxShadow: `0 0 24px ${PB.brand}66, inset 0 -3px 0 rgba(0,0,0,0.3)` }}>下一題 →</button>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// 4. Reading
// ─────────────────────────────────────────────────────────────
function BReading() {
  const r = MOCK.readingQ;
  return (
    <div style={bStyles.page}>
      <IOSStatusBar dark/>
      <div style={{ padding: '10px 18px 12px', display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{ width: 38, height: 38, borderRadius: 12, background: PB.card, border: `1px solid ${PB.line}`,
          display: 'flex', alignItems: 'center', justifyContent: 'center', color: PB.ink2 }}>×</div>
        <div style={{ flex: 1, textAlign: 'center' }}>
          <div style={{ fontSize: 11, color: PB.brand, fontWeight: 800, letterSpacing: 1.5 }}>{r.part}</div>
          <div style={{ fontSize: 14, color: PB.ink, fontWeight: 800 }}>Q 22 / 54</div>
        </div>
        <BPill color={PB.streak} bg="rgba(251,146,60,0.15)">⏱ 51:08</BPill>
      </div>

      <div style={{ padding: '0 18px 10px', display: 'flex', gap: 6 }}>
        {[' Passage', ' Question'].map((t, i) => (
          <div key={i} style={{ padding: '8px 14px', borderRadius: 12, fontSize: 12, fontWeight: 700,
            background: i === 0 ? PB.brand : PB.card, color: i === 0 ? '#fff' : PB.ink2,
            border: `1px solid ${i === 0 ? PB.brand : PB.line}` }}>{t}</div>
        ))}
        <div style={{ flex: 1 }}/>
        <div style={{ padding: '8px 12px', borderRadius: 12, background: PB.card, border: `1px solid ${PB.line}`, fontSize: 12, color: PB.ink2, fontWeight: 700 }}>Aa</div>
      </div>

      <div style={{ margin: '0 18px 14px', padding: '18px 18px', borderRadius: 18, background: PB.card,
        border: `1px solid ${PB.line}`, maxHeight: 290, overflow: 'auto' }}>
        <BPill color={PB.accent} bg="rgba(34,211,238,0.12)">📋 NOTICE</BPill>
        <div style={{ marginTop: 12, fontSize: 14, lineHeight: 1.7, color: PB.ink }}>
          <div style={{ fontWeight: 800, marginBottom: 10, fontFamily: PB.display }}>NOTICE TO ALL EMPLOYEES</div>
          Beginning November 1, the staff cafeteria will undergo renovations to{' '}
          <mark style={{ background: 'rgba(252,211,77,0.25)', color: PB.gold, padding: '0 4px', borderRadius: 3 }}>expand seating capacity by 40%</mark>. During this six-week period, complimentary lunch vouchers will be distributed for use at participating restaurants within a two-block radius.
          <div style={{ marginTop: 10, color: PB.ink2 }}>We apologize for any inconvenience and appreciate your patience.</div>
          <div style={{ marginTop: 6, color: PB.ink2, fontStyle: 'italic' }}>— HR Department</div>
        </div>
      </div>

      <div style={{ padding: '0 22px 10px' }}>
        <div style={{ fontSize: 15, fontWeight: 700, color: PB.ink }}>{r.q}</div>
      </div>
      <div style={{ padding: '0 18px', display: 'grid', gap: 7 }}>
        {r.options.map((o, i) => (
          <div key={i} style={{ padding: '11px 14px', borderRadius: 12,
            background: i === 1 ? `linear-gradient(135deg, ${PB.brand}, ${PB.brandDeep})` : PB.card,
            border: `1.5px solid ${i === 1 ? PB.brand : PB.line}`,
            boxShadow: i === 1 ? `0 0 14px ${PB.brand}55` : 'none',
            display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 24, height: 24, borderRadius: 8, fontSize: 11, fontWeight: 800,
              background: i === 1 ? 'rgba(255,255,255,0.22)' : 'rgba(167,139,250,0.15)',
              color: i === 1 ? '#fff' : PB.brand,
              display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{o.k}</div>
            <div style={{ fontSize: 13, flex: 1, color: i === 1 ? '#fff' : PB.ink }}>{o.en}</div>
          </div>
        ))}
      </div>

      <div style={{ position: 'absolute', bottom: 24, left: 18, right: 18, display: 'flex', gap: 10 }}>
        <button style={{ width: 56, height: 52, borderRadius: 16, border: `1.5px solid ${PB.line}`, background: PB.card, fontSize: 12, color: PB.ink2, fontWeight: 700 }}>← 上題</button>
        <button style={{ flex: 1, padding: '14px', borderRadius: 16, border: 'none',
          background: `linear-gradient(180deg, ${PB.brand}, ${PB.brandDeep})`, color: '#fff', fontSize: 15, fontWeight: 800,
          boxShadow: `0 0 22px ${PB.brand}66, inset 0 -3px 0 rgba(0,0,0,0.3)` }}>下一題 →</button>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// 5. Mock Result — Victory screen vibe
// ─────────────────────────────────────────────────────────────
function BMockResult() {
  const m = MOCK.mockResult;
  return (
    <div style={bStyles.page}>
      <IOSStatusBar dark/>
      <div style={{ padding: '10px 18px 10px', display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{ width: 38, height: 38, borderRadius: 12, background: PB.card, border: `1px solid ${PB.line}`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: PB.ink2 }}>←</div>
        <div style={{ flex: 1, fontSize: 16, fontWeight: 800, color: PB.ink, textAlign: 'center' }}>VICTORY</div>
        <div style={{ width: 38 }}/>
      </div>

      {/* Hero with rays */}
      <div style={{ margin: '0 18px 14px', padding: '22px 22px 26px', borderRadius: 28, position: 'relative', overflow: 'hidden',
        background: `radial-gradient(ellipse at top, ${PB.brand}33, ${PB.card})`,
        border: `1px solid ${PB.brand}` }}>
        <svg width="360" height="180" viewBox="0 0 360 180" style={{ position: 'absolute', top: 0, left: 0, opacity: 0.35 }}>
          {Array.from({ length: 12 }).map((_, i) => {
            const a = (i / 12) * Math.PI;
            return <line key={i} x1="180" y1="0" x2={180 + 240 * Math.cos(a - Math.PI/2)} y2={240 * Math.sin(a - Math.PI/2) + 0}
              stroke={PB.brand} strokeWidth="1.5"/>;
          })}
        </svg>

        <div style={{ position: 'relative', textAlign: 'center' }}>
          <div style={{ fontSize: 11, color: PB.gold, fontWeight: 800, letterSpacing: 3, textTransform: 'uppercase' }}>★ NEW HIGH SCORE ★</div>
          <div style={{ fontSize: 74, fontWeight: 800, fontFamily: PB.display, lineHeight: 1.05, color: PB.ink, margin: '6px 0',
            textShadow: `0 0 30px ${PB.brand}99` }}>{m.total}</div>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 5, padding: '5px 12px', borderRadius: 999,
            background: 'rgba(52,211,153,0.15)', color: PB.success, fontSize: 12, fontWeight: 800, border: `1px solid ${PB.success}55` }}>
            ↗ +{m.delta} vs PREV
          </div>
          {/* rewards */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: 10, marginTop: 14 }}>
            <div style={{ padding: '6px 12px', borderRadius: 12, background: 'rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', gap: 5 }}>
              {Ic.gem(PB.gem)}<span style={{ color: PB.gem, fontWeight: 800, fontSize: 13 }}>+25</span>
            </div>
            <div style={{ padding: '6px 12px', borderRadius: 12, background: 'rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', gap: 5 }}>
              {Ic.coin(PB.gold)}<span style={{ color: PB.gold, fontWeight: 800, fontSize: 13 }}>+180</span>
            </div>
            <div style={{ padding: '6px 12px', borderRadius: 12, background: 'rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', gap: 5 }}>
              {Ic.spark(PB.accent, 14)}<span style={{ color: PB.accent, fontWeight: 800, fontSize: 13 }}>+650 XP</span>
            </div>
          </div>
        </div>

        <div style={{ position: 'relative', display: 'flex', justifyContent: 'space-around', marginTop: 18, paddingTop: 18, borderTop: `1px solid ${PB.line}` }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 10, color: PB.accent, fontWeight: 800, letterSpacing: 1.5 }}>LISTENING</div>
            <div style={{ fontSize: 26, fontWeight: 800, color: PB.ink, fontFamily: PB.display, marginTop: 2 }}>{m.listen}<span style={{ fontSize: 12, color: PB.ink2 }}>/495</span></div>
          </div>
          <div style={{ width: 1, background: PB.line }}/>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 10, color: PB.brand, fontWeight: 800, letterSpacing: 1.5 }}>READING</div>
            <div style={{ fontSize: 26, fontWeight: 800, color: PB.ink, fontFamily: PB.display, marginTop: 2 }}>{m.read}<span style={{ fontSize: 12, color: PB.ink2 }}>/495</span></div>
          </div>
        </div>
      </div>

      {/* breakdown */}
      <div style={{ margin: '0 18px 14px', padding: '14px 16px 8px', borderRadius: 22, background: PB.card, border: `1px solid ${PB.line}` }}>
        <div style={{ fontSize: 13, fontWeight: 800, color: PB.ink, marginBottom: 10 }}>分項表現</div>
        <div style={{ display: 'grid', gap: 8 }}>
          {MOCK.mockResult.breakdown.map((b) => (
            <div key={b.part} style={{ display: 'grid', gridTemplateColumns: '56px 1fr 50px', gap: 10, alignItems: 'center' }}>
              <div style={{ fontSize: 11, fontWeight: 800, color: PB.brand }}>{b.part}</div>
              <div style={{ height: 6, borderRadius: 3, background: 'rgba(255,255,255,0.06)', overflow: 'hidden' }}>
                <div style={{ width: `${b.acc*100}%`, height: '100%',
                  background: b.acc > 0.85 ? PB.success : b.acc > 0.8 ? PB.brand : PB.streak,
                  boxShadow: `0 0 6px ${b.acc > 0.85 ? PB.success : b.acc > 0.8 ? PB.brand : PB.streak}88` }}/>
              </div>
              <div style={{ fontSize: 12, fontWeight: 800, color: PB.ink, textAlign: 'right', fontVariantNumeric: 'tabular-nums' }}>{b.score}/{b.max}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ position: 'absolute', bottom: 24, left: 18, right: 18, display: 'flex', gap: 10 }}>
        <button style={{ flex: 1, padding: '14px', borderRadius: 16, border: `1.5px solid ${PB.line}`, background: PB.card, color: PB.ink, fontSize: 14, fontWeight: 800 }}>檢視錯題</button>
        <button style={{ flex: 1, padding: '14px', borderRadius: 16, border: 'none',
          background: `linear-gradient(180deg, ${PB.brand}, ${PB.brandDeep})`, color: '#fff', fontSize: 14, fontWeight: 800,
          boxShadow: `0 0 20px ${PB.brand}88` }}>下一場 →</button>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// 6. Mistakes
// ─────────────────────────────────────────────────────────────
function BMistakes() {
  return (
    <div style={bStyles.page}>
      <IOSStatusBar dark/>
      <BTopBar title="錯題複習" sub="REVIEW · 27 題待解"
        right={<div style={{ width: 38, height: 38, borderRadius: 12, background: PB.card, border: `1px solid ${PB.line}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{Ic.filter(PB.ink2, 18)}</div>}/>

      <div style={{ padding: '0 18px 12px', display: 'flex', gap: 6, overflowX: 'auto' }}>
        {['全部 27', 'Part 5  9', 'Part 7  6', 'Part 4  5', '單字 7'].map((t, i) => (
          <div key={i} style={{ padding: '8px 14px', borderRadius: 999, fontSize: 12, fontWeight: 700, whiteSpace: 'nowrap',
            background: i === 0 ? PB.brand : PB.card, color: i === 0 ? '#fff' : PB.ink2,
            border: `1px solid ${i === 0 ? PB.brand : PB.line}`,
            boxShadow: i === 0 ? `0 0 14px ${PB.brand}66` : 'none' }}>{t}</div>
        ))}
      </div>

      <div style={{ margin: '0 18px 14px', padding: '12px 14px', borderRadius: 16,
        background: `linear-gradient(135deg, ${PB.accent}1f, ${PB.brand}1f)`,
        border: `1px solid ${PB.accent}55`, display: 'flex', alignItems: 'center', gap: 10 }}>
        {Ic.spark(PB.accent, 18)}
        <div style={{ flex: 1, fontSize: 12, fontWeight: 600, color: PB.ink, lineHeight: 1.4 }}>
          <b style={{ color: PB.accent }}>AI 觀察:</b> 詞性混淆是你最常見的錯誤類型 (43%)
        </div>
      </div>

      <div style={{ padding: '0 18px 100px', display: 'grid', gap: 10 }}>
        {MOCK.mistakes.map((m) => (
          <div key={m.id} style={{ background: PB.card, borderRadius: 18, padding: '14px 16px', border: `1px solid ${PB.line}` }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
              <div style={{ display: 'flex', gap: 6 }}>
                <BPill color={PB.brand}>{m.tag}</BPill>
                <BPill color={PB.ink2} bg="rgba(255,255,255,0.04)">{m.topic}</BPill>
              </div>
              <span style={{ fontSize: 11, color: PB.ink3, fontWeight: 600 }}>{m.date}</span>
            </div>
            <div style={{ fontSize: 14, color: PB.ink, fontWeight: 600, lineHeight: 1.45, marginBottom: 10 }}>{m.q}</div>
            <div style={{ display: 'flex', gap: 10, fontSize: 12 }}>
              <div style={{ flex: 1, padding: '8px 10px', borderRadius: 10, background: 'rgba(248,113,113,0.1)', color: PB.danger, border: `1px solid ${PB.danger}33` }}>
                <div style={{ fontSize: 10, fontWeight: 700, opacity: 0.7 }}>YOUR ANSWER</div>
                <div style={{ fontWeight: 700, marginTop: 2, textDecoration: 'line-through' }}>{m.user}</div>
              </div>
              <div style={{ flex: 1, padding: '8px 10px', borderRadius: 10, background: 'rgba(52,211,153,0.1)', color: PB.success, border: `1px solid ${PB.success}33` }}>
                <div style={{ fontSize: 10, fontWeight: 700, opacity: 0.7 }}>CORRECT</div>
                <div style={{ fontWeight: 700, marginTop: 2 }}>{m.ans}</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <BBottomTab active="study"/>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// 7. Plan
// ─────────────────────────────────────────────────────────────
function BPlan() {
  return (
    <div style={bStyles.page}>
      <IOSStatusBar dark/>
      <BTopBar title="QUEST · 850" sub="個人化學習路徑"
        right={<div style={{ width: 38, height: 38, borderRadius: 12, background: PB.brandSoft, border: `1px solid ${PB.brand}55`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{Ic.ai(PB.brand, 18)}</div>}/>

      <div style={{ margin: '0 18px 16px', padding: '16px 18px', borderRadius: 22, background: PB.card, border: `1px solid ${PB.line}` }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
          <div>
            <div style={{ fontSize: 11, color: PB.brand, fontWeight: 800, letterSpacing: 1.5 }}>STAGE 3 / 6</div>
            <div style={{ fontSize: 22, fontWeight: 800, fontFamily: PB.display, color: PB.ink, marginTop: 2 }}>第 17 天</div>
          </div>
          <BPill color={PB.success} bg="rgba(52,211,153,0.12)">✓ 超前 2 天</BPill>
        </div>
        <div style={{ display: 'flex', gap: 4 }}>
          {Array.from({ length: 38 }).map((_, i) => (
            <div key={i} style={{ flex: 1, height: 8, borderRadius: 2,
              background: i < 17 ? PB.brand : i === 17 ? PB.accent : 'rgba(255,255,255,0.06)',
              boxShadow: i === 17 ? `0 0 8px ${PB.accent}` : 'none' }}/>
          ))}
        </div>
      </div>

      <div style={{ padding: '0 22px 8px', fontSize: 14, fontWeight: 800, color: PB.ink }}>本週任務</div>
      <div style={{ padding: '0 18px 100px', display: 'grid', gap: 10 }}>
        {[
          { day: '今天', date: '10/24', focus: 'Part 7 推論題 + 商務單字 30 字', time: '50 min', xp: 180, status: 'active' },
          { day: '明天', date: '10/25', focus: 'Part 3 短對話 · 速度 1.2×', time: '40 min', xp: 150 },
          { day: '週三', date: '10/26', focus: 'AI 商務情境對話', time: '25 min', xp: 100 },
          { day: '週四', date: '10/27', focus: 'Part 5 文法錯題重做', time: '30 min', xp: 120 },
          { day: '週五', date: '10/28', focus: '迷你模擬考 (50 題)', time: '60 min', xp: 220, milestone: true },
        ].map((d, i) => (
          <div key={i} style={{ display: 'flex', gap: 12 }}>
            <div style={{ width: 52, textAlign: 'center', flexShrink: 0 }}>
              <div style={{ fontSize: 10, fontWeight: 700, color: d.status === 'active' ? PB.brand : PB.ink3, textTransform: 'uppercase' }}>{d.day}</div>
              <div style={{ fontSize: 14, fontWeight: 800, color: PB.ink, fontFamily: PB.display }}>{d.date}</div>
            </div>
            <div style={{ flex: 1, padding: '12px 14px', borderRadius: 16,
              background: d.status === 'active' ? `linear-gradient(135deg, ${PB.brand}, ${PB.brandDeep})` : PB.card,
              border: `1.5px solid ${d.status === 'active' ? PB.brand : PB.line}`,
              boxShadow: d.status === 'active' ? `0 0 18px ${PB.brand}55` : 'none' }}>
              <div style={{ fontSize: 14, fontWeight: 700, lineHeight: 1.35, color: PB.ink }}>
                {d.milestone && <span style={{ fontSize: 10, marginRight: 6, padding: '2px 6px', borderRadius: 6, background: 'rgba(252,211,77,0.2)', color: PB.gold, fontWeight: 800 }}>🎯 BOSS</span>}
                {d.focus}
              </div>
              <div style={{ display: 'flex', gap: 10, marginTop: 6, fontSize: 11, color: d.status === 'active' ? 'rgba(255,255,255,0.85)' : PB.ink2, fontWeight: 600 }}>
                <span>⏱ {d.time}</span>
                <span>⚡ +{d.xp} XP</span>
                {d.status === 'active' && <span style={{ marginLeft: 'auto', fontWeight: 800 }}>START →</span>}
              </div>
            </div>
          </div>
        ))}
      </div>
      <BBottomTab active="plan"/>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// 8. Profile
// ─────────────────────────────────────────────────────────────
function BProfile() {
  const u = MOCK.user;
  return (
    <div style={bStyles.page}>
      <IOSStatusBar dark/>

      {/* Hero — gradient banner */}
      <div style={{ paddingTop: 56, paddingBottom: 80, position: 'relative',
        background: `radial-gradient(ellipse at top, ${PB.brand}33, ${PB.bg})`, textAlign: 'center' }}>
        <div style={{ width: 96, height: 96, borderRadius: 32, margin: '0 auto 12px', position: 'relative',
          background: `linear-gradient(135deg, ${PB.brand}, ${PB.accent})`,
          display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 36, fontWeight: 800,
          color: '#fff', fontFamily: PB.display,
          boxShadow: `0 0 40px ${PB.brand}88`, border: '3px solid #fff' }}>
          T
          <div style={{ position: 'absolute', bottom: -6, right: -6, padding: '3px 8px', borderRadius: 999,
            background: PB.gold, color: '#000', fontSize: 12, fontWeight: 800, border: `2px solid ${PB.bg}` }}>Lv.24</div>
        </div>
        <div style={{ fontSize: 22, fontWeight: 800, color: PB.ink, fontFamily: PB.display }}>{u.name}</div>
        <div style={{ fontSize: 13, color: PB.ink2, fontWeight: 600 }}>@tinachen · DIAMOND LEAGUE</div>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '6px 14px', borderRadius: 999,
          background: 'rgba(167,139,250,0.15)', color: PB.brand, marginTop: 10, fontSize: 13, fontWeight: 800,
          border: `1px solid ${PB.brand}66` }}>
          ⭐ 進階學習者
        </div>
      </div>

      <div style={{ margin: '-60px 18px 16px', padding: '18px 14px', borderRadius: 22,
        background: PB.card, border: `1px solid ${PB.line}`,
        boxShadow: `0 14px 30px rgba(0,0,0,0.4), 0 0 30px ${PB.brand}22`,
        display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 4 }}>
        {[
          { l: '預估分', v: u.currentScore, c: PB.brand },
          { l: '連擊', v: u.streak, c: PB.streak },
          { l: '寶石', v: u.gems, c: PB.gem },
          { l: '徽章', v: '24', c: PB.gold },
        ].map((s, i) => (
          <div key={i} style={{ textAlign: 'center', borderLeft: i > 0 ? `1px solid ${PB.line}` : 'none' }}>
            <div style={{ fontSize: 22, fontWeight: 800, fontFamily: PB.display, color: s.c }}>{s.v}</div>
            <div style={{ fontSize: 11, color: PB.ink2, fontWeight: 600 }}>{s.l}</div>
          </div>
        ))}
      </div>

      <div style={{ margin: '0 18px 16px', padding: '16px 18px', borderRadius: 22, background: PB.card, border: `1px solid ${PB.line}` }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
          <div style={{ fontSize: 14, fontWeight: 800, color: PB.ink }}>分數趨勢</div>
          <BPill color={PB.success} bg="rgba(52,211,153,0.12)">↗ +130</BPill>
        </div>
        <svg width="100%" height="100" viewBox="0 0 320 100" preserveAspectRatio="none">
          <defs>
            <linearGradient id="bGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={PB.brand} stopOpacity="0.4"/>
              <stop offset="100%" stopColor={PB.brand} stopOpacity="0"/>
            </linearGradient>
          </defs>
          <path d="M0 70 L60 55 L120 48 L180 40 L240 30 L320 22" stroke={PB.brand} strokeWidth="2.5" fill="none" strokeLinecap="round"/>
          <path d="M0 70 L60 55 L120 48 L180 40 L240 30 L320 22 L320 100 L0 100 Z" fill="url(#bGrad)"/>
          <path d="M0 85 L60 78 L120 72 L180 65 L240 55 L320 42" stroke={PB.accent} strokeWidth="2.5" fill="none" strokeLinecap="round"/>
        </svg>
        <div style={{ display: 'flex', gap: 16, marginTop: 4 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 11, color: PB.ink2, fontWeight: 700 }}>
            <div style={{ width: 10, height: 3, background: PB.brand, borderRadius: 2 }}/>Listening
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 11, color: PB.ink2, fontWeight: 700 }}>
            <div style={{ width: 10, height: 3, background: PB.accent, borderRadius: 2 }}/>Reading
          </div>
        </div>
      </div>

      <div style={{ padding: '0 22px 8px', fontSize: 14, fontWeight: 800, color: PB.ink, display: 'flex', justifyContent: 'space-between' }}>
        <span>成就徽章</span><span style={{ fontSize: 12, color: PB.brand, fontWeight: 700 }}>看全部 →</span>
      </div>
      <div style={{ margin: '0 18px 100px', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
        {MOCK.achievements.map((a) => {
          const glow = a.earned ? (a.rare === 'epic' ? PB.accent : a.rare === 'rare' ? PB.brand : PB.gold) : '';
          return (
            <div key={a.id} style={{ padding: '14px 8px 10px', borderRadius: 16, textAlign: 'center',
              background: PB.card, border: `1.5px solid ${a.earned ? glow + '88' : PB.line}`,
              boxShadow: a.earned ? `0 0 16px ${glow}44` : 'none',
              opacity: a.earned ? 1 : 0.4 }}>
              <div style={{ fontSize: 32, marginBottom: 4, filter: a.earned ? 'none' : 'grayscale(1)' }}>{a.emoji}</div>
              <div style={{ fontSize: 11, fontWeight: 800, color: PB.ink }}>{a.name}</div>
              {a.rare === 'epic' && <div style={{ fontSize: 9, color: PB.accent, fontWeight: 800, marginTop: 2 }}>★ EPIC</div>}
              {a.rare === 'rare' && <div style={{ fontSize: 9, color: PB.brand, fontWeight: 800, marginTop: 2 }}>RARE</div>}
            </div>
          );
        })}
      </div>

      <BBottomTab active="me"/>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// 9. Login
// ─────────────────────────────────────────────────────────────
function BLogin() {
  return (
    <div style={{ ...bStyles.page, overflow: 'hidden' }}>
      <IOSStatusBar dark/>
      {/* deco */}
      <svg width="402" height="500" viewBox="0 0 402 500" style={{ position: 'absolute', top: 0, left: 0, opacity: 0.5 }}>
        <defs>
          <radialGradient id="bg1" cx="50%" cy="0%" r="60%">
            <stop offset="0%" stopColor={PB.brand} stopOpacity="0.4"/>
            <stop offset="100%" stopColor={PB.brand} stopOpacity="0"/>
          </radialGradient>
          <radialGradient id="bg2" cx="100%" cy="40%" r="50%">
            <stop offset="0%" stopColor={PB.accent} stopOpacity="0.3"/>
            <stop offset="100%" stopColor={PB.accent} stopOpacity="0"/>
          </radialGradient>
        </defs>
        <rect width="402" height="500" fill="url(#bg1)"/>
        <rect width="402" height="500" fill="url(#bg2)"/>
      </svg>

      <div style={{ padding: '60px 32px 28px', textAlign: 'center', position: 'relative' }}>
        <div style={{ width: 76, height: 76, borderRadius: 24, margin: '0 auto 16px',
          background: `linear-gradient(135deg, ${PB.brand}, ${PB.accent})`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: `0 0 40px ${PB.brand}aa` }}>
          <span style={{ fontSize: 36, fontWeight: 800, fontFamily: PB.display, color: '#fff' }}>T</span>
        </div>
        <div style={{ fontSize: 30, fontWeight: 800, fontFamily: PB.display, color: PB.ink, letterSpacing: -0.5 }}>登入 TOEIC Hero</div>
        <div style={{ fontSize: 14, color: PB.ink2, marginTop: 6 }}>AI 教練 · 衝 850+</div>
      </div>

      <div style={{ margin: '0 22px', padding: '24px 22px', borderRadius: 28,
        background: PB.card, border: `1px solid ${PB.line}`,
        boxShadow: `0 16px 50px rgba(0,0,0,0.4), 0 0 40px ${PB.brand}22` }}>
        <div style={{ fontSize: 11, color: PB.ink2, fontWeight: 800, letterSpacing: 1.5, marginBottom: 6 }}>EMAIL</div>
        <div style={{ padding: '12px 14px', borderRadius: 14, background: PB.bg, border: `1.5px solid ${PB.line}`,
          fontSize: 15, color: PB.ink, fontWeight: 600, marginBottom: 14 }}>tina.chen@gmail.com</div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
          <div style={{ fontSize: 11, color: PB.ink2, fontWeight: 800, letterSpacing: 1.5 }}>PASSWORD</div>
          <div style={{ fontSize: 11, color: PB.brand, fontWeight: 700 }}>忘記密碼?</div>
        </div>
        <div style={{ padding: '12px 14px', borderRadius: 14, background: PB.bg, border: `1.5px solid ${PB.brand}`,
          boxShadow: `0 0 14px ${PB.brand}44`,
          fontSize: 15, color: PB.ink, display: 'flex', justifyContent: 'space-between' }}>
          <span>•••••••••</span>{Ic.lock(PB.ink2, 16)}
        </div>
        <button style={{ width: '100%', padding: '15px', borderRadius: 16, border: 'none', marginTop: 18,
          background: `linear-gradient(180deg, ${PB.brand}, ${PB.brandDeep})`, color: '#fff', fontSize: 16, fontWeight: 800,
          boxShadow: `0 0 24px ${PB.brand}aa, inset 0 -3px 0 rgba(0,0,0,0.3)` }}>登入</button>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10, margin: '18px 0 14px' }}>
          <div style={{ flex: 1, height: 1, background: PB.line }}/>
          <div style={{ fontSize: 11, color: PB.ink3, fontWeight: 700 }}>或使用</div>
          <div style={{ flex: 1, height: 1, background: PB.line }}/>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          {[' ', 'G', 'F'].map((s, i) => (
            <div key={i} style={{ flex: 1, padding: '10px', borderRadius: 12, background: PB.bg, border: `1px solid ${PB.line}`,
              fontSize: 18, textAlign: 'center', color: PB.ink }}>{i === 0 ? '🍎' : s}</div>
          ))}
        </div>
      </div>

      <div style={{ position: 'absolute', bottom: 38, left: 0, right: 0, textAlign: 'center', fontSize: 13, color: PB.ink2 }}>
        新玩家? <b style={{ color: PB.brand }}>立即註冊 · 送 100💎</b>
      </div>
    </div>
  );
}

Object.assign(window, {
  BDashboard, BVocab, BListening, BReading, BMockResult, BMistakes, BPlan, BProfile, BLogin,
});
