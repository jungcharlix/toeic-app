// Exam Library — multiple mock test rounds + history (Style A · Amber)
// Two new screens: ExamLibrary (list of all test rounds with status/filters)
// and ExamHistory (progression chart + score list across rounds).

const PL = window.PaletteA;

const libStyles = {
  page: { minHeight: '100%', background: PL.bg, fontFamily: PL.font, color: PL.ink },
};

// Mock test rounds — 24 sets reflecting real TOEIC topic clusters
const TEST_ROUNDS = [
  { n: 24, title: '商業會議與簡報', topic: 'Business Meetings', diff: 5, status: 'progress', pct: 0.6, score: null, date: '今天',
    parts: '聽力 完成 · 閱讀 28/100', cover: ['#FCE4B6', '#E89318'] },
  { n: 23, title: '全英文職場情境', topic: 'Workplace English', diff: 5, status: 'done', score: 875, prev: 820, date: '2 天前',
    parts: '+55 vs 上次', cover: ['#FBE8D6', '#C66D0F'] },
  { n: 22, title: '旅遊與接待服務', topic: 'Travel & Hospitality', diff: 4, status: 'done', score: 820, prev: 790, date: '1 週前',
    parts: '+30', cover: ['#DCFCE7', '#16A34A'] },
  { n: 21, title: '行銷與廣告策略', topic: 'Marketing', diff: 4, status: 'done', score: 790, prev: 760, date: '2 週前',
    parts: '+30', cover: ['#E0E7FF', '#4F46E5'] },
  { n: 20, title: '製造業與供應鏈', topic: 'Manufacturing', diff: 4, status: 'done', score: 805, prev: 770, date: '3 週前',
    parts: '+35', cover: ['#FEF3C7', '#92400E'] },
  { n: 19, title: '財務報表與會計', topic: 'Finance', diff: 5, status: 'done', score: 760, prev: 730, date: '1 個月前',
    parts: '+30', cover: ['#F3E8FF', '#7C3AED'] },
  { n: 18, title: '法律合約閱讀', topic: 'Legal & Contracts', diff: 5, status: 'done', score: 745, prev: 700, date: '1 個月前',
    parts: '+45', cover: ['#E0F2FE', '#0369A1'] },
  { n: 17, title: '人資招募面試', topic: 'HR & Recruiting', diff: 3, status: 'done', score: 720, prev: 700, date: '6 週前',
    parts: '+20', cover: ['#FCE7F3', '#BE185D'] },
  { n: 16, title: '客服與顧客互動', topic: 'Customer Service', diff: 3, status: 'done', score: 715, prev: 680, date: '2 個月前',
    parts: '+35', cover: ['#CCFBF1', '#0F766E'] },
  { n: 15, title: '銀行與投資', topic: 'Banking & Investment', diff: 5, status: 'done', score: 740, prev: 705, date: '2 個月前',
    parts: '+35', cover: ['#FDF4FF', '#86198F'] },
  { n: 14, title: '房地產與建築', topic: 'Real Estate', diff: 4, status: 'done', score: 695, prev: 670, date: '3 個月前',
    parts: '+25', cover: ['#FFEDD5', '#9A3412'] },
  { n: 13, title: '出版與媒體', topic: 'Publishing & Media', diff: 4, status: 'done', score: 680, prev: 650, date: '3 個月前',
    parts: '+30', cover: ['#ECFCCB', '#4D7C0F'] },
  { n: 25, title: '跨國併購與談判', topic: 'M&A · NEW', diff: 5, status: 'new', score: null, date: '本週上架',
    parts: 'AI 預測你會得 845', cover: ['#FFE4E6', '#9F1239'], premium: true },
  { n: 26, title: '矽谷科技公司', topic: 'Tech Industry · NEW', diff: 4, status: 'new', score: null, date: '本週上架',
    parts: '熱門題目 · 124 人挑戰', cover: ['#E0F2FE', '#075985'], premium: true },
  { n: 27, title: 'ESG 與永續經營', topic: 'Sustainability · NEW', diff: 5, status: 'new', score: null, date: '上週上架',
    parts: '時事主題', cover: ['#D1FAE5', '#047857'], premium: true },
  { n: 28, title: '電商與零售', topic: 'E-commerce · NEW', diff: 4, status: 'new', score: null, date: '上週上架',
    parts: '商業熱門', cover: ['#FAE8FF', '#A21CAF'], premium: true },
  { n: 29, title: '醫療保健英文', topic: 'Healthcare', diff: 4, status: 'locked', date: '下週開放',
    cover: ['#F1F5F9', '#475569'] },
  { n: 30, title: '創業募資路演', topic: 'Startup & VC', diff: 5, status: 'locked', date: '下週開放',
    cover: ['#FEF2F2', '#991B1B'] },
  { n: 31, title: '物流運輸與報關', topic: 'Logistics', diff: 4, status: 'locked', date: '下個月',
    cover: ['#F0FDFA', '#0E7490'] },
  { n: 32, title: '教育訓練與線上課程', topic: 'EdTech', diff: 3, status: 'locked', date: '下個月',
    cover: ['#FFF7ED', '#C2410C'] },
  { n: 33, title: '環保與政府公文', topic: 'Government', diff: 5, status: 'locked', date: '下個月',
    cover: ['#F5F3FF', '#5B21B6'] },
  { n: 34, title: '餐飲與食品業', topic: 'F&B', diff: 3, status: 'locked', date: '兩個月內',
    cover: ['#FFFBEB', '#A16207'] },
  { n: 35, title: '時尚與精品', topic: 'Luxury & Fashion', diff: 4, status: 'locked', date: '兩個月內',
    cover: ['#FDF2F8', '#9D174D'] },
  { n: 36, title: '醫藥研發 (BioTech)', topic: 'Pharmaceuticals', diff: 5, status: 'locked', date: '兩個月內',
    cover: ['#EFF6FF', '#1E40AF'] },
  // Additional rounds — completed history
  { n: 12, title: 'NGO 與非營利', topic: 'Non-Profit', diff: 3, status: 'done', score: 668, prev: 640, date: '4 個月前',
    parts: '+28', cover: ['#F0FDF4', '#166534'] },
  { n: 11, title: '出口貿易與報關', topic: 'Export Trade', diff: 4, status: 'done', score: 655, prev: 620, date: '4 個月前',
    parts: '+35', cover: ['#FEF9C3', '#854D0E'] },
  { n: 10, title: '科技新創早期', topic: 'Early-stage Startups', diff: 4, status: 'done', score: 632, prev: 605, date: '5 個月前',
    parts: '+27', cover: ['#EEF2FF', '#3730A3'] },
  { n: 9, title: '製藥與臨床試驗', topic: 'Clinical Trials', diff: 5, status: 'done', score: 620, prev: 580, date: '5 個月前',
    parts: '+40', cover: ['#FDF4FF', '#86198F'] },
  { n: 8, title: '律師事務所', topic: 'Law Firms', diff: 5, status: 'done', score: 610, prev: 580, date: '5 個月前',
    parts: '+30', cover: ['#F5F3FF', '#5B21B6'] },
  { n: 7, title: '工程顧問業', topic: 'Engineering Consulting', diff: 4, status: 'done', score: 595, prev: 560, date: '6 個月前',
    parts: '+35', cover: ['#ECFEFF', '#155E75'] },
  { n: 6, title: '出版社與作家', topic: 'Publishing', diff: 4, status: 'done', score: 580, prev: 545, date: '6 個月前',
    parts: '+35', cover: ['#FFF1F2', '#9F1239'] },
  { n: 5, title: '飯店與服務業', topic: 'Hospitality', diff: 3, status: 'done', score: 565, prev: 530, date: '7 個月前',
    parts: '+35', cover: ['#FDF2F8', '#831843'] },
  { n: 4, title: '航空運輸', topic: 'Aviation', diff: 4, status: 'done', score: 545, prev: 510, date: '7 個月前',
    parts: '+35', cover: ['#E0E7FF', '#312E81'] },
  { n: 3, title: '基礎商業情境', topic: 'Basic Business', diff: 2, status: 'done', score: 520, prev: 490, date: '8 個月前',
    parts: '+30', cover: ['#F0FDFA', '#0F766E'] },
  { n: 2, title: '日常職場英文', topic: 'Workplace Basics', diff: 2, status: 'done', score: 490, prev: 450, date: '9 個月前',
    parts: '+40', cover: ['#FEF3C7', '#A16207'] },
  { n: 1, title: '入門體驗測驗', topic: 'Diagnostic Test', diff: 1, status: 'done', score: 450, prev: null, date: '10 個月前',
    parts: '初次測驗', cover: ['#E0F2FE', '#0E7490'] },
];

