// Answer Review / Explanation screens for various TOEIC parts (Style A · Amber)
// Comprehensive post-answer review with: question recap, your-vs-correct,
// AI tutoring, key vocab, related practice. Different formats for different
// question types — listening (with transcript), reading (with passage refs),
// grammar (with rules).

const PR = window.PaletteA;

const reviewStyles = {
  page: { minHeight: '100%', background: PR.bg, fontFamily: PR.font, color: PR.ink },
};

// Shared header
function ReviewHeader({ part, qNum, qTotal, status }) {
  return (
    <div style={{ padding: '10px 18px 14px', display: 'flex', alignItems: 'center', gap: 12 }}>
      <div style={{ width: 38, height: 38, borderRadius: 12, background: PR.surface, border: `1px solid ${PR.line}`,
        display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>←</div>
      <div style={{ flex: 1, textAlign: 'center' }}>
        <div style={{ fontSize: 11, color: PR.ink3, fontWeight: 700 }}>解析 · Q {qNum} / {qTotal}</div>
        <div style={{ fontSize: 14, color: PR.ink, fontWeight: 800 }}>{part}</div>
      </div>
      <div style={{ width: 38, height: 38, borderRadius: 12, background: PR.surface, border: `1px solid ${PR.line}`,
        display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16 }}>⭐</div>
    </div>
  );
}

function ResultBanner({ correct, your, ans, time, label }) {
  return (
    <div style={{ margin: '0 18px 14px', padding: '14px 16px', borderRadius: 18,
      background: correct ? '#E6F5EA' : '#FCEDED',
      border: `1.5px solid ${correct ? PR.success + '33' : PR.danger + '33'}`,
      display: 'flex', alignItems: 'center', gap: 12 }}>
      <div style={{ width: 38, height: 38, borderRadius: 12, background: correct ? PR.success : PR.danger,
        display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        {correct ? Ic.check('#fff', 22) : Ic.x('#fff', 22)}
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 14, fontWeight: 800, color: correct ? '#1F7A3A' : PR.danger }}>
          {correct ? '答對了 🎉' : '答錯了'}
        </div>
        <div style={{ fontSize: 12, color: PR.ink2 }}>
          {correct ? `${label || '答案'}: ` : '你選 '}
          <b style={{ color: correct ? PR.success : PR.danger }}>{correct ? ans : your}</b>
          {!correct && <> · 正解 <b style={{ color: PR.success }}>{ans}</b></>}
        </div>
      </div>
      <div style={{ padding: '4px 10px', borderRadius: 999, background: 'rgba(0,0,0,0.04)',
        fontSize: 11, color: PR.ink2, fontWeight: 700 }}>{time}</div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// 1. Listening Part 3 — with transcript + audio scrubber
// ─────────────────────────────────────────────────────────────
function AReviewListening() {
  return (
    <div style={reviewStyles.page}>
      <IOSStatusBar/>
      <ReviewHeader part="Part 3 · 短對話" qNum={43} qTotal={100}/>
      <ResultBanner correct={false} your="A. Reschedule the demo"
        ans="C. Forward the slides to a client" time="18 秒"/>

      {/* Question */}
      <div style={{ margin: '0 18px 14px', padding: '14px 16px', borderRadius: 18,
        background: PR.surface, border: `1px solid ${PR.line}` }}>
        <div style={{ fontSize: 10, fontWeight: 800, color: PR.ink3, letterSpacing: 1, marginBottom: 6 }}>QUESTION</div>
        <div style={{ fontSize: 14, lineHeight: 1.5, color: PR.ink, fontWeight: 700 }}>
          What does the woman ask the man to do?
        </div>
        <div style={{ marginTop: 12, display: 'grid', gap: 5 }}>
          {[
            { k: 'A', en: 'Reschedule the demo', state: 'wrong' },
            { k: 'B', en: 'Call the client back' },
            { k: 'C', en: 'Forward the slides to a client', state: 'right' },
            { k: 'D', en: 'Prepare a quarterly report' },
          ].map((c) => (
            <div key={c.k} style={{ padding: '8px 10px', borderRadius: 10,
              background: c.state === 'right' ? '#DCFCE7' : c.state === 'wrong' ? '#FCEDED' : PR.bg,
              border: `1.5px solid ${c.state === 'right' ? PR.success : c.state === 'wrong' ? PR.danger : PR.line}`,
              display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{ width: 20, height: 20, borderRadius: 6, fontSize: 10, fontWeight: 800,
                background: c.state === 'right' ? PR.success : c.state === 'wrong' ? PR.danger : PR.brandSoft,
                color: c.state === 'right' || c.state === 'wrong' ? '#fff' : PR.brandDeep,
                display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{c.k}</div>
              <div style={{ fontSize: 12, fontWeight: 600, color: PR.ink, flex: 1 }}>{c.en}</div>
              {c.state === 'right' && <span style={{ fontSize: 10, color: PR.success, fontWeight: 800 }}>✓ 正解</span>}
              {c.state === 'wrong' && <span style={{ fontSize: 10, color: PR.danger, fontWeight: 800 }}>你的答案</span>}
            </div>
          ))}
        </div>
      </div>

      {/* Audio scrubber */}
      <div style={{ margin: '0 18px 14px', padding: '14px 16px', borderRadius: 18,
        background: PR.surface, border: `1px solid ${PR.line}` }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
          <div style={{ width: 32, height: 32, borderRadius: 10, background: PR.brand, display: 'flex',
            alignItems: 'center', justifyContent: 'center' }}>{Ic.play('#fff', 14)}</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 12, fontWeight: 800, color: PR.ink }}>原音重播</div>
            <div style={{ fontSize: 10, color: PR.ink3 }}>可調速 0.5× / 0.75× / 1.0× / 1.25×</div>
          </div>
          <div style={{ display: 'flex', gap: 4 }}>
            {['0.75×', '1.0×'].map((s, i) => (
              <div key={s} style={{ padding: '4px 8px', borderRadius: 8, fontSize: 10, fontWeight: 800,
                background: i === 1 ? PR.brand : PR.bg, color: i === 1 ? '#fff' : PR.ink2 }}>{s}</div>
            ))}
          </div>
        </div>
        <Waveform progress={0.36} color={PR.brand} dim="rgba(60,30,10,0.1)" w={324} h={28} bars={42}/>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 4, fontSize: 11, color: PR.ink3, fontWeight: 700, fontVariantNumeric: 'tabular-nums' }}>
          <span>0:14</span><span>0:38</span>
        </div>
      </div>

      {/* Transcript with highlights */}
      <div style={{ margin: '0 18px 14px', padding: '14px 16px', borderRadius: 18,
        background: PR.surface, border: `1px solid ${PR.line}` }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
          <div style={{ fontSize: 12, fontWeight: 800, color: PR.ink }}>📝 逐字稿 (Transcript)</div>
          <div style={{ fontSize: 10, color: PR.brandDeep, fontWeight: 700, padding: '3px 8px', borderRadius: 6, background: PR.brandSoft }}>顯示翻譯</div>
        </div>
        <div style={{ fontSize: 12.5, lineHeight: 1.7, color: PR.ink }}>
          <div style={{ marginBottom: 8, display: 'flex', gap: 8 }}>
            <div style={{ width: 24, height: 24, borderRadius: '50%', background: '#BE185D', color: '#fff', fontSize: 10, fontWeight: 800,
              display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>W</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 10, color: PR.ink3, fontWeight: 700, marginBottom: 1 }}>Woman</div>
              "Hi Mark, did you finish the slides for the product demo?"
            </div>
          </div>
          <div style={{ marginBottom: 8, display: 'flex', gap: 8 }}>
            <div style={{ width: 24, height: 24, borderRadius: '50%', background: '#4F46E5', color: '#fff', fontSize: 10, fontWeight: 800,
              display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>M</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 10, color: PR.ink3, fontWeight: 700, marginBottom: 1 }}>Man</div>
              "Yes, just polished the last few. They're on the shared drive."
            </div>
          </div>
          <div style={{ display: 'flex', gap: 8, padding: 10, borderRadius: 10, background: '#FBF1D8' }}>
            <div style={{ width: 24, height: 24, borderRadius: '50%', background: '#BE185D', color: '#fff', fontSize: 10, fontWeight: 800,
              display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>W</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 10, color: PR.ink3, fontWeight: 700, marginBottom: 1 }}>Woman · 關鍵句</div>
              "Great. <mark style={{ background: '#FFF2A8', padding: '0 3px', borderRadius: 3, fontWeight: 800 }}>Could you send them to the Tokyo client</mark> before noon? She wants to review before our 2 PM call."
            </div>
          </div>
        </div>
      </div>

      {/* AI explanation */}
      <div style={{ margin: '0 18px 14px', padding: '16px 18px', borderRadius: 18,
        background: `linear-gradient(135deg, ${PR.accent}10, ${PR.accent}05)`,
        border: `1.5px solid ${PR.accent}33` }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
          <div style={{ width: 26, height: 26, borderRadius: 8, background: PR.accent,
            display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{Ic.ai('#fff', 14)}</div>
          <div style={{ fontSize: 13, fontWeight: 800, color: PR.accent }}>AI 解題教練</div>
        </div>
        <div style={{ fontSize: 13, lineHeight: 1.6, color: PR.ink, fontWeight: 500 }}>
          <b style={{ color: PR.accent }}>陷阱:</b> 對話一開始提到 "demo",讓你誤以為答案是「重新安排簡報」(A)。
          但 <b>關鍵句</b>明確是「<i>send them to the Tokyo client</i>」— 把投影片寄給客戶,對應選項 C。
          <div style={{ marginTop: 10, padding: 10, borderRadius: 10, background: 'rgba(124,58,237,0.08)' }}>
            🎯 <b>聽力訣竅:</b> Part 3 的答案幾乎都出現在「問句」或「明確請求」中,不是背景描述。
            注意 "Could you / Can you / Will you" 句型。
          </div>
        </div>
        <div style={{ marginTop: 12, padding: '10px 12px', borderRadius: 10, background: 'rgba(124,58,237,0.08)',
          fontSize: 12, color: PR.accent, fontWeight: 600 }}>
          💡 你在 Part 3 細節題正確率 <b>72%</b>,弱於整體 (83%) — 已自動加入弱項練習
        </div>
      </div>

      {/* Vocab */}
      <div style={{ margin: '0 18px 100px', padding: '14px 16px', borderRadius: 18,
        background: PR.surface, border: `1px solid ${PR.line}` }}>
        <div style={{ fontSize: 12, fontWeight: 800, color: PR.ink, marginBottom: 8 }}>📚 關鍵句型 + 單字</div>
        {[
          { en: 'forward (sth) to (sb)', tw: 'phr. 轉寄給某人', freq: '★★★★' },
          { en: 'polish', tw: 'v. 修飾;美化', freq: '★★★' },
          { en: 'shared drive', tw: 'n. 共用雲端', freq: '★★★' },
        ].map((w, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '7px 0',
            borderTop: i > 0 ? `1px solid ${PR.line}` : 'none' }}>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: PR.ink, fontFamily: PR.display }}>{w.en}</div>
              <div style={{ fontSize: 11, color: PR.ink2, marginTop: 1 }}>{w.tw}</div>
            </div>
            <div style={{ fontSize: 10, color: PR.gold, fontWeight: 700 }}>{w.freq}</div>
            <div style={{ padding: '4px 8px', borderRadius: 8, background: PR.brandSoft, fontSize: 11,
              color: PR.brandDeep, fontWeight: 700 }}>+加入</div>
          </div>
        ))}
      </div>

      <div style={{ position: 'absolute', bottom: 24, left: 18, right: 18, display: 'flex', gap: 10 }}>
        <button style={{ flex: 1, padding: '14px', borderRadius: 16, border: `1.5px solid ${PR.line}`, background: PR.surface, color: PR.ink, fontSize: 14, fontWeight: 800 }}>加入錯題本</button>
        <button style={{ flex: 1, padding: '14px', borderRadius: 16, border: 'none',
          background: `linear-gradient(180deg, ${PR.brand}, ${PR.brandDeep})`, color: '#fff', fontSize: 14, fontWeight: 800,
          boxShadow: '0 6px 16px rgba(230,140,30,0.4)' }}>下一題解析 →</button>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// 2. Part 7 review — Reading with passage reference & line numbers
// ─────────────────────────────────────────────────────────────
function AReviewReading() {
  return (
    <div style={reviewStyles.page}>
      <IOSStatusBar/>
      <ReviewHeader part="Part 7 · 推論題" qNum={159} qTotal={200}/>
      <ResultBanner correct={true} ans="B. It is too small for current staff" time="42 秒" label="正解"/>

      {/* Question */}
      <div style={{ margin: '0 18px 14px', padding: '14px 16px', borderRadius: 18,
        background: PR.surface, border: `1px solid ${PR.line}` }}>
        <div style={{ fontSize: 10, fontWeight: 800, color: PR.ink3, letterSpacing: 1, marginBottom: 6 }}>QUESTION 159</div>
        <div style={{ fontSize: 14, lineHeight: 1.5, color: PR.ink, fontWeight: 700, marginBottom: 10 }}>
          What is implied about the cafeteria?
        </div>
        <div style={{ display: 'grid', gap: 5 }}>
          {[
            { k: 'A', en: 'It will be permanently closed' },
            { k: 'B', en: 'It is too small for current staff', state: 'right' },
            { k: 'C', en: 'It serves international cuisine' },
            { k: 'D', en: 'It has been damaged by a storm' },
          ].map((c) => (
            <div key={c.k} style={{ padding: '8px 10px', borderRadius: 10,
              background: c.state === 'right' ? '#DCFCE7' : PR.bg,
              border: `1.5px solid ${c.state === 'right' ? PR.success : PR.line}`,
              display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{ width: 20, height: 20, borderRadius: 6, fontSize: 10, fontWeight: 800,
                background: c.state === 'right' ? PR.success : PR.brandSoft,
                color: c.state === 'right' ? '#fff' : PR.brandDeep,
                display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{c.k}</div>
              <div style={{ fontSize: 12, fontWeight: 600, color: PR.ink, flex: 1 }}>{c.en}</div>
              {c.state === 'right' && <span style={{ fontSize: 10, color: PR.success, fontWeight: 800 }}>✓ 你的答案</span>}
            </div>
          ))}
        </div>
      </div>

      {/* Passage with line numbers + highlight */}
      <div style={{ margin: '0 18px 14px', padding: '14px 16px', borderRadius: 18,
        background: PR.surface, border: `1px solid ${PR.line}` }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
          <div style={{ fontSize: 12, fontWeight: 800, color: PR.ink }}>📰 原文出處</div>
          <div style={{ fontSize: 10, color: PR.brandDeep, fontWeight: 800, padding: '3px 8px', borderRadius: 6, background: PR.brandSoft }}>
            Lines 1-3 是答題關鍵
          </div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '24px 1fr', gap: 8, fontSize: 12.5, lineHeight: 1.7, color: PR.ink }}>
          {[
            ['1', 'NOTICE TO ALL EMPLOYEES', true, 'title'],
            ['2', '', false],
            ['3', 'Beginning November 1, the staff cafeteria will undergo renovations to ', true],
            ['4', 'expand seating capacity by 40%.', true],
            ['5', 'During this six-week period, complimentary lunch vouchers will be', false],
            ['6', 'distributed for use at participating restaurants.', false],
            ['7', '', false],
            ['8', 'We apologize for any inconvenience.', false],
          ].map(([num, text, hl, kind], i) => (
            <React.Fragment key={i}>
              <div style={{ color: PR.ink3, fontFamily: 'ui-monospace, monospace', fontSize: 10,
                fontWeight: hl ? 800 : 600, paddingTop: 2 }}>{num}</div>
              <div style={{ fontWeight: kind === 'title' ? 800 : 500, fontFamily: kind === 'title' ? PR.display : PR.font,
                background: hl ? '#FFF2A8' : 'transparent', padding: hl ? '0 4px' : 0, borderRadius: 4 }}>{text}</div>
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* AI breakdown */}
      <div style={{ margin: '0 18px 100px', padding: '16px 18px', borderRadius: 18,
        background: `linear-gradient(135deg, ${PR.accent}10, ${PR.accent}05)`,
        border: `1.5px solid ${PR.accent}33` }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
          <div style={{ width: 26, height: 26, borderRadius: 8, background: PR.accent,
            display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{Ic.ai('#fff', 14)}</div>
          <div style={{ fontSize: 13, fontWeight: 800, color: PR.accent }}>AI 解題思路</div>
        </div>
        <div style={{ fontSize: 13, lineHeight: 1.6, color: PR.ink }}>
          <div style={{ fontWeight: 700, marginBottom: 6 }}>推論題的關鍵</div>
          題目問「<i>What is implied</i>」(暗示什麼),答案不會直接出現在原文,要靠 <b>邏輯推理</b>:
          <div style={{ marginTop: 10, display: 'grid', gap: 6 }}>
            {[
              { ic: '①', t: '原文說「擴大座位容量 40%」' },
              { ic: '②', t: '為什麼要擴大?→ 因為現在不夠用' },
              { ic: '③', t: '推論: 餐廳對現有員工來說太小 = (B)' },
            ].map((s, i) => (
              <div key={i} style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}>
                <div style={{ width: 22, height: 22, borderRadius: '50%', background: PR.accent + '22',
                  color: PR.accent, fontWeight: 800, fontSize: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>{s.ic}</div>
                <div style={{ fontSize: 12, color: PR.ink, fontWeight: 500, paddingTop: 2 }}>{s.t}</div>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 12, padding: 10, borderRadius: 10, background: 'rgba(124,58,237,0.08)' }}>
            🎯 <b>解題訣竅:</b> 看到 "imply / suggest / most likely" 時要找<b>原文沒明說但合理推論</b>的答案。
            排除直接出現在原文的選項(那是 detail question 答案)。
          </div>
        </div>
      </div>

      <div style={{ position: 'absolute', bottom: 24, left: 18, right: 18, display: 'flex', gap: 10 }}>
        <button style={{ flex: 1, padding: '14px', borderRadius: 16, border: `1.5px solid ${PR.line}`, background: PR.surface, color: PR.ink, fontSize: 14, fontWeight: 800 }}>類似題練習</button>
        <button style={{ flex: 1, padding: '14px', borderRadius: 16, border: 'none',
          background: `linear-gradient(180deg, ${PR.brand}, ${PR.brandDeep})`, color: '#fff', fontSize: 14, fontWeight: 800,
          boxShadow: '0 6px 16px rgba(230,140,30,0.4)' }}>下一題解析 →</button>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// 3. Full Exam Review Index — overview of all 200 questions with stats
// ─────────────────────────────────────────────────────────────
function AReviewOverview() {
  // Distribution of right/wrong/blank across 200 questions
  const rand = (s) => { let x = (s * 9301 + 49297) % 233280; return x / 233280; };
  const items = Array.from({ length: 200 }, (_, i) => {
    const r = rand(i + 5);
    if (i < 100) {
      // Listening: 86% accuracy
      return r < 0.86 ? 'right' : r < 0.96 ? 'wrong' : 'blank';
    } else {
      // Reading: 74% accuracy
      return r < 0.74 ? 'right' : r < 0.94 ? 'wrong' : 'blank';
    }
  });
  const stats = {
    right: items.filter(s => s === 'right').length,
    wrong: items.filter(s => s === 'wrong').length,
    blank: items.filter(s => s === 'blank').length,
  };

  // Part-level accuracy
  const partStats = [
    { part: 'P1', range: [1, 6], acc: 1.0, name: 'Photos' },
    { part: 'P2', range: [7, 31], acc: 0.92, name: 'Q-Response' },
    { part: 'P3', range: [32, 70], acc: 0.87, name: 'Conv.' },
    { part: 'P4', range: [71, 100], acc: 0.83, name: 'Talks' },
    { part: 'P5', range: [101, 130], acc: 0.83, name: 'Sentences' },
    { part: 'P6', range: [131, 146], acc: 0.81, name: 'Cloze' },
    { part: 'P7', range: [147, 200], acc: 0.69, name: 'Reading', weak: true },
  ];

  return (
    <div style={reviewStyles.page}>
      <IOSStatusBar/>
      <div style={{ padding: '10px 18px 14px', display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{ width: 38, height: 38, borderRadius: 12, background: PR.surface, border: `1px solid ${PR.line}`,
          display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>←</div>
        <div style={{ flex: 1, textAlign: 'center' }}>
          <div style={{ fontSize: 11, color: PR.ink3, fontWeight: 700 }}>REVIEW · Test 24</div>
          <div style={{ fontSize: 14, color: PR.ink, fontWeight: 800 }}>全卷檢討</div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 4, padding: '6px 10px', borderRadius: 999,
          background: PR.brandSoft, color: PR.brandDeep, fontSize: 11, fontWeight: 800 }}>共 200 題</div>
      </div>

      {/* Score banner */}
      <div style={{ margin: '0 18px 14px', padding: '16px 18px', borderRadius: 22, color: '#FFF8E7',
        background: `linear-gradient(135deg, #2A1F0F, #4A3520)`, position: 'relative', overflow: 'hidden' }}>
        <svg width="120" height="120" viewBox="0 0 120 120" style={{ position: 'absolute', right: -20, top: -20, opacity: 0.18 }}>
          {Array.from({ length: 8 }).map((_, i) => (
            <path key={i} d={`M60 60 L${60 + 50 * Math.cos(i * Math.PI / 4)} ${60 + 50 * Math.sin(i * Math.PI / 4)}`}
              stroke={PR.brand} strokeWidth="2"/>
          ))}
        </svg>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <div style={{ fontSize: 10, color: PR.brand, fontWeight: 800, letterSpacing: 2, textTransform: 'uppercase' }}>YOUR SCORE</div>
            <div style={{ fontSize: 42, fontWeight: 800, fontFamily: PR.display, lineHeight: 1, marginTop: 4, color: '#FFF8E7' }}>875</div>
            <div style={{ fontSize: 12, color: '#7FE9A3', fontWeight: 700, marginTop: 4 }}>↗ +55 vs 上次</div>
          </div>
          <div style={{ display: 'grid', gap: 6 }}>
            {[
              { l: '答對', v: stats.right, c: PR.success },
              { l: '答錯', v: stats.wrong, c: PR.danger },
              { l: '未答', v: stats.blank, c: 'rgba(255,248,231,0.5)' },
            ].map((s, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12 }}>
                <div style={{ width: 8, height: 8, borderRadius: 2, background: s.c }}/>
                <div style={{ color: 'rgba(255,248,231,0.75)' }}>{s.l}</div>
                <div style={{ fontWeight: 800, color: '#FFF8E7', fontVariantNumeric: 'tabular-nums', minWidth: 28, textAlign: 'right' }}>{s.v}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Part accuracy */}
      <div style={{ padding: '0 22px 8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ fontSize: 13, fontWeight: 800, color: PR.ink }}>📊 各 Part 正確率</div>
        <div style={{ fontSize: 11, color: PR.brandDeep, fontWeight: 700 }}>查看弱項 →</div>
      </div>
      <div style={{ margin: '0 18px 14px', padding: '14px 16px', borderRadius: 18, background: PR.surface, border: `1px solid ${PR.line}` }}>
        {partStats.map((p, i) => {
          const count = p.range[1] - p.range[0] + 1;
          const right = Math.round(count * p.acc);
          return (
            <div key={p.part} style={{ display: 'grid', gridTemplateColumns: '32px 48px 1fr 50px', gap: 8, alignItems: 'center',
              padding: '8px 0', borderTop: i > 0 ? `1px solid ${PR.line}` : 'none' }}>
              <div style={{ fontSize: 12, fontWeight: 800, color: p.weak ? PR.danger : PR.ink }}>{p.part}</div>
              <div style={{ fontSize: 11, color: PR.ink2, fontWeight: 600 }}>{p.name}</div>
              <div style={{ height: 8, borderRadius: 4, background: 'rgba(60,30,10,0.05)', overflow: 'hidden' }}>
                <div style={{ width: `${p.acc * 100}%`, height: '100%',
                  background: p.acc > 0.9 ? PR.success : p.acc > 0.8 ? PR.brand : PR.danger }}/>
              </div>
              <div style={{ fontSize: 12, fontWeight: 800, color: PR.ink, textAlign: 'right', fontVariantNumeric: 'tabular-nums' }}>{right}/{count}</div>
            </div>
          );
        })}
      </div>

      {/* AI summary */}
      <div style={{ margin: '0 18px 14px', padding: '14px 16px', borderRadius: 18,
        background: `linear-gradient(135deg, ${PR.accent}15, ${PR.accent}05)`,
        border: `1.5px solid ${PR.accent}33` }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
          {Ic.ai(PR.accent, 18)}
          <div style={{ fontSize: 13, fontWeight: 800, color: PR.accent }}>AI 整體評語</div>
        </div>
        <div style={{ fontSize: 13, lineHeight: 1.55, color: PR.ink }}>
          <b>聽力表現優秀</b> (440/495, +20),Part 4 略掉幾分。<b>閱讀仍是弱項</b> (415/495),特別是 Part 7 長篇推論題 (正確率 69%)。
          建議下週聚焦長文閱讀掃描技巧 + 推論題 10 套練習。
        </div>
      </div>

      {/* Question grid */}
      <div style={{ padding: '0 22px 8px', display: 'flex', justifyContent: 'space-between' }}>
        <div style={{ fontSize: 13, fontWeight: 800, color: PR.ink }}>🔍 點題目看解析</div>
        <div style={{ display: 'flex', gap: 8, fontSize: 10, fontWeight: 700, color: PR.ink2, alignItems: 'center' }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 3 }}><div style={{ width: 8, height: 8, borderRadius: 2, background: PR.success }}/>對</span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 3 }}><div style={{ width: 8, height: 8, borderRadius: 2, background: PR.danger }}/>錯</span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 3 }}><div style={{ width: 8, height: 8, borderRadius: 2, background: PR.ink3 }}/>空</span>
        </div>
      </div>
      <div style={{ padding: '0 18px 100px' }}>
        {partStats.slice(-2).map((sec) => (
          <div key={sec.part} style={{ marginBottom: 12 }}>
            <div style={{ fontSize: 11, fontWeight: 800, color: PR.ink2, marginBottom: 6, padding: '0 2px' }}>
              {sec.part} · {sec.name} ({sec.range[0]}-{sec.range[1]})
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(10, 1fr)', gap: 4 }}>
              {items.slice(sec.range[0] - 1, sec.range[1]).map((s, i) => {
                const bg = s === 'right' ? PR.success : s === 'wrong' ? PR.danger : 'rgba(60,30,10,0.08)';
                const c = s === 'right' || s === 'wrong' ? '#fff' : PR.ink3;
                return (
                  <div key={i} style={{ aspectRatio: 1, borderRadius: 6, background: bg,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 9, fontWeight: 800, color: c, fontFamily: 'ui-monospace, monospace' }}>
                    {sec.range[0] + i}
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <div style={{ position: 'absolute', bottom: 24, left: 18, right: 18, display: 'flex', gap: 10 }}>
        <button style={{ flex: 1, padding: '14px', borderRadius: 16, border: `1.5px solid ${PR.line}`, background: PR.surface, color: PR.ink, fontSize: 14, fontWeight: 800 }}>
          只看錯題 (28)
        </button>
        <button style={{ flex: 1, padding: '14px', borderRadius: 16, border: 'none',
          background: `linear-gradient(180deg, ${PR.brand}, ${PR.brandDeep})`, color: '#fff', fontSize: 14, fontWeight: 800,
          boxShadow: '0 6px 16px rgba(230,140,30,0.4)' }}>逐題詳解 →</button>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// 4. Part 6 review — cloze with paragraph context
// ─────────────────────────────────────────────────────────────
function AReviewCloze() {
  return (
    <div style={reviewStyles.page}>
      <IOSStatusBar/>
      <ReviewHeader part="Part 6 · 段落填空" qNum={142} qTotal={200}/>
      <ResultBanner correct={false} your="A. fast" ans="B. faster" time="24 秒"/>

      {/* Surrounding paragraph */}
      <div style={{ margin: '0 18px 14px', padding: '14px 16px', borderRadius: 18,
        background: PR.surface, border: `1px solid ${PR.line}` }}>
        <div style={{ fontSize: 12, fontWeight: 800, color: PR.ink, marginBottom: 8 }}>📧 原文段落</div>
        <div style={{ fontSize: 13, lineHeight: 1.75, color: PR.ink }}>
          As we begin the new fiscal year, we are pleased to announce the launch of our redesigned expense reporting platform.
          The new system streamlines submissions and provides{' '}
          <mark style={{ background: '#DCFCE7', color: '#15803D', padding: '1px 6px', borderRadius: 5, fontWeight: 800 }}>faster</mark>
          {' '}approval workflows for managers.
        </div>
      </div>

      {/* Options + why */}
      <div style={{ margin: '0 18px 14px', padding: '14px 16px', borderRadius: 18,
        background: PR.surface, border: `1px solid ${PR.line}` }}>
        <div style={{ fontSize: 11, fontWeight: 800, color: PR.ink3, marginBottom: 8, letterSpacing: 1 }}>選項分析</div>
        {[
          { k: 'A', v: 'fast', tw: '快的 (原級)', state: 'wrong', why: '少了比較對象,前後文沒有 "than"' },
          { k: 'B', v: 'faster', tw: '更快的 (比較級)', state: 'right', why: '隱含 "比舊系統" 更快,符合「換新系統」語境' },
          { k: 'C', v: 'fasten', tw: '繫緊 (動詞)', state: 'norm', why: '詞性不對 — 此處需形容詞' },
          { k: 'D', v: 'fastest', tw: '最快的 (最高級)', state: 'norm', why: '最高級需「三者以上」比較,無此明示' },
        ].map((c, i) => (
          <div key={c.k} style={{ display: 'flex', gap: 10, padding: '8px 0', alignItems: 'flex-start',
            borderTop: i > 0 ? `1px solid ${PR.line}` : 'none' }}>
            <div style={{ width: 26, height: 26, borderRadius: 8, flexShrink: 0,
              background: c.state === 'right' ? PR.success : c.state === 'wrong' ? PR.danger : PR.bg,
              color: c.state === 'right' || c.state === 'wrong' ? '#fff' : PR.ink3,
              border: c.state === 'norm' ? `1px solid ${PR.line}` : 'none',
              fontWeight: 800, fontSize: 12,
              display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{c.k}</div>
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
                <span style={{ fontSize: 14, fontWeight: 800, fontFamily: PR.display, color: PR.ink }}>{c.v}</span>
                <span style={{ fontSize: 11, color: PR.ink2 }}>{c.tw}</span>
                {c.state === 'right' && <span style={{ fontSize: 10, color: PR.success, fontWeight: 800, marginLeft: 'auto' }}>✓ 正解</span>}
                {c.state === 'wrong' && <span style={{ fontSize: 10, color: PR.danger, fontWeight: 800, marginLeft: 'auto' }}>你選</span>}
              </div>
              <div style={{ fontSize: 11, color: PR.ink2, marginTop: 3, lineHeight: 1.4 }}>{c.why}</div>
            </div>
          </div>
        ))}
      </div>

      {/* AI rule */}
      <div style={{ margin: '0 18px 100px', padding: '16px 18px', borderRadius: 18,
        background: `linear-gradient(135deg, ${PR.accent}10, ${PR.accent}05)`,
        border: `1.5px solid ${PR.accent}33` }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
          {Ic.ai(PR.accent, 18)}
          <div style={{ fontSize: 13, fontWeight: 800, color: PR.accent }}>關鍵文法</div>
        </div>
        <div style={{ fontSize: 13, lineHeight: 1.6, color: PR.ink }}>
          <b>比較級 (comparative) 的隱含比較:</b>
          <div style={{ marginTop: 8, padding: 10, borderRadius: 10, background: 'rgba(0,0,0,0.04)', fontFamily: 'ui-monospace, monospace', fontSize: 12 }}>
            "We are launching <b style={{ color: PR.brand }}>a redesigned</b> platform with <b style={{ color: PR.success }}>faster</b> workflows."<br/>
            ↳ 隱含 "(faster than the old one)"
          </div>
          <div style={{ marginTop: 10, fontSize: 12, color: PR.ink2 }}>
            • <b>原級</b> (fast): 單純描述,需「as ... as」做比較<br/>
            • <b>比較級</b> (faster): 即使沒寫 "than" 也常用於「升級 / 換代」語境<br/>
            • <b>最高級</b> (fastest): 必須有明確的「眾多選項中最 X 的」對象
          </div>
        </div>
      </div>

      <div style={{ position: 'absolute', bottom: 24, left: 18, right: 18, display: 'flex', gap: 10 }}>
        <button style={{ flex: 1, padding: '14px', borderRadius: 16, border: `1.5px solid ${PR.line}`, background: PR.surface, color: PR.ink, fontSize: 14, fontWeight: 800 }}>加入錯題本</button>
        <button style={{ flex: 1, padding: '14px', borderRadius: 16, border: 'none',
          background: `linear-gradient(180deg, ${PR.brand}, ${PR.brandDeep})`, color: '#fff', fontSize: 14, fontWeight: 800,
          boxShadow: '0 6px 16px rgba(230,140,30,0.4)' }}>下一題解析 →</button>
      </div>
    </div>
  );
}

Object.assign(window, {
  AReviewListening, AReviewReading, AReviewOverview, AReviewCloze,
});
