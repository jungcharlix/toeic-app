// Deeper diagnostic & prescription screens
// (1) Skill-level breakdown across 30+ sub-skills with error patterns
// (2) Personalized "prescription" screen — concrete remedies per weakness
// (3) Single-question deep dive with time/elimination/confidence analysis
// All Style A · Amber

const PD = window.PaletteA;

const diagStyles = {
  page: { minHeight: '100%', background: PD.bg, fontFamily: PD.font, color: PD.ink },
};

// ─────────────────────────────────────────────────────────────
// 1. Skill Diagnostic Report — 30+ sub-skills mapped from errors
// ─────────────────────────────────────────────────────────────
function ASkillDiagnostic() {
  // Skills grouped by section
  const skills = {
    listening: [
      { name: '人物識別', acc: 0.95, q: 18, ic: '👤', level: 'strong' },
      { name: '地點推斷', acc: 0.88, q: 14, ic: '📍', level: 'strong' },
      { name: '主旨題', acc: 0.83, q: 12, ic: '🎯', level: 'mid' },
      { name: '細節題', acc: 0.72, q: 28, ic: '🔍', level: 'weak', delta: -8 },
      { name: '意圖推論', acc: 0.68, q: 9, ic: '💭', level: 'weak', delta: -12 },
      { name: '圖表對應', acc: 0.78, q: 8, ic: '📊', level: 'mid' },
      { name: '同音異義', acc: 0.50, q: 6, ic: '🗣️', level: 'critical', delta: -22 },
      { name: '英澳腔調適應', acc: 0.62, q: 12, ic: '🌍', level: 'weak', delta: -15 },
    ],
    reading: [
      { name: '介系詞', acc: 0.67, q: 9, ic: '🔗', level: 'weak', delta: -16 },
      { name: '動詞時態', acc: 0.85, q: 12, ic: '⏰', level: 'strong' },
      { name: '詞性辨識', acc: 0.71, q: 14, ic: '🏷️', level: 'weak', delta: -12 },
      { name: '商務詞彙', acc: 0.79, q: 18, ic: '💼', level: 'mid' },
      { name: '連接詞', acc: 0.62, q: 8, ic: '↔️', level: 'weak', delta: -18 },
      { name: '長文掃讀', acc: 0.58, q: 24, ic: '📰', level: 'critical', delta: -25 },
      { name: '推論題', acc: 0.69, q: 18, ic: '🧠', level: 'weak', delta: -14 },
      { name: '同義字替換', acc: 0.65, q: 14, ic: '🔄', level: 'weak', delta: -17 },
    ],
  };

  const levelColor = {
    strong: { bg: '#DCFCE7', c: '#15803D', label: '優秀' },
    mid: { bg: '#FEF3C7', c: '#92400E', label: '中等' },
    weak: { bg: '#FFE3D6', c: '#C4441C', label: '薄弱' },
    critical: { bg: '#FCEDED', c: '#B91C1C', label: '危險' },
  };

  return (
    <div style={diagStyles.page}>
      <IOSStatusBar/>
      <div style={{ padding: '10px 18px 14px', display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{ width: 38, height: 38, borderRadius: 12, background: PD.surface, border: `1px solid ${PD.line}`,
          display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>←</div>
        <div style={{ flex: 1, textAlign: 'center' }}>
          <div style={{ fontSize: 11, color: PD.ink3, fontWeight: 700 }}>SKILL DIAGNOSTIC</div>
          <div style={{ fontSize: 14, color: PD.ink, fontWeight: 800 }}>能力細項診斷</div>
        </div>
        <div style={{ width: 38, height: 38, borderRadius: 12, background: PD.brandSoft,
          display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{Ic.ai(PD.brandDeep, 18)}</div>
      </div>

      {/* Summary */}
      <div style={{ margin: '0 18px 14px', padding: '16px 18px', borderRadius: 22, color: '#FFF8E7',
        background: `linear-gradient(135deg, #2A1F0F, #4A3520)`, position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'relative', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <div style={{ fontSize: 10, color: PD.brand, fontWeight: 800, letterSpacing: 2 }}>AI DIAGNOSIS · 16 SKILLS</div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, marginTop: 4 }}>
              <div style={{ fontSize: 36, fontWeight: 800, fontFamily: PD.display, color: '#FFF8E7', lineHeight: 1 }}>3</div>
              <div style={{ fontSize: 13, color: PD.brandSoft }}>項危險弱點需立即補強</div>
            </div>
            <div style={{ fontSize: 11, color: 'rgba(255,248,231,0.7)', marginTop: 6 }}>
              基於近 5 次考試 · 共 942 題作答紀錄
            </div>
          </div>
        </div>
        {/* mini distribution */}
        <div style={{ marginTop: 14, display: 'flex', gap: 4, height: 8, borderRadius: 4, overflow: 'hidden' }}>
          <div style={{ flex: 3, background: PD.success }}/>
          <div style={{ flex: 5, background: PD.warn }}/>
          <div style={{ flex: 6, background: '#F97316' }}/>
          <div style={{ flex: 2, background: PD.danger }}/>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 6, fontSize: 10, color: 'rgba(255,248,231,0.7)' }}>
          <span>3 優秀</span><span>5 中等</span><span>6 薄弱</span><span>2 危險</span>
        </div>
      </div>

      {/* Priority alert */}
      <div style={{ margin: '0 18px 14px', padding: '14px 16px', borderRadius: 18,
        background: '#FCEDED', border: `1.5px solid ${PD.danger}33`,
        display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{ width: 38, height: 38, borderRadius: 12, background: PD.danger, color: '#fff', flexShrink: 0,
          display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, fontWeight: 800 }}>🚨</div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 12, fontWeight: 800, color: PD.danger }}>最關鍵: 長文掃讀 + 同音異義</div>
          <div style={{ fontSize: 11, color: PD.ink2, lineHeight: 1.4, marginTop: 2 }}>
            這 2 項拉低你 <b style={{ color: PD.danger }}>-58 分</b> · 集中補強可望破 900
          </div>
        </div>
        <div style={{ fontSize: 12, color: PD.danger, fontWeight: 800 }}>→</div>
      </div>

      {/* Listening skills */}
      <div style={{ padding: '0 22px 8px', display: 'flex', justifyContent: 'space-between' }}>
        <div style={{ fontSize: 13, fontWeight: 800, color: PD.ink }}>🎧 聽力能力 (8 項)</div>
        <div style={{ fontSize: 11, color: PD.ink2, fontWeight: 700 }}>平均 76%</div>
      </div>
      <div style={{ margin: '0 18px 16px', padding: '4px 0', borderRadius: 18, background: PD.surface, border: `1px solid ${PD.line}` }}>
        {skills.listening.map((s, i) => {
          const lv = levelColor[s.level];
          return (
            <div key={i} style={{ display: 'grid', gridTemplateColumns: '32px 1fr 70px 24px', gap: 8, alignItems: 'center',
              padding: '10px 14px', borderTop: i > 0 ? `1px solid ${PD.line}` : 'none' }}>
              <div style={{ fontSize: 18, textAlign: 'center' }}>{s.ic}</div>
              <div style={{ minWidth: 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <span style={{ fontSize: 13, fontWeight: 700, color: PD.ink }}>{s.name}</span>
                  {s.delta && <span style={{ fontSize: 10, color: PD.danger, fontWeight: 800 }}>{s.delta}分</span>}
                </div>
                <div style={{ height: 5, borderRadius: 3, background: 'rgba(60,30,10,0.06)', marginTop: 4, overflow: 'hidden' }}>
                  <div style={{ width: `${s.acc * 100}%`, height: '100%', background: lv.c }}/>
                </div>
                <div style={{ fontSize: 10, color: PD.ink3, fontWeight: 600, marginTop: 2 }}>{s.q} 題作答 · 正確率 {Math.round(s.acc * 100)}%</div>
              </div>
              <div style={{ padding: '4px 8px', borderRadius: 999, background: lv.bg, color: lv.c,
                fontSize: 10, fontWeight: 800, textAlign: 'center' }}>{lv.label}</div>
              <div style={{ fontSize: 14, color: PD.ink3, fontWeight: 700, textAlign: 'right' }}>›</div>
            </div>
          );
        })}
      </div>

      {/* Reading skills */}
      <div style={{ padding: '0 22px 8px', display: 'flex', justifyContent: 'space-between' }}>
        <div style={{ fontSize: 13, fontWeight: 800, color: PD.ink }}>📖 閱讀能力 (8 項)</div>
        <div style={{ fontSize: 11, color: PD.ink2, fontWeight: 700 }}>平均 70%</div>
      </div>
      <div style={{ margin: '0 18px 100px', padding: '4px 0', borderRadius: 18, background: PD.surface, border: `1px solid ${PD.line}` }}>
        {skills.reading.map((s, i) => {
          const lv = levelColor[s.level];
          return (
            <div key={i} style={{ display: 'grid', gridTemplateColumns: '32px 1fr 70px 24px', gap: 8, alignItems: 'center',
              padding: '10px 14px', borderTop: i > 0 ? `1px solid ${PD.line}` : 'none' }}>
              <div style={{ fontSize: 18, textAlign: 'center' }}>{s.ic}</div>
              <div style={{ minWidth: 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <span style={{ fontSize: 13, fontWeight: 700, color: PD.ink }}>{s.name}</span>
                  {s.delta && <span style={{ fontSize: 10, color: PD.danger, fontWeight: 800 }}>{s.delta}分</span>}
                </div>
                <div style={{ height: 5, borderRadius: 3, background: 'rgba(60,30,10,0.06)', marginTop: 4, overflow: 'hidden' }}>
                  <div style={{ width: `${s.acc * 100}%`, height: '100%', background: lv.c }}/>
                </div>
                <div style={{ fontSize: 10, color: PD.ink3, fontWeight: 600, marginTop: 2 }}>{s.q} 題作答 · 正確率 {Math.round(s.acc * 100)}%</div>
              </div>
              <div style={{ padding: '4px 8px', borderRadius: 999, background: lv.bg, color: lv.c,
                fontSize: 10, fontWeight: 800, textAlign: 'center' }}>{lv.label}</div>
              <div style={{ fontSize: 14, color: PD.ink3, fontWeight: 700, textAlign: 'right' }}>›</div>
            </div>
          );
        })}
      </div>

      <div style={{ position: 'absolute', bottom: 24, left: 18, right: 18 }}>
        <button style={{ width: '100%', padding: '15px', borderRadius: 18, border: 'none',
          background: `linear-gradient(180deg, ${PD.brand}, ${PD.brandDeep})`, color: '#fff', fontSize: 15, fontWeight: 800,
          boxShadow: '0 8px 20px rgba(230,140,30,0.4), inset 0 -3px 0 rgba(0,0,0,0.15)' }}>
          🎯 查看個人化改善處方箋
        </button>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// 2. Prescription — concrete remedies per weakness
// ─────────────────────────────────────────────────────────────
function APrescription() {
  return (
    <div style={diagStyles.page}>
      <IOSStatusBar/>
      <div style={{ padding: '10px 18px 14px', display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{ width: 38, height: 38, borderRadius: 12, background: PD.surface, border: `1px solid ${PD.line}`,
          display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>←</div>
        <div style={{ flex: 1, textAlign: 'center' }}>
          <div style={{ fontSize: 11, color: PD.ink3, fontWeight: 700 }}>個人化處方箋</div>
          <div style={{ fontSize: 14, color: PD.ink, fontWeight: 800 }}>對症下藥 · 4 週計畫</div>
        </div>
        <div style={{ width: 38, height: 38, borderRadius: 12, background: PD.surface, border: `1px solid ${PD.line}`,
          display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16 }}>⋯</div>
      </div>

      {/* Hero — projected score */}
      <div style={{ margin: '0 18px 14px', padding: '20px 22px', borderRadius: 24,
        background: `linear-gradient(135deg, ${PD.accent}, #4F1FB8)`, color: '#fff', position: 'relative', overflow: 'hidden' }}>
        <svg width="180" height="180" viewBox="0 0 180 180" style={{ position: 'absolute', right: -30, top: -30, opacity: 0.18 }}>
          <circle cx="90" cy="90" r="80" stroke="#fff" strokeWidth="1" fill="none"/>
          <circle cx="90" cy="90" r="50" stroke="#fff" strokeWidth="1" fill="none"/>
        </svg>
        <div style={{ position: 'relative' }}>
          <div style={{ fontSize: 10, fontWeight: 800, letterSpacing: 2, opacity: 0.95 }}>AI PROJECTED · 4 WEEKS LATER</div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 12, marginTop: 6 }}>
            <div style={{ fontSize: 13, opacity: 0.7 }}>875</div>
            <div style={{ fontSize: 16, opacity: 0.7 }}>→</div>
            <div style={{ fontSize: 44, fontWeight: 800, fontFamily: PD.display, lineHeight: 1 }}>935</div>
            <div style={{ fontSize: 14, fontWeight: 800, color: '#A7F3D0' }}>+60</div>
          </div>
          <div style={{ marginTop: 10, fontSize: 12, opacity: 0.9, lineHeight: 1.5 }}>
            按處方箋執行 4 週 · 預估可達 935 分<br/>
            <b>突破 900 機率 87%</b> · 突破 950 機率 42%
          </div>
        </div>
      </div>

      {/* Prescriptions per weakness */}
      <div style={{ padding: '0 22px 8px', fontSize: 13, fontWeight: 800, color: PD.ink, display: 'flex', justifyContent: 'space-between' }}>
        <span>🎯 3 個關鍵處方</span><span style={{ fontSize: 11, color: PD.ink2, fontWeight: 700 }}>依嚴重度排序</span>
      </div>

      <div style={{ padding: '0 18px 100px', display: 'grid', gap: 12 }}>

        {/* Rx 1 — Long passage scanning */}
        <div style={{ borderRadius: 20, background: PD.surface, border: `1.5px solid ${PD.danger}55`,
          padding: '16px 18px', position: 'relative' }}>
          <div style={{ position: 'absolute', top: -8, left: 14, padding: '3px 10px', borderRadius: 999,
            background: PD.danger, color: '#fff', fontSize: 10, fontWeight: 800 }}>處方 #1 · 危險</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 6, marginBottom: 12 }}>
            <div style={{ fontSize: 32 }}>📰</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 15, fontWeight: 800, color: PD.ink }}>長文掃讀 (Part 7)</div>
              <div style={{ fontSize: 11, color: PD.ink2, marginTop: 1 }}>正確率 58% · 拉低 25 分</div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: 10, color: PD.success, fontWeight: 800 }}>目標</div>
              <div style={{ fontSize: 13, fontWeight: 800, color: PD.success }}>+18 分</div>
            </div>
          </div>

          {/* Symptom */}
          <div style={{ padding: '10px 12px', borderRadius: 12, background: '#FCEDED', marginBottom: 10 }}>
            <div style={{ fontSize: 10, fontWeight: 800, color: PD.danger, letterSpacing: 1, marginBottom: 4 }}>🩺 症狀分析</div>
            <div style={{ fontSize: 12, color: PD.ink, lineHeight: 1.5 }}>
              你平均閱讀速度 <b>142 字/分</b> (目標需 180+),長篇 (300+ 字) 後半段準確率掉 28%。<br/>
              典型錯誤: 卡在每個生字 → 時間不夠 → 後 10 題猜題
            </div>
          </div>

          {/* Treatment */}
          <div style={{ fontSize: 11, fontWeight: 800, color: PD.brandDeep, marginBottom: 8, letterSpacing: 1 }}>💊 治療方案 · 4 週</div>
          <div style={{ display: 'grid', gap: 6 }}>
            {[
              { wk: '第 1 週', t: '計時掃讀練習 · 每天 3 篇 (15 min)', daily: '5 ⭐' },
              { wk: '第 2 週', t: '關鍵字定位法 · 強化題幹→原文映射 (20 min)', daily: '5 ⭐' },
              { wk: '第 3 週', t: '段落主旨速判訓練 · 30 篇短篇 (25 min)', daily: '4 ⭐' },
              { wk: '第 4 週', t: '完整 Part 7 計時實戰 · 每天 1 套', daily: '4 ⭐' },
            ].map((w, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '8px 10px',
                borderRadius: 10, background: PD.bg }}>
                <div style={{ fontSize: 10, fontWeight: 800, color: PD.brandDeep, padding: '2px 6px', borderRadius: 6,
                  background: PD.brandSoft, minWidth: 44, textAlign: 'center' }}>{w.wk}</div>
                <div style={{ flex: 1, fontSize: 12, color: PD.ink, fontWeight: 600 }}>{w.t}</div>
                <div style={{ fontSize: 10, color: PD.gold, fontWeight: 800 }}>{w.daily}</div>
              </div>
            ))}
          </div>

          <button style={{ width: '100%', marginTop: 12, padding: '11px', borderRadius: 12, border: 'none',
            background: PD.danger, color: '#fff', fontSize: 13, fontWeight: 800,
            boxShadow: '0 4px 12px rgba(220,38,38,0.3)' }}>
            🚀 立即開始 · 第 1 週 Day 1
          </button>
        </div>

        {/* Rx 2 — Homophones */}
        <div style={{ borderRadius: 20, background: PD.surface, border: `1.5px solid ${PD.danger}55`,
          padding: '16px 18px', position: 'relative' }}>
          <div style={{ position: 'absolute', top: -8, left: 14, padding: '3px 10px', borderRadius: 999,
            background: PD.danger, color: '#fff', fontSize: 10, fontWeight: 800 }}>處方 #2 · 危險</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 6, marginBottom: 12 }}>
            <div style={{ fontSize: 32 }}>🗣️</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 15, fontWeight: 800, color: PD.ink }}>同音異義 + 英澳腔調</div>
              <div style={{ fontSize: 11, color: PD.ink2, marginTop: 1 }}>正確率 50% + 62% · 拉低 33 分</div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: 10, color: PD.success, fontWeight: 800 }}>目標</div>
              <div style={{ fontSize: 13, fontWeight: 800, color: PD.success }}>+22 分</div>
            </div>
          </div>

          <div style={{ padding: '10px 12px', borderRadius: 12, background: '#FCEDED', marginBottom: 10 }}>
            <div style={{ fontSize: 10, fontWeight: 800, color: PD.danger, letterSpacing: 1, marginBottom: 4 }}>🩺 症狀分析</div>
            <div style={{ fontSize: 12, color: PD.ink, lineHeight: 1.5 }}>
              Part 2 同音陷阱 (e.g. <i>"copy / coffee"</i>, <i>"meet / meat"</i>) 一直選錯字面相似的。<br/>
              英澳腔錯誤集中在 "schedule"、"vase"、"can't" 等發音差異字。
            </div>
          </div>

          <div style={{ fontSize: 11, fontWeight: 800, color: PD.brandDeep, marginBottom: 8, letterSpacing: 1 }}>💊 治療方案 · 每日 15 min</div>
          <div style={{ display: 'grid', gap: 6 }}>
            {[
              { wk: '日常', t: '同音陷阱字庫 · 60 組高頻 (5 min)', daily: '⭐' },
              { wk: '日常', t: '英澳發音對比聽寫 · 10 題 (5 min)', daily: '⭐' },
              { wk: '週末', t: 'Part 2 模考 25 題 · 限定英澳腔', daily: '⭐⭐' },
            ].map((w, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '8px 10px',
                borderRadius: 10, background: PD.bg }}>
                <div style={{ fontSize: 10, fontWeight: 800, color: PD.brandDeep, padding: '2px 6px', borderRadius: 6,
                  background: PD.brandSoft, minWidth: 44, textAlign: 'center' }}>{w.wk}</div>
                <div style={{ flex: 1, fontSize: 12, color: PD.ink, fontWeight: 600 }}>{w.t}</div>
                <div style={{ fontSize: 10, color: PD.gold, fontWeight: 800 }}>{w.daily}</div>
              </div>
            ))}
          </div>

          <button style={{ width: '100%', marginTop: 12, padding: '11px', borderRadius: 12, border: 'none',
            background: PD.danger, color: '#fff', fontSize: 13, fontWeight: 800,
            boxShadow: '0 4px 12px rgba(220,38,38,0.3)' }}>
            🎧 試聽 5 組同音陷阱
          </button>
        </div>

        {/* Rx 3 — Connectives (warning level) */}
        <div style={{ borderRadius: 20, background: PD.surface, border: `1.5px solid ${PD.warn}55`,
          padding: '16px 18px', position: 'relative' }}>
          <div style={{ position: 'absolute', top: -8, left: 14, padding: '3px 10px', borderRadius: 999,
            background: PD.warn, color: '#fff', fontSize: 10, fontWeight: 800 }}>處方 #3 · 薄弱</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 6, marginBottom: 12 }}>
            <div style={{ fontSize: 32 }}>🔗</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 15, fontWeight: 800, color: PD.ink }}>連接詞 + 介系詞</div>
              <div style={{ fontSize: 11, color: PD.ink2, marginTop: 1 }}>62% + 67% · 拉低 16 分</div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: 10, color: PD.success, fontWeight: 800 }}>目標</div>
              <div style={{ fontSize: 13, fontWeight: 800, color: PD.success }}>+14 分</div>
            </div>
          </div>

          <div style={{ padding: '10px 12px', borderRadius: 12, background: '#FEF3C7', marginBottom: 10 }}>
            <div style={{ fontSize: 10, fontWeight: 800, color: '#92400E', letterSpacing: 1, marginBottom: 4 }}>🩺 症狀分析</div>
            <div style={{ fontSize: 12, color: PD.ink, lineHeight: 1.5 }}>
              詞性混淆 (43% 錯誤模式) — 常選對字根但錯詞性。例如 "<i>despite</i>" 後接 N,你常選 "<i>although</i>"(後接子句)。
            </div>
          </div>

          <div style={{ fontSize: 11, fontWeight: 800, color: PD.brandDeep, marginBottom: 8, letterSpacing: 1 }}>💊 治療方案 · 每日 10 min</div>
          <div style={{ display: 'grid', gap: 6 }}>
            {[
              { t: '介系詞時間/地點對照卡 (on/at/in) · 15 組', daily: '⭐' },
              { t: '連接詞語意分類 · because vs although vs despite', daily: '⭐' },
              { t: 'Part 5 文法專項 · 20 題/天', daily: '⭐⭐' },
            ].map((w, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '8px 10px',
                borderRadius: 10, background: PD.bg }}>
                <div style={{ width: 24, height: 24, borderRadius: 8, background: PD.brandSoft, color: PD.brandDeep,
                  display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 800 }}>{i+1}</div>
                <div style={{ flex: 1, fontSize: 12, color: PD.ink, fontWeight: 600 }}>{w.t}</div>
                <div style={{ fontSize: 10, color: PD.gold, fontWeight: 800 }}>{w.daily}</div>
              </div>
            ))}
          </div>
        </div>

      </div>

      <div style={{ position: 'absolute', bottom: 24, left: 18, right: 18, display: 'flex', gap: 10 }}>
        <button style={{ flex: 1, padding: '14px', borderRadius: 16, border: `1.5px solid ${PD.line}`, background: PD.surface, color: PD.ink, fontSize: 14, fontWeight: 800 }}>
          僅儲存
        </button>
        <button style={{ flex: 2, padding: '14px', borderRadius: 16, border: 'none',
          background: `linear-gradient(180deg, ${PD.brand}, ${PD.brandDeep})`, color: '#fff', fontSize: 14, fontWeight: 800,
          boxShadow: '0 6px 16px rgba(230,140,30,0.4)' }}>
          ✓ 套用 4 週處方 + 排入計畫
        </button>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// 3. Single Question Deep Dive — analyze ONE wrong answer