const stars = (n, c = PL.gold) => '★'.repeat(n) + '☆'.repeat(5 - n);

function StatusBadge({ status, pct, score, prev }) {
  if (status === 'progress') return (
    <div style={{ padding: '4px 10px', borderRadius: 999, background: PL.brandSoft,
      color: PL.brandDeep, fontSize: 11, fontWeight: 800 }}>進行中 {Math.round(pct*100)}%</div>
  );
  if (status === 'done') return (
    <div style={{ padding: '4px 10px', borderRadius: 999, background: '#E6F5EA',
      color: '#1F7A3A', fontSize: 11, fontWeight: 800, display: 'flex', alignItems: 'center', gap: 4 }}>
      ✓ {score}
    </div>
  );
  if (status === 'new') return (
    <div style={{ padding: '4px 10px', borderRadius: 999, background: '#FFE3D6',
      color: '#C4441C', fontSize: 11, fontWeight: 800 }}>NEW</div>
  );
  if (status === 'locked') return (
    <div style={{ padding: '4px 10px', borderRadius: 999, background: 'rgba(60,30,10,0.08)',
      color: PL.ink3, fontSize: 11, fontWeight: 800, display: 'flex', alignItems: 'center', gap: 4 }}>
      🔒 鎖定
    </div>
  );
  return null;
}

