// Shared design tokens, icons, and mock data for TOEIC app

// ─────────────────────────────────────────────────────────────
// Three style palettes
// ─────────────────────────────────────────────────────────────
const PaletteA = {
  // Amber Warmth — chosen aesthetic
  name: 'Amber Warmth',
  bg: '#FAF3E0',
  surface: '#FFFFFF',
  card: '#FFF8E7',
  ink: '#2A1F0F',
  ink2: '#6B5A3E',
  ink3: '#A89677',
  line: 'rgba(120, 85, 30, 0.10)',
  brand: '#E89318',           // amber primary
  brandDeep: '#C66D0F',
  brandSoft: '#FCE4B6',
  accent: '#7C3AED',          // purple for AI accents
  success: '#16A34A',
  warn: '#F59E0B',
  danger: '#DC2626',
  gem: '#06B6D4',             // teal gem
  gold: '#F2B233',
  streak: '#F2602C',
  font: '"Noto Sans TC", "PingFang TC", "Helvetica Neue", system-ui',
  display: '"Outfit", "Noto Sans TC", system-ui',
};

const PaletteB = {
  // Premium Dark — game-style with neon accents
  name: 'Premium Dark',
  bg: '#0B0A14',
  surface: '#15131F',
  card: '#1C1A2A',
  ink: '#F4F1FF',
  ink2: '#A09CB8',
  ink3: '#5F5A78',
  line: 'rgba(255, 255, 255, 0.07)',
  brand: '#A78BFA',           // violet
  brandDeep: '#7C3AED',
  brandSoft: 'rgba(167, 139, 250, 0.18)',
  accent: '#22D3EE',
  success: '#34D399',
  warn: '#FBBF24',
  danger: '#F87171',
  gem: '#22D3EE',
  gold: '#FCD34D',
  streak: '#FB923C',
  font: '"Noto Sans TC", "PingFang TC", system-ui',
  display: '"Outfit", "Noto Sans TC", system-ui',
};

const PaletteC = {
  // Bright Pop — clean white with bold candy accents
  name: 'Candy Pop',
  bg: '#F3F0FA',
  surface: '#FFFFFF',
  card: '#FFFFFF',
  ink: '#15102A',
  ink2: '#5C5478',
  ink3: '#9690AD',
  line: 'rgba(20, 15, 50, 0.08)',
  brand: '#5B3DF5',           // royal violet
  brandDeep: '#4326D3',
  brandSoft: '#E6DEFF',
  accent: '#FF5A87',
  success: '#10B981',
  warn: '#F59E0B',
  danger: '#EF4444',
  gem: '#06B6D4',
  gold: '#F59E0B',
  streak: '#FB7185',
  font: '"Noto Sans TC", "PingFang TC", system-ui',
  display: '"Outfit", "Noto Sans TC", system-ui',
};