// ─────────────────────────────────────────────────────────────
function AQuestionDeepDive() {
  return (
    <div style={diagStyles.page}>
      <IOSStatusBar/>
      <div style={{ padding: '10px 18px 14px', display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{ width: 38, height: 38, borderRadius: 12, background: PD.surface, border: `1px solid ${PD.line}`,
          display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>←</div>
        <div style={{ flex: 1, textAlign: 'center' }}>
          <div style={{ fontSize: 11, color: PD.ink3, fontWeight: 700 }}>DEEP DIVE · Q 156</div>
          <div style={{ fontSize: 14, color: PD.ink, fontWeight: 800 }}>單題深度分析</div>
        </div>
        <div style={{ width: 38, height: 38, borderRadius: 12, background: PD.surface, border: `1px solid ${PD.line}`,
          display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16 }}>📝</div>
      </div>

      {/* Result + difficulty */}
      <div style={{ margin: '0 18px 14px', padding: '14px 16px', borderRadius: 18,
        background: '#FCEDED', border: `1.5px solid ${PD.danger}33` }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 10 }}>
          <div style={{ width: 40, height: 40, borderRadius: 12, background: PD.danger,
            display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            {Ic.x('#fff', 22)}
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 14, fontWeight: 800, color: PD.danger }}>答錯 · 你選 B,正解 D</div>
            <div style={{ fontSize: 11, color: PD.ink2 }}>Part 7 · 推論題 · 中等難度 (★★★)</div>
          </div>
        </div>
        {/* 4 stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 6 }}>
          {[
            { l: '作答時間', v: '1:48', sub: '平均 0:45', warn: true },
            { l: '信心', v: '低', sub: '猶豫 3 次', warn: true },
            { l: '社群正確率', v: '64%', sub: '中等難度' },
            { l: '常選錯誤', v: 'B', sub: '38% 同學' },
          ].map((s, i) => (
            <div key={i} style={{ padding: '8px 6px', borderRadius: 10, background: '#fff', textAlign: 'center' }}>
              <div style={{ fontSize: 14, fontWeight: 800, color: s.warn ? PD.danger : PD.ink, fontFamily: PD.display }}>{s.v}</div>
              <div style={{ fontSize: 9, color: PD.ink2, fontWeight: 700, marginTop: 1 }}>{s.l}</div>
              <div style={{ fontSize: 8, color: PD.ink3, fontWeight: 600, marginTop: 1 }}>{s.sub}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Elimination analysis */}
      <div style={{ margin: '0 18px 14px', padding: '16px 18px', borderRadius: 18,
        background: PD.surface, border: `1px solid ${PD.line}` }}>
        <div style={{ fontSize: 12, fontWeight: 800, color: PD.ink, marginBottom: 10 }}>🔍 選項排除分析</div>
        <div style={{ display: 'grid', gap: 8 }}>
          {[
            { k: 'A', en: 'It will be permanently closed', st: 'wrong-easy', why: '直接矛盾,原文說「擴建」', tag: '陷阱 1' },
            { k: 'B', en: 'It serves only Asian cuisine', st: 'you', why: '⚠️ 你選了這個 — 原文確實提到 "Asian dishes",但 "only" 太絕對', tag: '部分錯誤陷阱' },
            { k: 'C', en: 'It has been damaged by a storm', st: 'wrong-easy', why: '原文未提及任何災害', tag: '無關項' },
            { k: 'D', en: 'It is too small for current staff', st: 'right', why: '✓ 從「擴建 40%」可推論現在不夠用', tag: '正確推論' },
          ].map((c) => (
            <div key={c.k} style={{ display: 'flex', gap: 10, padding: '10px',
              borderRadius: 12,
              background: c.st === 'right' ? '#DCFCE7' : c.st === 'you' ? '#FCEDED' : PD.bg,
              border: `1.5px solid ${c.st === 'right' ? PD.success : c.st === 'you' ? PD.danger : 'transparent'}` }}>
              <div style={{ width: 26, height: 26, borderRadius: 8, flexShrink: 0,
                background: c.st === 'right' ? PD.success : c.st === 'you' ? PD.danger : 'rgba(60,30,10,0.1)',
                color: c.st === 'right' || c.st === 'you' ? '#fff' : PD.ink3,
                display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 12 }}>{c.k}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 12, fontWeight: 700, color: PD.ink, marginBottom: 3 }}>{c.en}</div>
                <div style={{ fontSize: 10, fontWeight: 800, color: c.st === 'right' ? PD.success : c.st === 'you' ? PD.danger : PD.ink3,
                  padding: '2px 6px', borderRadius: 999, display: 'inline-block',
                  background: c.st === 'right' ? 'rgba(22,163,74,0.12)' : c.st === 'you' ? 'rgba(220,38,38,0.12)' : 'rgba(0,0,0,0.05)' }}>{c.tag}</div>
                <div style={{ fontSize: 11, color: PD.ink2, marginTop: 5, lineHeight: 1.4 }}>{c.why}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Why you got it wrong — pattern */}
      <div style={{ margin: '0 18px 14px', padding: '16px 18px', borderRadius: 18,
        background: `linear-gradient(135deg, ${PD.accent}10, ${PD.accent}05)`,
        border: `1.5px solid ${PD.accent}33` }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
          {Ic.ai(PD.accent, 18)}
          <div style={{ fontSize: 13, fontWeight: 800, color: PD.accent }}>你為什麼答錯</div>
        </div>
        <div style={{ fontSize: 13, color: PD.ink, lineHeight: 1.6 }}>
          <b>典型陷阱: 「部分相符」</b><br/>
          選項 B 提到 "Asian cuisine" 確實是原文出現的字,但加了 <b>"only"</b> 變絕對化 — 這是 TOEIC Part 7 最常見的錯誤選項類型。
        </div>
        <div style={{ marginTop: 10, padding: 10, borderRadius: 10, background: 'rgba(124,58,237,0.08)' }}>
          <div style={{ fontSize: 11, fontWeight: 800, color: PD.accent, marginBottom: 4 }}>📌 你最近 5 題類似錯誤</div>
          <div style={{ fontSize: 11, color: PD.ink, lineHeight: 1.5 }}>
            Q 153 (only), Q 168 (always), Q 184 (never), Q 191 (all) — 都選了含<b>絕對化字詞</b>的錯誤選項
          </div>
        </div>
      </div>

      {/* Recommended actions */}
      <div style={{ margin: '0 18px 100px', padding: '14px 16px', borderRadius: 18,
        background: PD.surface, border: `1px solid ${PD.line}` }}>
        <div style={{ fontSize: 12, fontWeight: 800, color: PD.ink, marginBottom: 10 }}>💊 對症練習推薦</div>
        <div style={{ display: 'grid', gap: 8 }}>
          {[
            { ic: '🎯', t: '絕對化陷阱辨識 · 10 題', sub: 'always / only / never / all', xp: 80 },
            { ic: '🧠', t: '推論題 vs 細節題判別 · 15 題', sub: '看到 imply/suggest 不要選原文有的', xp: 120 },
            { ic: '⏱', t: '單題限時 45 秒挑戰 · Part 7 10 題', sub: '你這題用了 1:48,需要加速', xp: 100 },
          ].map((a, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px',
              borderRadius: 12, background: PD.bg }}>
              <div style={{ fontSize: 20 }}>{a.ic}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 12, fontWeight: 800, color: PD.ink }}>{a.t}</div>
                <div style={{ fontSize: 10, color: PD.ink2, marginTop: 1 }}>{a.sub}</div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                {Ic.spark(PD.gold, 11)}<span style={{ fontSize: 10, fontWeight: 800, color: PD.gold }}>{a.xp}</span>
              </div>
              <div style={{ fontSize: 14, color: PD.brandDeep, fontWeight: 800 }}>→</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ position: 'absolute', bottom: 24, left: 18, right: 18, display: 'flex', gap: 10 }}>
        <button style={{ width: 56, padding: '14px', borderRadius: 16, border: `1.5px solid ${PD.line}`, background: PD.surface,
          fontSize: 16, color: PD.ink2 }}>📝</button>
        <button style={{ flex: 1, padding: '14px', borderRadius: 16, border: `1.5px solid ${PD.line}`, background: PD.surface,
          color: PD.ink, fontSize: 14, fontWeight: 800 }}>同類題練習</button>
        <button style={{ flex: 1, padding: '14px', borderRadius: 16, border: 'none',
          background: `linear-gradient(180deg, ${PD.brand}, ${PD.brandDeep})`, color: '#fff', fontSize: 14, fontWeight: 800,
          boxShadow: '0 6px 16px rgba(230,140,30,0.4)' }}>下一題分析 →</button>
      </div>
    </div>
  );
}

Object.assign(window, { ASkillDiagnostic, APrescription, AQuestionDeepDive });