// ─────────────────────────────────────────────────────────────
// 1. Exam Library
// ─────────────────────────────────────────────────────────────
function AExamLibrary() {
  return (
    <div style={libStyles.page}>
      <IOSStatusBar/>

      {/* Header */}
      <div style={{ padding: '60px 22px 14px', display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
        <div>
          <div style={{ fontSize: 13, color: PL.ink2, fontWeight: 600, letterSpacing: 1, textTransform: 'uppercase' }}>EXAM LIBRARY</div>
          <div style={{ fontSize: 28, fontWeight: 800, fontFamily: PL.display, color: PL.ink, letterSpacing: -0.5 }}>模擬考題庫</div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 4, padding: '6px 10px', borderRadius: 999,
          background: PL.surface, border: `1px solid ${PL.line}`, fontSize: 11, color: PL.ink, fontWeight: 800 }}>
          📅 23 完成 · 1 進行中
        </div>
      </div>

      {/* Quick stats card */}
      <div style={{ margin: '0 18px 14px', padding: '14px 16px', borderRadius: 18,
        background: `linear-gradient(135deg, #2A1F0F, #4A3520)`, color: '#FFF8E7',
        display: 'flex', alignItems: 'center', gap: 14 }}>
        <Ring size={56} stroke={6} value={0.69} color={PL.brand} track="rgba(255,255,255,0.15)">
          <div style={{ fontSize: 13, fontWeight: 800, fontFamily: PL.display }}>69%</div>
        </Ring>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 13, fontWeight: 800 }}>平均正確率</div>
          <div style={{ fontSize: 11, color: 'rgba(255,248,231,0.7)', marginTop: 2 }}>近 23 回考試 · 平均 678 分</div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: 11, color: PL.brand, fontWeight: 800, letterSpacing: 1 }}>BEST</div>
          <div style={{ fontSize: 22, fontWeight: 800, fontFamily: PL.display, color: '#FFF8E7' }}>875</div>
        </div>
      </div>

      {/* Quick practice modes */}
      <div style={{ padding: '0 22px 8px', fontSize: 13, fontWeight: 800, color: PL.ink, display: 'flex', justifyContent: 'space-between' }}>
        <span>⚡ 快速練習</span><span style={{ fontSize: 11, color: PL.brandDeep, fontWeight: 700 }}>看全部 →</span>
      </div>
      <div style={{ padding: '0 18px 16px', display: 'flex', gap: 8, overflowX: 'auto' }}>
        {[
          { ic: '⏱', t: '迷你考', s: '30 min · 50 題', c: '#FCE4B6', cd: '#92400E' },
          { ic: '🎯', t: '弱項加強', s: 'AI 推薦', c: '#FBE8D6', cd: '#C4441C' },
          { ic: '🎧', t: '純聽力', s: 'Part 1-4', c: '#E0F2FE', cd: '#075985' },
          { ic: '📖', t: '純閱讀', s: 'Part 5-7', c: '#F3E8FF', cd: '#7C3AED' },
        ].map((q, i) => (
          <div key={i} style={{ minWidth: 110, padding: '12px 12px', borderRadius: 16,
            background: q.c, color: q.cd }}>
            <div style={{ fontSize: 22, marginBottom: 4 }}>{q.ic}</div>
            <div style={{ fontSize: 13, fontWeight: 800 }}>{q.t}</div>
            <div style={{ fontSize: 10, opacity: 0.8, fontWeight: 600, marginTop: 1 }}>{q.s}</div>
          </div>
        ))}
      </div>

      {/* Filter chips */}
      <div style={{ padding: '0 18px 10px', display: 'flex', gap: 6, overflowX: 'auto' }}>
        {[
          { l: '全部 36', on: true },
          { l: '未開始 12' },
          { l: '進行中 1' },
          { l: '已完成 23' },
          { l: 'NEW 4' },
          { l: '收藏' },
        ].map((f, i) => (
          <div key={i} style={{ padding: '7px 12px', borderRadius: 999, fontSize: 12, fontWeight: 700, whiteSpace: 'nowrap',
            background: f.on ? PL.ink : PL.surface, color: f.on ? '#FFF8E7' : PL.ink2,
            border: `1px solid ${f.on ? PL.ink : PL.line}` }}>{f.l}</div>
        ))}
      </div>

      {/* Section header */}
      <div style={{ padding: '6px 22px 10px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ fontSize: 13, fontWeight: 800, color: PL.ink }}>📚 完整模擬考 · 36 套</div>
        <div style={{ fontSize: 11, color: PL.ink2, fontWeight: 700 }}>排序: 最新 ↓</div>
      </div>

      {/* Test rounds */}
      <div style={{ padding: '0 18px 100px', display: 'grid', gap: 10 }}>
        {TEST_ROUNDS.map((t) => (
          <div key={t.n} style={{ background: PL.surface, borderRadius: 18, padding: '12px 14px',
            border: `1px solid ${PL.line}`, display: 'flex', alignItems: 'center', gap: 12,
            opacity: t.status === 'locked' ? 0.55 : 1, position: 'relative', overflow: 'hidden' }}>

            {/* Cover thumbnail */}
            <div style={{ width: 56, height: 56, borderRadius: 14, flexShrink: 0, position: 'relative', overflow: 'hidden',
              background: `linear-gradient(135deg, ${t.cover[0]}, ${t.cover[1]})`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: '#fff', fontWeight: 800 }}>
              <div style={{ fontSize: 10, opacity: 0.85, fontFamily: PL.display }}>TEST</div>
              <div style={{ position: 'absolute', bottom: 6, left: 0, right: 0, textAlign: 'center',
                fontSize: 22, fontWeight: 800, fontFamily: PL.display, color: '#fff', lineHeight: 1 }}>
                {String(t.n).padStart(2, '0')}
              </div>
              {t.premium && (
                <div style={{ position: 'absolute', top: -2, right: -2, padding: '2px 6px', borderRadius: 999,
                  background: PL.gold, color: '#000', fontSize: 9, fontWeight: 800, border: '2px solid #fff' }}>PRO</div>
              )}
            </div>

            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 2 }}>
                <div style={{ fontSize: 14, fontWeight: 800, color: PL.ink, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  第 {t.n} 回 · {t.title}
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4 }}>
                <span style={{ fontSize: 10, color: PL.ink3, fontWeight: 600 }}>{t.topic}</span>
                <span style={{ fontSize: 10, color: PL.gold, letterSpacing: -1 }}>{stars(t.diff)}</span>
              </div>
              <div style={{ fontSize: 11, color: t.status === 'progress' ? PL.brandDeep : PL.ink2,
                fontWeight: t.status === 'progress' ? 700 : 600 }}>
                {t.status === 'progress' && '⏵ '}
                {t.status === 'done' && '✓ '}
                {t.parts || (t.status === 'locked' ? `🔒 ${t.date}` : t.date)}
                {t.status === 'done' && t.prev && <span style={{ color: PL.success, marginLeft: 6, fontWeight: 800 }}>↗</span>}
              </div>

              {/* Progress bar for in-progress */}
              {t.status === 'progress' && (
                <div style={{ marginTop: 6, height: 4, borderRadius: 2, background: PL.brandSoft, overflow: 'hidden' }}>
                  <div style={{ width: `${t.pct*100}%`, height: '100%', background: PL.brand }}/>
                </div>
              )}
            </div>

            {/* Action */}
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 4, flexShrink: 0 }}>
              <StatusBadge {...t}/>
              {t.status !== 'locked' && (
                <div style={{ fontSize: 11, color: PL.brandDeep, fontWeight: 800, display: 'flex', alignItems: 'center', gap: 2 }}>
                  {t.status === 'done' ? '檢視' : t.status === 'progress' ? '繼續' : '開始'} →
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// 2. Exam History — score progression chart
// ─────────────────────────────────────────────────────────────
function AExamHistory() {
  const completed = TEST_ROUNDS.filter((t) => t.status === 'done').sort((a, b) => a.n - b.n);
  const scores = completed.map((t) => t.score);
  const minS = Math.min(...scores) - 30;
  const maxS = Math.max(...scores) + 30;
  const W = 320, H = 130;
  const pts = scores.map((s, i) => ({
    x: (i / (scores.length - 1)) * W,
    y: H - ((s - minS) / (maxS - minS)) * H,
    s,
  }));
  const path = pts.map((p, i) => (i === 0 ? `M${p.x} ${p.y}` : `L${p.x} ${p.y}`)).join(' ');
  const fillPath = path + ` L${W} ${H} L0 ${H} Z`;

  return (
    <div style={libStyles.page}>
      <IOSStatusBar/>
      <div style={{ padding: '60px 22px 14px', display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
        <div>
          <div style={{ fontSize: 13, color: PL.ink2, fontWeight: 600, letterSpacing: 1, textTransform: 'uppercase' }}>EXAM HISTORY</div>
          <div style={{ fontSize: 28, fontWeight: 800, fontFamily: PL.display, color: PL.ink, letterSpacing: -0.5 }}>考試紀錄</div>
        </div>
        <div style={{ width: 38, height: 38, borderRadius: 12, background: PL.surface, border: `1px solid ${PL.line}`,
          display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{Ic.filter(PL.ink2, 18)}</div>
      </div>

      {/* Summary stats */}
      <div style={{ margin: '0 18px 14px', padding: '16px 18px', borderRadius: 22,
        background: PL.surface, border: `1px solid ${PL.line}`,
        display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 4 }}>
        {[
          { l: '考試次數', v: '23 回', c: PL.ink },
          { l: '最高分', v: '875', c: PL.success },
          { l: '進步幅度', v: '+425', c: PL.brand },
        ].map((s, i) => (
          <div key={i} style={{ textAlign: 'center', borderLeft: i > 0 ? `1px solid ${PL.line}` : 'none' }}>
            <div style={{ fontSize: 22, fontWeight: 800, fontFamily: PL.display, color: s.c }}>{s.v}</div>
            <div style={{ fontSize: 11, color: PL.ink2, fontWeight: 600 }}>{s.l}</div>
          </div>
        ))}
      </div>

      {/* Progression chart */}
      <div style={{ margin: '0 18px 14px', padding: '16px 18px', borderRadius: 22, background: PL.surface, border: `1px solid ${PL.line}` }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
          <div style={{ fontSize: 14, fontWeight: 800, color: PL.ink }}>📈 總分趨勢</div>
          <div style={{ display: 'flex', gap: 6 }}>
            {['週', '月', '全部'].map((p, i) => (
              <div key={i} style={{ padding: '4px 10px', borderRadius: 8, fontSize: 11, fontWeight: 700,
                background: i === 2 ? PL.brandSoft : 'transparent', color: i === 2 ? PL.brandDeep : PL.ink3 }}>{p}</div>
            ))}
          </div>
        </div>
        <svg width="100%" height={H + 30} viewBox={`-10 -10 ${W + 30} ${H + 40}`} preserveAspectRatio="none">
          <defs>
            <linearGradient id="exhGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={PL.brand} stopOpacity="0.32"/>
              <stop offset="100%" stopColor={PL.brand} stopOpacity="0"/>
            </linearGradient>
          </defs>
          {/* y grid */}
          {[700, 800, 850, 900].map((y) => {
            const py = H - ((y - minS) / (maxS - minS)) * H;
            return (
              <g key={y}>
                <line x1="0" y1={py} x2={W} y2={py} stroke={PL.line} strokeWidth="0.5"/>
                <text x="-5" y={py + 3} fontSize="9" fill={PL.ink3} textAnchor="end">{y}</text>
              </g>
            );
          })}
          {/* goal line at 850 */}
          {(() => {
            const gy = H - ((850 - minS) / (maxS - minS)) * H;
            return <>
              <line x1="0" y1={gy} x2={W} y2={gy} stroke={PL.success} strokeWidth="1" strokeDasharray="4 3"/>
              <text x={W} y={gy - 4} fontSize="9" fill={PL.success} textAnchor="end" fontWeight="700">🎯 目標 850</text>
            </>;
          })()}
          <path d={fillPath} fill="url(#exhGrad)"/>
          <path d={path} stroke={PL.brand} strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
          {pts.map((p, i) => (
            <g key={i}>
              <circle cx={p.x} cy={p.y} r="4" fill="#fff" stroke={PL.brand} strokeWidth="2.5"/>
              <text x={p.x} y={p.y - 10} fontSize="9" fill={PL.ink} fontWeight="800" textAnchor="middle">{p.s}</text>
            </g>
          ))}
          {/* x labels — test #s */}
          {completed.map((t, i) => (
            <text key={i} x={pts[i].x} y={H + 18} fontSize="9" fill={PL.ink3} textAnchor="middle">#{t.n}</text>
          ))}
        </svg>
      </div>

      {/* List */}
      <div style={{ padding: '0 22px 8px', display: 'flex', justifyContent: 'space-between' }}>
        <div style={{ fontSize: 13, fontWeight: 800, color: PL.ink }}>歷次成績</div>
        <div style={{ fontSize: 11, color: PL.ink2, fontWeight: 700 }}>最新 ↓</div>
      </div>
      <div style={{ padding: '0 18px 100px', display: 'grid', gap: 8 }}>
        {completed.slice().reverse().map((t, i) => (
          <div key={t.n} style={{ background: PL.surface, borderRadius: 14, padding: '10px 14px',
            border: `1px solid ${PL.line}`, display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ width: 36, height: 36, borderRadius: 10,
              background: `linear-gradient(135deg, ${t.cover[0]}, ${t.cover[1]})`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: '#fff', fontSize: 13, fontWeight: 800, fontFamily: PL.display }}>{t.n}</div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: PL.ink,
                overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>第 {t.n} 回 · {t.title}</div>
              <div style={{ fontSize: 11, color: PL.ink2 }}>{t.date}</div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: 18, fontWeight: 800, fontFamily: PL.display, color: PL.ink }}>{t.score}</div>
              {t.prev && (
                <div style={{ fontSize: 10, color: PL.success, fontWeight: 800 }}>
                  ↗ +{t.score - t.prev}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

Object.assign(window, { AExamLibrary, AExamHistory, TEST_ROUNDS });