// ─────────────────────────────────────────────────────────────
// Reusable icons (24px stroke unless noted)
// ─────────────────────────────────────────────────────────────
const Ic = {
  flame: (c = 'currentColor') => (
    <svg width="20" height="22" viewBox="0 0 20 22" fill="none">
      <path d="M10 1.5C10 4.5 6 5.5 6 9.5C6 11.5 7 12.5 8 13C7.5 12 7.5 10.5 9 9.5C10 12 13.5 11.5 13.5 14.5C13.5 16 12.5 17 11 17.5C13 17.5 16.5 16 16.5 12C16.5 7 11.5 5.5 10 1.5Z"
        fill={c} stroke={c} strokeWidth="1.2" strokeLinejoin="round"/>
      <path d="M10 21C13.5 21 16.5 18.5 16.5 14.5C16.5 18 13 19.5 11 18C9 17 9.5 14.5 11 13C9 13.5 6 14.5 6 17.5C6 19.5 8 21 10 21Z"
        fill="white" fillOpacity="0.85"/>
    </svg>
  ),
  gem: (c = '#06B6D4') => (
    <svg width="20" height="18" viewBox="0 0 20 18" fill="none">
      <path d="M5 1H15L19 6L10 17L1 6L5 1Z" fill={c} stroke={c} strokeWidth="1" strokeLinejoin="round"/>
      <path d="M5 1L7 6L10 17M15 1L13 6L10 17M1 6H19M7 6H13" stroke="white" strokeOpacity="0.6" strokeWidth="1" strokeLinejoin="round"/>
    </svg>
  ),
  coin: (c = '#F2B233') => (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <circle cx="10" cy="10" r="9" fill={c}/>
      <circle cx="10" cy="10" r="6.5" fill="none" stroke="white" strokeOpacity="0.5" strokeWidth="1"/>
      <text x="10" y="14" textAnchor="middle" fill="white" fontWeight="800" fontSize="10" fontFamily="system-ui">$</text>
    </svg>
  ),
  headphones: (c = 'currentColor', s = 22) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none">
      <path d="M3 14V12C3 7 7 3 12 3C17 3 21 7 21 12V14M3 14V18C3 19.1 3.9 20 5 20H6V13H5C3.9 13 3 13.9 3 14ZM21 14V18C21 19.1 20.1 20 19 20H18V13H19C20.1 13 21 13.9 21 14Z"
        stroke={c} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  book: (c = 'currentColor', s = 22) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none">
      <path d="M3 5C3 4 4 3 5 3H10V20H5C4 20 3 19 3 18V5Z" stroke={c} strokeWidth="1.8" strokeLinejoin="round"/>
      <path d="M21 5C21 4 20 3 19 3H14V20H19C20 20 21 19 21 18V5Z" stroke={c} strokeWidth="1.8" strokeLinejoin="round"/>
    </svg>
  ),
  abc: (c = 'currentColor', s = 22) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none">
      <path d="M3 18L7 6L11 18M4.5 14H9.5M15 11H17.5C18.5 11 19 11.5 19 12.5C19 13.5 18.5 14 17.5 14H15M15 14H18C19 14 19.5 14.5 19.5 15.5C19.5 16.5 19 17 18 17H15V14Z M15 17V8"
        stroke={c} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  trophy: (c = 'currentColor', s = 22) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none">
      <path d="M7 4H17V11C17 13.8 15 16 12 16C9 16 7 13.8 7 11V4Z" stroke={c} strokeWidth="1.8" strokeLinejoin="round"/>
      <path d="M7 6H4V8C4 9.5 5.5 11 7 11M17 6H20V8C20 9.5 18.5 11 17 11M9 21H15M12 16V21" stroke={c} strokeWidth="1.8" strokeLinecap="round"/>
    </svg>
  ),
  chart: (c = 'currentColor', s = 22) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none">
      <path d="M4 20V12M10 20V4M16 20V14M22 20H2" stroke={c} strokeWidth="1.8" strokeLinecap="round"/>
    </svg>
  ),
  brain: (c = 'currentColor', s = 22) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none">
      <path d="M12 4C9 4 7 6 7 8.5C5 9 4 11 5 13C4 15 5.5 17 7.5 17C8 19 10 20 12 20M12 4C15 4 17 6 17 8.5C19 9 20 11 19 13C20 15 18.5 17 16.5 17C16 19 14 20 12 20M12 4V20"
        stroke={c} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  target: (c = 'currentColor', s = 22) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="9" stroke={c} strokeWidth="1.8"/>
      <circle cx="12" cy="12" r="5" stroke={c} strokeWidth="1.8"/>
      <circle cx="12" cy="12" r="1.5" fill={c}/>
    </svg>
  ),
  calendar: (c = 'currentColor', s = 22) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none">
      <rect x="3" y="5" width="18" height="16" rx="2" stroke={c} strokeWidth="1.8"/>
      <path d="M3 10H21M8 3V7M16 3V7" stroke={c} strokeWidth="1.8" strokeLinecap="round"/>
    </svg>
  ),
  play: (c = 'currentColor', s = 18) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill={c}>
      <path d="M7 5V19L19 12L7 5Z"/>
    </svg>
  ),
  pause: (c = 'currentColor', s = 18) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill={c}>
      <rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/>
    </svg>
  ),
  check: (c = 'currentColor', s = 18) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none">
      <path d="M4 12L10 18L20 6" stroke={c} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  x: (c = 'currentColor', s = 18) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none">
      <path d="M5 5L19 19M19 5L5 19" stroke={c} strokeWidth="2.5" strokeLinecap="round"/>
    </svg>
  ),
  lock: (c = 'currentColor', s = 16) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none">
      <rect x="5" y="11" width="14" height="10" rx="2" stroke={c} strokeWidth="1.8"/>
      <path d="M8 11V8C8 5.8 9.8 4 12 4C14.2 4 16 5.8 16 8V11" stroke={c} strokeWidth="1.8" strokeLinecap="round"/>
    </svg>
  ),
  spark: (c = 'currentColor', s = 16) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill={c}>
      <path d="M12 1L14 9L22 11L14 13L12 21L10 13L2 11L10 9L12 1Z"/>
    </svg>
  ),
  ai: (c = 'currentColor', s = 18) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none">
      <path d="M12 2L13.5 7L18 8L13.5 9L12 14L10.5 9L6 8L10.5 7L12 2Z" fill={c}/>
      <path d="M20 14L20.7 16L23 16.5L20.7 17L20 19L19.3 17L17 16.5L19.3 16L20 14Z" fill={c}/>
      <path d="M5 18L5.7 19.5L7 20L5.7 20.5L5 22L4.3 20.5L3 20L4.3 19.5L5 18Z" fill={c}/>
    </svg>
  ),
  mic: (c = 'currentColor', s = 22) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none">
      <rect x="9" y="3" width="6" height="12" rx="3" stroke={c} strokeWidth="1.8"/>
      <path d="M5 11C5 14.9 8.1 18 12 18C15.9 18 19 14.9 19 11M12 18V22" stroke={c} strokeWidth="1.8" strokeLinecap="round"/>
    </svg>
  ),
  arrowR: (c = 'currentColor', s = 18) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none">
      <path d="M5 12H19M19 12L13 6M19 12L13 18" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  bell: (c = 'currentColor', s = 22) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none">
      <path d="M6 9C6 5.7 8.7 3 12 3C15.3 3 18 5.7 18 9V13L20 16H4L6 13V9Z M10 19C10 20.1 10.9 21 12 21C13.1 21 14 20.1 14 19"
        stroke={c} strokeWidth="1.8" strokeLinejoin="round"/>
    </svg>
  ),
  home: (c = 'currentColor', s = 22) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none">
      <path d="M3 11L12 3L21 11V20C21 20.6 20.6 21 20 21H4C3.4 21 3 20.6 3 20V11Z" stroke={c} strokeWidth="1.8" strokeLinejoin="round"/>
    </svg>
  ),
  user: (c = 'currentColor', s = 22) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="8" r="4" stroke={c} strokeWidth="1.8"/>
      <path d="M4 21C4 16.6 7.6 13 12 13C16.4 13 20 16.6 20 21" stroke={c} strokeWidth="1.8" strokeLinecap="round"/>
    </svg>
  ),
  fire: (c = '#F2602C', s = 18) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none">
      <path d="M12 2C12 5 8 6 8 11C8 14 10 16 12 16C14 16 16 14 16 11C16 7 14 5 12 2Z" fill={c}/>
      <path d="M12 22C16.4 22 20 19 20 14C20 9 16 7 14 4C14 7 11 8 9 10C7 12 5 14 5 16C5 20 8 22 12 22Z" fill={c} fillOpacity="0.9"/>
      <path d="M12 22C9.5 22 7.5 20 7.5 17.5C7.5 15 9 14 10 12.5C10 14 11 14.5 12 15C13.5 15.5 14.5 17 14 19C13.5 20.5 13 21 12 22Z" fill="white" fillOpacity="0.7"/>
    </svg>
  ),
  filter: (c = 'currentColor', s = 18) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none">
      <path d="M3 5H21L14 13V20L10 18V13L3 5Z" stroke={c} strokeWidth="1.8" strokeLinejoin="round"/>
    </svg>
  ),
  globe: (c = 'currentColor', s = 22) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="9" stroke={c} strokeWidth="1.8"/>
      <path d="M3 12H21M12 3C14.5 6 14.5 18 12 21M12 3C9.5 6 9.5 18 12 21" stroke={c} strokeWidth="1.8"/>
    </svg>
  ),
};

// ─────────────────────────────────────────────────────────────
// Wave / waveform helper for listening UI
// ─────────────────────────────────────────────────────────────
function Waveform({ progress = 0.32, color, dim, w = 320, h = 60, bars = 56 }) {
  const heights = React.useMemo(() => Array.from({ length: bars }, (_, i) => {
    const s = Math.sin(i * 0.42) * 0.4 + Math.sin(i * 1.13) * 0.3 + Math.cos(i * 0.7) * 0.25 + 0.7;
    return Math.max(0.18, Math.min(1, s));
  }), [bars]);
  const bw = (w - (bars - 1) * 2) / bars;
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`}>
      {heights.map((hh, i) => {
        const bh = hh * h * 0.85;
        return <rect key={i} x={i * (bw + 2)} y={(h - bh) / 2} width={bw} height={bh} rx={bw / 2}
          fill={i / bars < progress ? color : dim}/>;
      })}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// Ring progress
// ─────────────────────────────────────────────────────────────
function Ring({ size = 120, stroke = 10, value = 0.68, color, track, children }) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  return (
    <div style={{ position: 'relative', width: size, height: size }}>
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
        <circle cx={size/2} cy={size/2} r={r} stroke={track} strokeWidth={stroke} fill="none"/>
        <circle cx={size/2} cy={size/2} r={r} stroke={color} strokeWidth={stroke} fill="none"
          strokeDasharray={c} strokeDashoffset={c * (1 - value)} strokeLinecap="round"/>
      </svg>
      <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column' }}>
        {children}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Mock data — TOEIC-flavoured
// ─────────────────────────────────────────────────────────────
const MOCK = {
  user: { name: 'Tina Chen', level: 24, xp: 2840, xpToNext: 3200, goal: 850, currentScore: 720,
    streak: 47, gems: 248, coins: 1820 },
  todayTasks: [
    { id: 'vocab', name: '單字 Vocabulary', target: 30, done: 18, icon: 'abc', xp: 40 },
    { id: 'listen', name: '聽力 Part 3', target: 10, done: 10, icon: 'headphones', xp: 60, complete: true },
    { id: 'read', name: '閱讀 Part 7', target: 1, done: 0, icon: 'book', xp: 80 },
    { id: 'ai', name: 'AI 口說對話', target: 15, done: 4, icon: 'ai', xp: 50 },
  ],
  weeklyProgress: [
    { d: 'Mon', xp: 320, ok: true }, { d: 'Tue', xp: 410, ok: true },
    { d: 'Wed', xp: 180, ok: true }, { d: 'Thu', xp: 540, ok: true },
    { d: 'Fri', xp: 290, ok: true }, { d: 'Sat', xp: 380, ok: true },
    { d: 'Sun', xp: 220, ok: false, today: true },
  ],
  scoreHistory: [
    { date: '08/12', listen: 380, read: 320 },
    { date: '08/26', listen: 405, read: 340 },
    { date: '09/09', listen: 415, read: 360 },
    { date: '09/23', listen: 420, read: 375 },
    { date: '10/07', listen: 435, read: 390 },
    { date: '10/21', listen: 440, read: 410 },
  ],
  vocabCard: {
    word: 'comprehensive',
    pos: 'adj.',
    phonetic: '/ˌkɑːm.prəˈhen.sɪv/',
    meaning: '全面的；綜合的；廣泛的',
    example: 'The report provides a comprehensive analysis of the market.',
    exampleTw: '這份報告對市場做了全面性的分析。',
    synonyms: ['thorough', 'extensive', 'all-inclusive'],
    freq: 'TOEIC ★★★★★',
    seen: 124,
  },
  vocabChoices: [
    { en: '全面的；綜合的', correct: true },
    { en: '競爭的；激烈的' },
    { en: '令人理解的' },
    { en: '完成的；徹底的' },
  ],
  listeningQ: {
    part: 'Part 3 · 短對話',
    q: 'What does the woman ask the man to do?',
    options: [
      { k: 'A', en: 'Reschedule a meeting' },
      { k: 'B', en: 'Forward an email to the client', correct: true },
      { k: 'C', en: 'Prepare a quarterly report' },
      { k: 'D', en: 'Call the head office' },
    ],
    transcript: '— Hi Mark, could you send the proposal to the Tokyo client before noon? She mentioned the deadline moved up.\n— Sure, I\'ll forward it right after this call.',
  },
  readingQ: {
    part: 'Part 7 · 單篇文章',
    passage: 'NOTICE TO ALL EMPLOYEES\n\nBeginning November 1, the staff cafeteria will undergo renovations to expand seating capacity by 40%. During this six-week period, complimentary lunch vouchers will be distributed for use at participating restaurants within a two-block radius. Please collect your vouchers from the reception desk.\n\nWe apologize for any inconvenience and appreciate your patience.\n\n— HR Department',
    q: 'What is implied about the cafeteria?',
    options: [
      { k: 'A', en: 'It will be permanently closed' },
      { k: 'B', en: 'It is too small for the current staff', correct: true },
      { k: 'C', en: 'It serves international cuisine' },
      { k: 'D', en: 'It has been damaged by a recent storm' },
    ],
  },
  mockResult: {
    total: 875, prev: 820, delta: 55,
    listen: 460, listenMax: 495,
    read: 415, readMax: 495,
    time: '1h 58m', accuracy: 0.82,
    breakdown: [
      { part: 'Part 1', name: 'Photographs', score: 6, max: 6, acc: 1.0 },
      { part: 'Part 2', name: 'Q-Response', score: 23, max: 25, acc: 0.92 },
      { part: 'Part 3', name: 'Conversations', score: 35, max: 39, acc: 0.90 },
      { part: 'Part 4', name: 'Short Talks', score: 26, max: 30, acc: 0.87 },
      { part: 'Part 5', name: 'Incomplete Sent.', score: 25, max: 30, acc: 0.83 },
      { part: 'Part 6', name: 'Text Completion', score: 13, max: 16, acc: 0.81 },
      { part: 'Part 7', name: 'Reading Comp.', score: 41, max: 54, acc: 0.76 },
    ],
  },
  mistakes: [
    { id: 1, q: 'The new policy will _____ effect on January 1st.', ans: 'take', user: 'make', tag: 'Part 5', topic: '搭配詞', date: '2 天前' },
    { id: 2, q: 'Despite ___ the deadline, the team finished early.', ans: 'tight', user: 'tightly', tag: 'Part 5', topic: '詞性', date: '2 天前' },
    { id: 3, q: 'Listen: What is the speaker mainly discussing?', ans: 'A merger announcement', user: 'A new product launch', tag: 'Part 4', topic: '主旨題', date: '3 天前' },
    { id: 4, q: 'comprehensive', ans: '全面的；綜合的', user: '具競爭力的', tag: '單字', topic: 'TOEIC 高頻', date: '3 天前' },
    { id: 5, q: 'According to the memo, who must attend?', ans: 'Department heads', user: 'All employees', tag: 'Part 7', topic: '推論題', date: '4 天前' },
  ],
  achievements: [
    { id: 1, name: '七日連擊', emoji: '🔥', earned: true, rare: 'common' },
    { id: 2, name: '單字王者', emoji: '📚', earned: true, rare: 'rare' },
    { id: 3, name: '聽力達人', emoji: '🎧', earned: true, rare: 'rare' },
    { id: 4, name: '滿分挑戰', emoji: '👑', earned: false, rare: 'epic' },
    { id: 5, name: '熬夜學霸', emoji: '🌙', earned: true, rare: 'common' },
    { id: 6, name: 'AI 健談', emoji: '🤖', earned: false, rare: 'epic' },
  ],
};

Object.assign(window, { PaletteA, PaletteB, PaletteC, Ic, Waveform, Ring, MOCK });
