import { useState, useEffect, useRef } from "react";
import { 
  Pause, 
  ChevronLeft, 
  ChevronRight, 
  Youtube, 
  Instagram, 
  Facebook, 
  Globe, 
  Plus, 
  ArrowUp,
  ExternalLink,
  Mic,
  Sparkles,
  Sun,
  Moon,
  Bell,
  Building2,
  ChevronDown,
  MapPin,
  Calendar as CalendarIcon,
  Filter,
  CheckCircle2,
  Search
} from "lucide-react";

const DARK_THEME = {
  bg: "#080810",
  bgCard: "#0e0e1a",
  bgCardHover: "#13131f",
  accent: "#00f5c4",
  accentDim: "#00f5c420",
  accentGlow: "#00f5c440",
  text: "#f0f0fa",
  textMuted: "#6b6b8a",
  textDim: "#9898b8",
  border: "#1e1e30",
  borderLight: "#2a2a40",
  purple: "#7c6fec",
  purpleDim: "#7c6fec20",
  rose: "#f06292",
  amber: "#ffb347",
  shadow: "rgba(0,0,0,0.4)"
};

const LIGHT_THEME = {
  bg: "#f8fafc",
  bgCard: "#ffffff",
  bgCardHover: "#f1f5f9",
  accent: "#0d9488",
  accentDim: "#14b8a620",
  accentGlow: "#14b8a640",
  text: "#1e293b",
  textMuted: "#64748b",
  textDim: "#475569",
  border: "#e2e8f0",
  borderLight: "#cbd5e1",
  purple: "#6366f1",
  purpleDim: "#6366f120",
  rose: "#ec4899",
  amber: "#f59e0b",
  shadow: "rgba(0,0,0,0.08)"
};

const navItems = ["배움", "향유", "지식", "혜택", "참여", "소통", "더보기"];

const performances = [
  {
    id: 1,
    title: "믹스드 오케스트라 26",
    date: "2026-04-16",
    tags: ["음식/콘서트", "유료, 할인", "서울"],
    img: "/orchestra_poster.png",
  },
  {
    id: 2,
    title: "The Pianissimo 정기연주회: 음악의 꽃다발",
    date: "2026-04-24",
    tags: ["음악/콘서트", "유료", "서울"],
    img: "/piano_recital_poster.png",
  },
  {
    id: 3,
    title: "지예송 하프 귀국 독주회",
    date: "2026-04-23",
    tags: ["음악/콘서트", "유료", "서울"],
    img: "/harp_recital_poster.png",
  },
  {
    id: 4,
    title: "최성원 첼로 독주회",
    date: "2026-04-22",
    tags: ["음악/콘서트", "유료", "서울"],
    img: "/cello_recital_poster.png",
  },
  {
    id: 5,
    title: "최성철 귀국 타악기 독주회",
    date: "2026-04-21",
    tags: ["음악/콘서트", "유료", "서울"],
    img: "/percussion_poster.png",
  },
  {
    id: 6,
    title: "오아라 피아노 독주회",
    date: "2026-04-18",
    tags: ["음악/콘서트", "유료", "서울"],
    img: "/piano_recital_poster_ohahra.png",
  },
  {
    id: 7,
    title: "다니엘 김 귀국 팬플루트 독주회",
    date: "2026-04-16",
    tags: ["음악/콘서트", "유료", "서울"],
    img: "/panflute_poster.png",
  },
  {
    id: 8,
    title: "테너 진성원 독창회",
    date: "2026-04-15",
    tags: ["음악/콘서트", "유료", "서울"],
    img: "/tenor_recital_poster.png",
  },
];

// Benefit Data from User's Image 2
const benefitData = [
  {
    id: 1,
    org: "한국문화예술위원회",
    title: "2026년 K-Art 청년 창작자 지원사업(수도권) 재공고",
    target: "예술인",
    status: "진행중",
    deadline: "2026-04-08",
    category: "창작지원",
    img: "/creative_support_bg.png"
  },
  {
    id: 2,
    org: "과천문화재단",
    title: "2026년 갈현생활문화센터 생활문화활성화사업 4월 프로그램 참여자 모집",
    target: "일반인",
    status: "진행중",
    deadline: "2026-04-08",
    category: "교육지원",
    img: "/education_center_bg.png"
  },
  {
    id: 3,
    org: "양구문화재단",
    title: "2026 청춘양구 곰취축제 입점부스 모집 공고",
    target: "일반인",
    status: "진행중",
    deadline: "2026-04-08",
    category: "프로그램·행사",
    img: "/cultural_festival_bg.png"
  },
  {
    id: 4,
    org: "한국예술종합학교",
    title: "2026년 청춘Start 장학금 선발 공고",
    target: "일반인",
    status: "진행중",
    deadline: "2026-04-08",
    category: "복지/장학",
    img: "/welfare_campus_bg.png"
  },
  {
    id: 5,
    org: "국립아시아문화전당",
    title: "2026년 상반기 야외광장 시설 사용 신청공고",
    target: "기업·단체",
    status: "진행중",
    deadline: "2026-04-08",
    category: "공간/시설",
    img: "/modern_gallery_bg.png"
  },
  {
    id: 6,
    org: "서울문화재단",
    title: "2026년 청년 갤러리 전시 기획 및 공간 지원 사업",
    target: "청션예술인",
    status: "진행중",
    deadline: "2026-04-15",
    category: "공간/창작",
    img: "/youth_gallery_support_bg.png"
  }
];

const recentItems = [
  { title: "팀 버튼 회고전", type: "전시", time: "2시간 전", emoji: "🎨" },
  { title: "재즈 입문 강의 3강", type: "배움", time: "어제", emoji: "🎵" },
  { title: "현대건축 산책 아티클", type: "지식", time: "2일 전", emoji: "📐" },
  { title: "홍대 인디 공연 투어", type: "향유", time: "3일 전", emoji: "🎸" },
];

const tasteProfile = {
  name: "김민준",
  level: "문화 탐험가 Lv.4",
  tags: ["재즈", "현대미술", "독립영화", "건축"],
  score: { 배움: 72, 향유: 91, 지식: 65, 혜택: 55, 참여: 80, 소통: 48 },
};

// --- Culture Explorer Mock Data ---
const EXPLORER_REGIONS = [
  { id: "gangwon", name: "강원", count: 269 },
  { id: "seoul", name: "서울", count: 842 },
  { id: "gyeonggi", name: "경기", count: 531 },
  { id: "busan", name: "부산", count: 184 },
];

const EXPLORER_PROGRAMS = [
  { id: 1, title: "도시정보센터 견학 프로그램", org: "원주시청", date: "24.5.21~24.5.23", applyDate: "24.4.20~24.4.10", status: "접수중", slots: "26/24" },
  { id: 2, title: "2024년 6월 농민문화체육센터 대관 접수", org: "농민문화체육센터", date: "24.6.01~24.6.30", applyDate: "24.4.20~24.5.15", status: "예정", slots: "25/24" },
  { id: 3, title: "혁신체육공원 테니스장(실외) 일반접수", org: "원주시시설관리공단", date: "24.5.21~24.5.23", applyDate: "24.4.20~24.4.15", status: "마감", slots: "26/24" },
  { id: 4, title: "혁신 미리내광장 공연장 예약 신청", org: "원주시청", date: "24.5.21~24.5.23", applyDate: "24.4.20~24.4.15", status: "마감", slots: "28/24" },
];

const EXPLORER_CALENDAR_EVENTS = [
  { id: 1, org: "한국문화예술위원회", title: "2026년 K-Art 청년 창작자 지원사업(수도권) 재공고", target: "예술인", status: "진행중", deadline: "2026-04-08", category: "문화·예술" },
  { id: 2, org: "과천문화재단", title: "2026년 갈현생활문화센터 생활문화활성화사업 4월 프로그램 참여자 모집", target: "일반인", status: "진행중", deadline: "2026-04-08", category: "교육지원" },
  { id: 3, org: "한국예술종합학교", title: "[4.1.(수) 10시~4.8.(수) 16시] 서울미래인재재단 2026년 청춘Start 장학금 선발 공고", target: "일반인", status: "진행중", deadline: "2026-04-08", category: "복지/축제" },
  { id: 4, org: "국립아시아문화전당", title: "2026년 상반기 국립아시아문화전당 야외광장 시설 사용 신청공고", target: "기업·단체", status: "진행중", deadline: "2026-04-08", category: "공간/시설" },
  { id: 5, org: "한국공예디자인문화진흥원", title: "2026 K-브랜드 융복합 행사 한복분야 참가사 모집 공고", target: "기업·단체", status: "진행중", deadline: "2026-04-08", category: "사업지원" },
];

const EXPLORER_DATES = [
  { date: "04/5", day: "일", count: 394 },
  { date: "04/6", day: "월", count: 416 },
  { date: "04/7", day: "화", count: 418 },
  { date: "04/8", day: "수", count: 421, active: true },
  { date: "04/9", day: "목", count: 404 },
  { date: "04/10", day: "금", count: 392 },
  { date: "04/11", day: "토", count: 340 },
];

// Radar chart
function RadarChart({ scores, COLORS, highlightCategory }) {
  const keys = Object.keys(scores);
  const vals = Object.values(scores);
  const cx = 110, cy = 110, r = 80;
  const n = keys.length;

  const toXY = (i, val) => {
    const angle = (Math.PI * 2 * i) / n - Math.PI / 2;
    const rv = (val / 100) * r;
    return { x: cx + rv * Math.cos(angle), y: cy + rv * Math.sin(angle) };
  };

  const bgPoints = (level) =>
    keys.map((_, i) => {
      const angle = (Math.PI * 2 * i) / n - Math.PI / 2;
      const rv = (level / 100) * r;
      return `${cx + rv * Math.cos(angle)},${cy + rv * Math.sin(angle)}`;
    }).join(" ");

  const dataPoints = keys.map((_, i) => toXY(i, vals[i]));
  const dataPath = dataPoints.map((p, i) => `${i === 0 ? "M" : "L"}${p.x},${p.y}`).join(" ") + "Z";

  return (
    <svg width="220" height="220" style={{ overflow: "visible" }}>
      <defs>
        <filter id="glow">
          <feGaussianBlur stdDeviation="2.5" result="coloredBlur"/>
          <feMerge>
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>
      {[25, 50, 75, 100].map((l) => (
        <polygon key={l} points={bgPoints(l)} fill="none" stroke={COLORS.border} strokeWidth="1" />
      ))}
      {keys.map((_, i) => {
        const angle = (Math.PI * 2 * i) / n - Math.PI / 2;
        return (
          <line key={i} x1={cx} y1={cy}
            x2={cx + r * Math.cos(angle)} y2={cy + r * Math.sin(angle)}
            stroke={COLORS.border} strokeWidth="1" />
        );
      })}
      <path d={dataPath} fill={COLORS.accentDim} stroke={COLORS.accent} strokeWidth="2" filter="url(#glow)" />
      {dataPoints.map((p, i) => {
        const isLow = vals[i] < 60;
        const isHighlighted = highlightCategory === keys[i];
        return (
          <circle 
            key={i} cx={p.x} cy={p.y} 
            r={isHighlighted ? "8" : "4"} 
            fill={isHighlighted ? COLORS.rose : COLORS.accent} 
            className={isLow ? "animate-blinking" : ""}
            style={{ 
              transition: "all 0.3s ease",
              color: isHighlighted ? COLORS.rose : COLORS.accent 
            }}
          />
        );
      })}
      {keys.map((k, i) => {
        const angle = (Math.PI * 2 * i) / n - Math.PI / 2;
        const lx = cx + (r + 28) * Math.cos(angle);
        const ly = cy + (r + 28) * Math.sin(angle);
        const isHighlighted = highlightCategory === k;
        return (
          <text key={k} x={lx} y={ly + 4} textAnchor="middle" 
            fontSize={isHighlighted ? "14" : "11"}
            fontWeight={isHighlighted ? "800" : "500"}
            fill={isHighlighted ? COLORS.accent : COLORS.textDim} 
            style={{ transition: "all 0.3s ease", cursor: "default" }}
            fontFamily="Pretendard, sans-serif">{k}</text>
        );
      })}
    </svg>
  );
}

// Performance Card Component
function PerformanceCard({ item, isHovered, onMouseEnter, onMouseLeave, COLORS }) {
  return (
    <div
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      style={{
        background: COLORS.bgCard,
        border: `1px solid ${isHovered ? COLORS.borderLight : COLORS.border}`,
        borderRadius: "12px",
        overflow: "hidden",
        cursor: "pointer",
        transition: "all 0.4s cubic-bezier(0.23, 1, 0.32, 1)",
        transform: isHovered ? "translateY(-4px)" : "none",
        boxShadow: isHovered ? "0 15px 30px rgba(0,0,0,0.4)" : "none",
      }}
    >
      <div style={{ position: "relative", paddingTop: "130%", overflow: "hidden" }}>
        <img
          src={item.img}
          alt={item.title}
          style={{
            position: "absolute",
            top: 0, left: 0, width: "100%", height: "100%",
            objectFit: "cover",
            transition: "transform 0.6s ease",
            transform: isHovered ? "scale(1.1)" : "scale(1)",
          }}
        />
        {isHovered && (
          <div style={{
            position: "absolute", inset: 0,
            background: "linear-gradient(to top, rgba(0,0,0,0.9) 0%, transparent 70%)",
            display: "flex", alignItems: "flex-end", padding: "12px",
          }}>
            <button style={{
              background: COLORS.accent, color: "#000", border: "none",
              borderRadius: "6px", padding: "6px 12px", fontSize: "11px", fontWeight: 800, width: "100%",
            }}>상세보기</button>
          </div>
        )}
      </div>
      <div style={{ padding: "12px" }}>
        <div style={{ display: "flex", gap: "4px", marginBottom: "6px", flexWrap: "wrap" }}>
          {item.tags.slice(0, 2).map((tag, idx) => (
            <span key={idx} style={{
              fontSize: "10px", fontWeight: 600, padding: "2px 8px", borderRadius: "4px",
              background: idx === 0 ? COLORS.purple : COLORS.border,
              color: idx === 0 ? "#fff" : COLORS.textDim,
            }}>{tag}</span>
          ))}
        </div>
        <h4 style={{
          fontSize: "14px", fontWeight: 600, color: COLORS.text, marginBottom: "6px", lineHeight: 1.4,
          display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden", height: "40px",
        }}>{item.title}</h4>
        <div style={{ fontSize: "11px", color: COLORS.textMuted }}>{item.date}</div>
      </div>
    </div>
  );
}

// Benefit Card Component
function BenefitCard({ item, isHovered, onMouseEnter, onMouseLeave, COLORS }) {
  return (
    <div
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      style={{
        width: "280px", height: "380px", borderRadius: "24px", overflow: "hidden",
        position: "relative", cursor: "pointer",
        transition: "all 0.5s cubic-bezier(0.23, 1, 0.32, 1)",
        transform: isHovered ? "scale(1.05) translateY(-10px)" : "scale(1)",
        boxShadow: isHovered ? `0 30px 60px rgba(0,0,0,0.5), 0 0 20px ${COLORS.accent}40` : "0 10px 30px rgba(0,0,0,0.2)",
      }}
    >
      <div style={{ position: "absolute", inset: 0 }}>
        <img src={item.img} alt={item.title} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        <div style={{
          position: "absolute", inset: 0,
          background: "linear-gradient(to bottom, rgba(0,0,0,0.4) 0%, rgba(0,0,0,0.2) 30%, rgba(0,0,0,0.8) 80%, rgba(0,0,0,0.95) 100%)"
        }} />
      </div>
      <div style={{ position: "relative", zIndex: 1, padding: "20px", display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <span style={{ 
          fontSize: "11px", fontWeight: 700, color: "white", 
          background: "rgba(255,255,255,0.15)", backdropFilter: "blur(4px)",
          padding: "4px 10px", borderRadius: "100px", border: "1px solid rgba(255,255,255,0.2)"
        }}>
          {item.org}
        </span>
        <div style={{ background: COLORS.accent, width: "8px", height: "8px", borderRadius: "50%", boxShadow: `0 0 10px ${COLORS.accent}` }} />
      </div>
      <div style={{ position: "absolute", inset: "0 20px", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <h4 style={{ 
          fontSize: "18px", fontWeight: 800, color: "white", textAlign: "center", lineHeight: 1.4,
          textShadow: "0 2px 10px rgba(0,0,0,0.5)", display: "-webkit-box", 
          WebkitLineClamp: 3, WebkitBoxOrient: "vertical", overflow: "hidden"
        }}>{item.title}</h4>
      </div>
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "20px", display: "flex", flexDirection: "column", gap: "8px" }}>
        <div style={{ display: "flex", gap: "6px" }}>
          <span style={{ fontSize: "10px", color: "#ccc", background: "rgba(255,255,255,0.1)", padding: "2px 8px", borderRadius: "4px" }}>{item.category}</span>
          <span style={{ fontSize: "10px", color: COLORS.accent, fontWeight: 700, background: COLORS.accentDim, padding: "2px 8px", borderRadius: "4px" }}>{item.status}</span>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "4px" }}>
          <span style={{ fontSize: "11px", color: "rgba(255,255,255,0.6)" }}>대상: {item.target}</span>
          <span style={{ fontSize: "11px", color: "rgba(255,255,255,0.8)", fontWeight: 600 }}>D-Day: {item.deadline}</span>
        </div>
      </div>
    </div>
  );
}

// Animated gradient orbs background
function HeroBg({ COLORS }) {
  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", zIndex: 0 }}>
      <div style={{
        position: "absolute", width: "600px", height: "600px", borderRadius: "50%", top: "-200px", left: "20%",
        background: `radial-gradient(circle, ${COLORS.accent}15 0%, transparent 70%)`, animation: "orb1 8s ease-in-out infinite",
      }} />
      <div style={{
        position: "absolute", width: "400px", height: "400px", borderRadius: "50%", top: "50px", right: "10%",
        background: `radial-gradient(circle, ${COLORS.purple}12 0%, transparent 70%)`, animation: "orb2 10s ease-in-out infinite",
      }} />
      <div style={{
        position: "absolute", inset: 0,
        backgroundImage: `radial-gradient(ellipse 1px 1px at 20% 30%, ${COLORS.text}08 0%, transparent 100%),
          radial-gradient(ellipse 1px 1px at 80% 60%, ${COLORS.text}06 0%, transparent 100%)`,
        backgroundSize: "80px 80px",
      }} />
    </div>
  );
}

/* --- Helper Footer & Banner Components --- */
const BannerSection = ({ COLORS, isDarkMode }) => (
  <div style={{ maxWidth: "100%", margin: "0 auto", padding: "32px 40px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "24px" }}>
    <div style={{ position: "relative", overflow: "hidden", borderRadius: "16px", background: COLORS.accentDim, border: `1px solid ${COLORS.accent}30`, height: "120px", display: "flex", alignItems: "center" }}>
      <img src="/culture_relay_banner.png" alt="Culture Relay" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", opacity: isDarkMode ? 0.4 : 0.6 }} />
      <div style={{ position: "relative", zIndex: 1, paddingLeft: "32px" }}>
        <div style={{ fontSize: "10px", color: isDarkMode ? COLORS.accent : COLORS.accent, fontWeight: 800, marginBottom: "4px", letterSpacing: "1px" }}>CULTURE RELAY TICKET</div>
        <div style={{ fontSize: "18px", fontWeight: 800, color: COLORS.text }}>내 손안의 티켓할인! 문화포털 모바일!</div>
      </div>
    </div>
    <div style={{ position: "relative", overflow: "hidden", borderRadius: "16px", background: COLORS.purpleDim, border: `1px solid ${COLORS.purple}30`, height: "120px", display: "flex", alignItems: "center" }}>
      <img src="/fairy_tale_banner.png" alt="Fairy Tale" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", opacity: isDarkMode ? 0.4 : 0.6 }} />
      <div style={{ position: "relative", zIndex: 1, paddingLeft: "32px" }}>
        <div style={{ fontSize: "10px", color: COLORS.purple, fontWeight: 800, marginBottom: "4px", letterSpacing: "1px" }}>어른들을 위한 동화</div>
        <div style={{ fontSize: "18px", fontWeight: 800, color: COLORS.text }}>지금은 비록 작은 물줄기라도...</div>
      </div>
    </div>
  </div>
);

const PartnerLogoSection = ({ COLORS }) => {
  const partners = ["공공누리", "문화공공데이터광장", "문화비 소득공제", "문화빅데이터플랫폼", "모바일큐아이", "디지털문화자원"];
  return (
    <div style={{ borderTop: `1px solid ${COLORS.border}`, background: `${COLORS.text}04`, padding: "40px 0" }}>
      <div style={{ maxWidth: "100%", margin: "0 auto", padding: "0 40px", display: "flex", justifyContent: "space-between", alignItems: "center", opacity: 0.6 }}>
        {partners.map((p, idx) => <span key={idx} style={{ fontSize: "11px", color: COLORS.textMuted }}>{p}</span>)}
      </div>
    </div>
  );
};

const ComprehensiveFooter = ({ COLORS }) => (
  <footer style={{ background: COLORS.bgCard, borderTop: `1px solid ${COLORS.border}`, padding: "60px 40px" }}>
    <div style={{ maxWidth: "100%", margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
      <div>
        <div style={{ color: COLORS.text, fontWeight: 800, fontSize: "18px", marginBottom: "16px" }}>KCISA 한국문화정보원</div>
        <div style={{ fontSize: "13px", color: COLORS.textMuted, lineHeight: 1.8 }}>COPYRIGHT© 한국문화정보원. ALL RIGHTS RESERVED.</div>
      </div>
      <div style={{ display: "flex", gap: "20px" }}>
        <Youtube size={22} color={COLORS.textDim} style={{ cursor: "pointer" }} /> 
        <Instagram size={22} color={COLORS.textDim} style={{ cursor: "pointer" }} /> 
        <Facebook size={22} color={COLORS.textDim} style={{ cursor: "pointer" }} />
      </div>
    </div>
  </footer>
);

// Animated Number Component
function AnimatedNumber({ value, duration = 2500 }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    let startTime;
    const animate = (currentTime) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);
      const easeOutExpo = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      setCount(Math.floor(easeOutExpo * value));
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [value, duration]);
  return <span>{count.toLocaleString()}</span>;
}

// Provider Section Component
const ProviderSection = ({ COLORS }) => {
  const providerStats = [
    { label: "문체부 소속기관", count: 19 },
    { label: "문체부 소속 산하기관", count: 56 },
    { label: "국립도서관\n(문체부 소속 외)", count: 2 },
    { label: "국립박물관\n(문체부 소속 외)", count: 27 },
    { label: "광역문화재단", count: 17 },
    { label: "광역체육단체", count: 16 },
    { label: "기초문화재단", count: 117 },
    { label: "기타", count: 15 },
  ];

  return (
    <section style={{ padding: "80px 40px", background: COLORS.bg }}>
      <div style={{ maxWidth: "100%", margin: "0 auto" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "24px", opacity: 0.8 }}>
          <Building2 size={18} color={COLORS.accent} />
          <span style={{ fontSize: "14px", fontWeight: 700, letterSpacing: "1px", color: COLORS.textMuted }}>정보제공기관</span>
        </div>
        
        <h2 style={{ fontSize: "32px", fontWeight: 800, textAlign: "center", marginBottom: "60px", color: COLORS.text }}>
          총 <span style={{ color: COLORS.rose }}><AnimatedNumber value={269} /></span>개의 기관이 정보를 제공하고 있습니다.
        </h2>

        <div style={{ 
          display: "grid", 
          gridTemplateColumns: "repeat(auto-fit, minmax(130px, 1fr))", 
          gap: "16px" 
        }}>
          {providerStats.map((stat, idx) => (
            <div key={idx} style={{
              background: COLORS.bgCard,
              border: `1px solid ${COLORS.border}`,
              borderRadius: "20px",
              padding: "32px 16px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              transition: "all 0.3s ease",
              cursor: "default",
              boxShadow: `0 4px 20px ${COLORS.shadow}`
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-8px)";
              e.currentTarget.style.borderColor = COLORS.accent;
              e.currentTarget.style.boxShadow = `0 20px 40px ${COLORS.accent}15`;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.borderColor = COLORS.border;
              e.currentTarget.style.boxShadow = `0 4px 20px ${COLORS.shadow}`;
            }}
            >
              <div style={{ fontSize: "36px", fontWeight: 800, color: COLORS.text, marginBottom: "8px", position: "relative" }}>
                <AnimatedNumber value={stat.count} />
                <span style={{ fontSize: "14px", fontWeight: 600, color: COLORS.textDim, marginLeft: "2px" }}>개</span>
                <div style={{ position: "absolute", bottom: "-2px", left: 0, right: 0, height: "3px", background: COLORS.accent, borderRadius: "2px", opacity: 0.6 }} />
              </div>
              <div style={{ 
                fontSize: "12px", 
                fontWeight: 600, 
                color: COLORS.textMuted, 
                textAlign: "center", 
                lineHeight: 1.5,
                whiteSpace: "pre-line",
                marginTop: "12px"
              }}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const FloatingActions = ({ COLORS }) => (
  <div style={{ position: "fixed", right: "24px", bottom: "40px", display: "flex", flexDirection: "column", gap: "12px", zIndex: 100 }}>
    <button style={{ width: "56px", height: "56px", borderRadius: "16px", background: "#3b82f6", color: "white", border: "none", cursor: "pointer", boxShadow: "0 8px 16px rgba(59, 130, 246, 0.3)" }}><Plus size={28} /></button>
    <button 
      onClick={() => document.querySelector('.nova-container')?.scrollTo({ top: 0, behavior: 'smooth' })}
      style={{ width: "56px", height: "56px", borderRadius: "16px", background: COLORS.bgCard, border: `1px solid ${COLORS.border}`, color: COLORS.text, cursor: "pointer", boxShadow: `0 8px 24px ${COLORS.shadow}` }}
    ><ArrowUp size={24} /></button>
  </div>
);

// --- Culture Explorer Components ---
const RegionView = ({ COLORS, isDarkMode }) => {
  const [activeCat, setActiveCat] = useState("교육·강좌");
  const categories = ["교육·강좌", "체육시설", "체험·견학", "일반시설", "온라인신청", "공연"];
  
  return (
    <div style={{ display: "flex", gap: "24px", minHeight: "500px" }}>
      {/* Left: Category Filters */}
      <div style={{ width: "240px", flexShrink: 0, background: COLORS.bgCard, borderRadius: "24px", border: `1px solid ${COLORS.border}`, padding: "20px", display: "flex", flexDirection: "column", gap: "10px" }}>
        <div style={{ fontSize: "14px", fontWeight: 700, marginBottom: "10px", color: COLORS.text }}>분류/지역 선택</div>
        {categories.map(cat => (
          <button 
            key={cat}
            onClick={() => setActiveCat(cat)}
            style={{ 
              width: "100%", padding: "14px 18px", borderRadius: "14px", textAlign: "left", fontSize: "14px", fontWeight: 600,
              background: activeCat === cat ? `linear-gradient(135deg, ${COLORS.purple}, ${COLORS.rose})` : "transparent",
              color: activeCat === cat ? "white" : COLORS.textDim,
              border: `1px solid ${activeCat === cat ? "transparent" : COLORS.border}`,
              display: "flex", justifyContent: "space-between", alignItems: "center", transition: "all 0.3s ease"
            }}
          >
            {cat}
            <ChevronRight size={14} style={{ opacity: activeCat === cat ? 1 : 0.4 }} />
          </button>
        ))}
      </div>

      {/* Middle: Map Visualization */}
      <div style={{ flex: 1, background: COLORS.bgCard, borderRadius: "24px", border: `1px solid ${COLORS.border}`, position: "relative", overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center" }}>
        {/* Stylized Map Placeholder */}
        <div style={{ position: "absolute", inset: 0, opacity: 0.1, backgroundImage: "radial-gradient(#ffffff 1px, transparent 1px)", backgroundSize: "20px 20px" }} />
        <div style={{ position: "relative", width: "400px", height: "400px" }}>
          {[
            { top: "20%", left: "40%", name: "태장2동", count: 82 },
            { top: "35%", left: "20%", name: "단계동", count: 82 },
            { top: "45%", left: "45%", name: "학성동", count: 52 },
            { top: "60%", left: "30%", name: "무실동", count: 82 },
            { top: "70%", left: "60%", name: "반곡관설동", count: 82 },
            { top: "40%", left: "75%", name: "평구동", count: 82 },
          ].map((loc, i) => (
            <div key={i} style={{ 
              position: "absolute", top: loc.top, left: loc.left, 
              padding: "8px 14px", borderRadius: "100px", background: COLORS.bgCard, border: `1px solid ${COLORS.accent}40`,
              boxShadow: `0 4px 12px ${COLORS.shadow}`, display: "flex", alignItems: "center", gap: "6px", cursor: "pointer",
              transition: "all 0.3s ease", zIndex: 2
            }}
            onMouseEnter={(e) => { e.currentTarget.style.transform = "scale(1.1)"; e.currentTarget.style.borderColor = COLORS.accent; }}
            onMouseLeave={(e) => { e.currentTarget.style.transform = "scale(1)"; e.currentTarget.style.borderColor = `${COLORS.accent}40`; }}
            >
              <div style={{ width: "24px", height: "24px", borderRadius: "50%", background: COLORS.accent, color: "white", fontSize: "11px", fontWeight: 800, display: "flex", alignItems: "center", justifyContent: "center" }}>{loc.count}</div>
              <span style={{ fontSize: "12px", fontWeight: 600, color: COLORS.text }}>{loc.name}</span>
            </div>
          ))}
          {/* Connecting lines or map shape would go here in a real SVG */}
          <div style={{ position: "absolute", inset: "40px", border: `2px dashed ${COLORS.accent}10`, borderRadius: "50%" }} />
        </div>
      </div>

      {/* Right: Program List */}
      <div style={{ width: "400px", flexShrink: 0, display: "flex", flexDirection: "column", gap: "12px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "4px" }}>
          <div style={{ fontSize: "14px", fontWeight: 700, color: COLORS.text }}>프로그램 목록 <span style={{ color: COLORS.accent, marginLeft: "4px" }}>325건</span></div>
          <button style={{ background: "transparent", border: "none", color: COLORS.textDim, fontSize: "12px", display: "flex", alignItems: "center", gap: "4px" }}>더보기 <Plus size={14} /></button>
        </div>
        {EXPLORER_PROGRAMS.map(prog => (
          <div key={prog.id} style={{ 
            background: COLORS.bgCard, borderRadius: "16px", border: `1px solid ${COLORS.border}`, padding: "16px", 
            display: "flex", justifyContent: "space-between", alignItems: "center", transition: "all 0.3s ease" 
          }}
          onMouseEnter={(e) => e.currentTarget.style.borderColor = COLORS.accent}
          onMouseLeave={(e) => e.currentTarget.style.borderColor = COLORS.border}
          >
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: "14px", fontWeight: 700, color: COLORS.text, marginBottom: "4px" }}>{prog.title}</div>
              <div style={{ fontSize: "11px", color: COLORS.textMuted, display: "flex", gap: "8px" }}>
                <span>이용기간: {prog.date}</span>
                <span>신청: {prog.slots}</span>
              </div>
            </div>
            <div style={{ 
              padding: "6px 12px", borderRadius: "100px", fontSize: "11px", fontWeight: 800,
              background: prog.status === "접수중" ? COLORS.rose : prog.status === "예정" ? COLORS.accent : COLORS.textMuted,
              color: "white"
            }}>
              {prog.status}
            </div>
          </div>
        ))}
        {/* Pagination mock */}
        <div style={{ display: "flex", justifyContent: "center", gap: "16px", marginTop: "10px" }}>
          <ChevronLeft size={20} color={COLORS.textDim} style={{ cursor: "pointer" }} />
          <span style={{ fontSize: "14px", fontWeight: 600, color: COLORS.text }}>3 - 6</span>
          <ChevronRight size={20} color={COLORS.textDim} style={{ cursor: "pointer" }} />
        </div>
      </div>
    </div>
  );
};

const CalendarView = ({ COLORS }) => {
  const [selectedDate, setSelectedDate] = useState("04/8");
  const [activeTab, setActiveTab] = useState("전체");
  
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
      {/* Date Header */}
      <div style={{ background: COLORS.bgCard, borderRadius: "24px", border: `1px solid ${COLORS.border}`, padding: "24px", display: "flex", flexDirection: "column", gap: "20px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <button style={{ background: "transparent", border: "none", color: COLORS.text }}><ChevronLeft size={20} /></button>
            <span style={{ fontSize: "20px", fontWeight: 800 }}>2026.04</span>
            <button style={{ background: "transparent", border: "none", color: COLORS.text }}><ChevronRight size={20} /></button>
          </div>
          <div style={{ display: "flex", gap: "10px" }}>
            <select style={{ background: COLORS.bg, border: `1px solid ${COLORS.border}`, color: COLORS.text, padding: "8px 16px", borderRadius: "10px", outline: "none", fontSize: "14px" }}>
              <option>04월</option>
            </select>
            <div style={{ position: "relative", display: "flex", alignItems: "center" }}>
              <input placeholder="검색어를 입력하세요" style={{ background: COLORS.bg, border: `1px solid ${COLORS.border}`, color: COLORS.text, padding: "8px 40px 8px 16px", borderRadius: "10px", outline: "none", fontSize: "14px", width: "240px" }} />
              <Search size={16} color={COLORS.textDim} style={{ position: "absolute", right: "14px" }} />
            </div>
          </div>
        </div>

        {/* Horizontal Date Strip */}
        <div style={{ display: "flex", gap: "12px", overflowX: "auto", paddingBottom: "4px" }}>
          {EXPLORER_DATES.map((d, i) => (
            <button 
              key={i}
              onClick={() => setSelectedDate(d.date)}
              style={{ 
                flex: "1 0 140px", padding: "16px", borderRadius: "16px",
                background: selectedDate === d.date ? COLORS.bg : "transparent",
                border: `2px solid ${selectedDate === d.date ? COLORS.rose : COLORS.border}`,
                display: "flex", flexDirection: "column", alignItems: "center", gap: "8px", cursor: "pointer", transition: "all 0.3s ease"
              }}
            >
              <div style={{ display: "flex", width: "100%", justifyContent: "space-between", fontSize: "12px", fontWeight: 700 }}>
                <span style={{ color: d.day === "일" ? COLORS.rose : d.day === "토" ? COLORS.purple : COLORS.textDim }}>{d.date}</span>
                <span style={{ color: COLORS.textDim }}>{d.day}</span>
              </div>
              <div style={{ fontSize: "18px", fontWeight: 800, color: COLORS.text }}>{d.count}건</div>
            </button>
          ))}
        </div>
      </div>

      {/* Results Section */}
      <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", gap: "12px" }}>
            {["전체", "문화·예술", "인문·학술", "관광·여행", "체육·스포츠"].map(tab => (
              <button 
                key={tab} 
                onClick={() => setActiveTab(tab)}
                style={{ 
                  padding: "10px 24px", borderRadius: "12px", fontSize: "14px", fontWeight: 700,
                  background: activeTab === tab ? "transparent" : COLORS.bgCard,
                  color: activeTab === tab ? COLORS.accent : COLORS.textDim,
                  border: `1px solid ${activeTab === tab ? COLORS.accent : COLORS.border}`,
                  transition: "all 0.2s ease"
                }}
              >
                {tab}
              </button>
            ))}
          </div>
          <div style={{ fontSize: "14px", fontWeight: 700, color: COLORS.text }}><CalendarIcon size={16} inline style={{ marginRight: "8px" }} /> 2026-04-08</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
          <div style={{ fontSize: "15px", fontWeight: 800, color: COLORS.text, padding: "10px 0", borderBottom: `2px solid ${COLORS.text}` }}>문화·예술 <span style={{ color: COLORS.rose, marginLeft: "4px" }}>308 건</span></div>
          {EXPLORER_CALENDAR_EVENTS.map(ev => (
            <div key={ev.id} style={{ 
              background: COLORS.bgCard, borderRadius: "20px", border: `1px solid ${COLORS.border}`, padding: "24px",
              display: "flex", justifyContent: "space-between", alignItems: "center", transition: "all 0.3s ease"
            }}
            onMouseEnter={(e) => e.currentTarget.style.transform = "translateX(10px)"}
            onMouseLeave={(e) => e.currentTarget.style.transform = "translateX(0)"}
            >
              <div style={{ display: "flex", gap: "24px", alignItems: "center" }}>
                <div style={{ width: "140px", fontSize: "13px", fontWeight: 700, color: COLORS.purple }}>{ev.org}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: "16px", fontWeight: 700, color: COLORS.text, marginBottom: "6px" }}>{ev.title}</div>
                  <div style={{ fontSize: "12px", color: COLORS.textMuted }}>지원대상 : {ev.target}</div>
                </div>
              </div>
              <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
                <span style={{ padding: "4px 10px", borderRadius: "4px", background: COLORS.border, fontSize: "11px", color: COLORS.textMuted }}>{ev.category}</span>
                <div style={{ display: "flex", alignItems: "center", gap: "4px", color: COLORS.purple, fontSize: "12px", fontWeight: 700 }}><CheckCircle2 size={14} /> 진행중</div>
                <span style={{ fontSize: "12px", color: COLORS.textDim }}>마감일: {ev.deadline}</span>
                <button style={{ background: "transparent", border: `1px solid ${COLORS.border}`, padding: "8px", borderRadius: "8px", color: COLORS.textDim }}><Plus size={18} /></button>
              </div>
            </div>
          ))}
        </div>
        <button style={{ alignSelf: "center", marginTop: "20px", padding: "12px 40px", borderRadius: "100px", border: `1px solid ${COLORS.border}`, background: COLORS.bgCard, color: COLORS.text, fontSize: "14px", fontWeight: 600 }}>더보기 <ChevronDown size={16} inline /></button>
      </div>
    </div>
  );
};

const CultureExplorer = ({ COLORS, isDarkMode }) => {
  const [explorerMode, setExplorerMode] = useState("region"); // 'region' | 'calendar'

  return (
    <section style={{ padding: "60px 40px", maxWidth: "100%", margin: "0 auto" }}>
      <div style={{ display: "flex", justifyContent: "center", marginBottom: "40px" }}>
        <div style={{ background: COLORS.bgCard, borderRadius: "12px", padding: "4px", display: "flex", border: `1px solid ${COLORS.border}`, boxShadow: `0 8px 32px ${COLORS.shadow}` }}>
          <button 
            onClick={() => setExplorerMode("region")}
            style={{ 
              padding: "12px 32px", borderRadius: "10px", fontSize: "15px", fontWeight: 700, transition: "all 0.3s ease",
              background: explorerMode === "region" ? "linear-gradient(135deg, #0f4c75 0%, #1b262c 100%)" : "transparent",
              color: explorerMode === "region" ? "white" : COLORS.textDim,
              border: "none", cursor: "pointer"
            }}
          >
            지역으로 찾기
          </button>
          <button 
            onClick={() => setExplorerMode("calendar")}
            style={{ 
              padding: "12px 32px", borderRadius: "10px", fontSize: "15px", fontWeight: 700, transition: "all 0.3s ease",
              background: explorerMode === "calendar" ? "linear-gradient(135deg, #0f4c75 0%, #1b262c 100%)" : "transparent",
              color: explorerMode === "calendar" ? "white" : COLORS.textDim,
              border: "none", cursor: "pointer"
            }}
          >
            캘린더로 찾기
          </button>
        </div>
      </div>

      {explorerMode === "region" ? (
        <RegionView COLORS={COLORS} isDarkMode={isDarkMode} />
      ) : (
        <CalendarView COLORS={COLORS} />
      )}
    </section>
  );
};

export default function Nova() {
  const [isDarkMode, setIsDarkMode] = useState(true);
  const COLORS = isDarkMode ? DARK_THEME : LIGHT_THEME;
  const [activeNav, setActiveNav] = useState("향유");
  const [searchVal, setSearchVal] = useState("");
  const [searchFocused, setSearchFocused] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hoveredCard, setHoveredCard] = useState(null);
  const [activeCategory, setActiveCategory] = useState("공연");
  const [isMoreOpen, setIsMoreOpen] = useState(false);
  const categories = ["공연", "미술", "연극", "영화", "강의", "혜택"];
  const containerRef = useRef(null);
  const performanceScrollRef = useRef(null);
  const benefitScrollRef = useRef(null);

  const handleScroll = (ref, direction) => {
    const el = ref.current;
    if (!el) return;
    const scrollAmount = el.clientWidth * 0.8;
    el.scrollBy({ left: direction === "left" ? -scrollAmount : scrollAmount, behavior: "smooth" });
  };

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const onScroll = () => setScrolled(el.scrollTop > 40);
    el.addEventListener("scroll", onScroll);
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  const [hoveredCategory, setHoveredCategory] = useState(null);

  const getConciergeMention = () => {
    const s = tasteProfile.score;
    const cat = Object.keys(s);
    const low = cat.filter(k => s[k] < 60).sort((a, b) => s[a] - s[b])[0];
    const high = cat.filter(k => s[k] > 80).sort((a, b) => s[b] - s[a])[0];

    if (low && high) {
      return `민준님, ${high} 지수가 폭발 직전이에요! 이제 그 감동을 [${low}] 탭에서 다른 분들과 나눠보시는 건 어떨까요?`;
    } else if (low) {
      return `민준님, 이번 주에는 [${low}] 영역을 조금 더 채워볼까요? 지식 +10% 성장이 코앞이에요!`;
    } else {
      return `민준님, 모든 문화 지수가 완벽해요! 진정한 문화 탐험가로서의 면모가 돋보이시네요.`;
    }
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: ${COLORS.bg}; }
        ::-webkit-scrollbar-thumb { background: ${COLORS.border}; border-radius: 3px; }
        @keyframes orb1 { 0%,100% { transform: translate(0,0) scale(1); } 50% { transform: translate(30px,-40px) scale(1.1); } }
        @keyframes orb2 { 0%,100% { transform: translate(0,0) scale(1); } 50% { transform: translate(-20px,30px) scale(0.9); } }
        @keyframes pulse { 0%,100% { opacity:1; } 50% { opacity:0.4; } }
        .performance-scroll-container::-webkit-scrollbar { display: none; }
        .performance-scroll-container { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>

      <div ref={containerRef} className="nova-container" style={{
        background: COLORS.bg, color: COLORS.text, minHeight: "100vh", fontFamily: "'DM Sans', sans-serif",
        overflowY: "auto", overflowX: "hidden",
      }}>

        <header style={{
          position: "sticky", top: 0, zIndex: 100, background: scrolled ? `${COLORS.bg}cc` : "transparent",
          backdropFilter: scrolled ? "blur(20px)" : "none", borderBottom: `1px solid ${scrolled ? COLORS.border : "transparent"}`,
          transition: "all 0.4s ease", padding: "0 60px", height: "120px", display: "flex", alignItems: "center", justifyContent: "space-between",
        }}>
          <div style={{ display: "flex", alignItems: "center", cursor: "pointer" }}>
            <img src={isDarkMode ? "/nova_logo_dark_v5.png" : "/nova_logo_light_v5.png"} alt="문화생활지원 통합서비스" style={{ height: "80px", width: "auto", objectFit: "contain" }} />
          </div>
          <nav style={{ display: "flex", gap: "4px" }}>
            {navItems.map((item) => (
              <div key={item} style={{ position: "relative" }}>
                <button 
                  onClick={() => {
                    if (item === "더보기") {
                      setIsMoreOpen(!isMoreOpen);
                    } else {
                      setActiveNav(item);
                      setIsMoreOpen(false);
                    }
                  }} 
                  style={{
                    background: activeNav === item ? COLORS.accentDim : "transparent", 
                    border: `1px solid ${activeNav === item ? COLORS.accent + "60" : "transparent"}`,
                    color: activeNav === item ? COLORS.accent : COLORS.textMuted, 
                    padding: "10px 24px", 
                    borderRadius: "100px", 
                    fontSize: "20px", 
                    fontWeight: 600, 
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    gap: "6px",
                    transition: "all 0.3s ease",
                  }}
                >
                  {item}
                  {item === "더보기" && <ChevronDown size={20} style={{ transform: isMoreOpen ? "rotate(180deg)" : "none", transition: "transform 0.3s ease" }} />}
                </button>
                
                {item === "더보기" && isMoreOpen && (
                  <div style={{
                    position: "absolute",
                    top: "calc(100% + 12px)",
                    right: 0,
                    minWidth: "200px",
                    background: COLORS.bgCard,
                    border: `1px solid ${COLORS.border}`,
                    borderRadius: "16px",
                    padding: "8px",
                    boxShadow: `0 10px 40px ${COLORS.shadow}`,
                    zIndex: 1000,
                  }}>
                    {["이용안내", "마이페이지", "공지사항", "서비스소개"].map((subItem) => (
                      <button
                        key={subItem}
                        onClick={() => {
                          setIsMoreOpen(false);
                          setActiveNav("더보기");
                        }}
                        style={{
                          width: "100%",
                          padding: "12px 20px",
                          textAlign: "left",
                          background: "transparent",
                          border: "none",
                          color: COLORS.text,
                          fontSize: "16px",
                          fontWeight: 500,
                          cursor: "pointer",
                          borderRadius: "10px",
                          transition: "all 0.2s ease",
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.background = COLORS.accentDim;
                          e.currentTarget.style.color = COLORS.accent;
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.background = "transparent";
                          e.currentTarget.style.color = COLORS.text;
                        }}
                      >
                        {subItem}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>
          <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <button onClick={() => {}} style={{ background: "transparent", border: "none", color: COLORS.textMuted, cursor: "pointer", position: "relative" }}>
                <Bell size={20} />
                <div style={{ position: "absolute", top: "0", right: "0", width: "8px", height: "8px", borderRadius: "50%", background: COLORS.rose, border: `2px solid ${isDarkMode ? COLORS.bg : "#fff"}` }} />
              </button>
              <button 
                onClick={() => setIsDarkMode(!isDarkMode)} 
                style={{ background: "transparent", border: "none", color: COLORS.textMuted, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", padding: "8px" }}
              >
                {isDarkMode ? <Sun size={20} /> : <Moon size={20} /> }
              </button>
            </div>
            <div style={{ width: "36px", height: "36px", borderRadius: "50%", background: `linear-gradient(135deg, ${COLORS.purple}, ${COLORS.rose})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "13px", fontWeight: 700, color: "white" }}>김</div>
          </div>
        </header>

        <section style={{ position: "relative", padding: "80px 40px 60px", minHeight: "340px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
          <HeroBg COLORS={COLORS} />
          <div style={{ position: "relative", zIndex: 1, width: "100%", maxWidth: "760px", textAlign: "center" }}>
            <h1 style={{ fontFamily: "'Syne', sans-serif", fontSize: "40px", fontWeight: 800, marginBottom: "40px" }}>민준님 안녕하세요, <span style={{ color: COLORS.textDim }}>어떤 정보를 찾으시나요?</span></h1>
            <div style={{ position: "relative", display: "flex", alignItems: "center", gap: "14px", background: "rgba(255,255,255,0.05)", border: `1.5px solid ${searchFocused ? COLORS.accent : COLORS.border}`, borderRadius: "24px", padding: "10px 24px" }}>
              <Plus size={20} color={COLORS.textMuted} />
              <input value={searchVal} onChange={(e) => setSearchVal(e.target.value)} onFocus={() => setSearchFocused(true)} onBlur={() => setSearchFocused(false)} placeholder="무엇이든 물어보세요" style={{ flex: 1, height: "48px", background: "transparent", border: "none", outline: "none", color: COLORS.text, fontSize: "16px" }} />
              <Mic size={20} color={COLORS.textMuted} />
            </div>
            
            <div style={{ marginTop: "24px", display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "12px", paddingLeft: "24px" }}>
              {[
                "퇴근 후 나의 커리어 성장에 도움이 될 수 있을만한 교육 추천해줘.",
                "이번 주말 가족들과 함께할 수 있는 1박 2일 여행지 추천해줘.",
                "내 차로 1시간 거리에 연인과 볼 수 있는 공연을 추천해줘."
              ].map((txt, i) => (
                <button key={i} style={{
                  background: "transparent", border: "none",
                  display: "flex", alignItems: "center", gap: "8px",
                  padding: "6px 0", fontSize: "14px", color: COLORS.textDim,
                  cursor: "pointer", transition: "all 0.3s ease",
                  borderBottom: "1px solid transparent",
                }}
                onMouseEnter={(e) => { e.currentTarget.style.color = COLORS.accent; e.currentTarget.style.borderBottomColor = COLORS.accentDim; }}
                onMouseLeave={(e) => { e.currentTarget.style.color = COLORS.textDim; e.currentTarget.style.borderBottomColor = "transparent"; }}
                >
                  <Sparkles size={14} color={COLORS.accent} style={{ opacity: 0.7 }} />
                  {txt}
                </button>
              ))}
            </div>
          </div>
        </section>

        <section style={{ padding: "0 40px 60px" }}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "32px", marginBottom: "32px" }}>
            <h3 style={{ fontSize: "24px", fontWeight: 800 }}>김민준님을 위한 프리미엄 큐레이션</h3>
            <div style={{ display: "flex", gap: "32px", borderBottom: `1px solid ${COLORS.border}`, paddingBottom: "1px" }}>
              {categories.map((cat) => (
                <button key={cat} onClick={() => setActiveCategory(cat)} style={{ background: "transparent", border: "none", color: activeCategory === cat ? COLORS.accent : COLORS.textDim, fontSize: "15px", fontWeight: 700, cursor: "pointer", padding: "0 4px 14px" }}>{cat} {activeCategory === cat && <div style={{ position: "absolute", bottom: "-1px", left: 0, right: 0, height: "3px", background: COLORS.accent }} />}</button>
              ))}
            </div>
          </div>
          <div style={{ position: "relative", width: "100%" }}>
            <button onClick={() => handleScroll(performanceScrollRef, "left")} style={{ position: "absolute", left: "-20px", top: "50%", transform: "translateY(-50%)", zIndex: 10, width: "48px", height: "48px", borderRadius: "50%", background: COLORS.bgCard, color: COLORS.text, border: `1px solid ${COLORS.border}`, cursor: "pointer", boxShadow: `0 4px 12px ${COLORS.shadow}` }}><ChevronLeft /></button>
            <button onClick={() => handleScroll(performanceScrollRef, "right")} style={{ position: "absolute", right: "-20px", top: "50%", transform: "translateY(-50%)", zIndex: 10, width: "48px", height: "48px", borderRadius: "50%", background: COLORS.bgCard, color: COLORS.text, border: `1px solid ${COLORS.border}`, cursor: "pointer", boxShadow: `0 4px 12px ${COLORS.shadow}` }}><ChevronRight /></button>
            <div ref={performanceScrollRef} className="performance-scroll-container" style={{ 
              display: "flex", gap: "20px", overflowX: "auto", padding: "0 40px 12px", scrollBehavior: "smooth" 
            }}>
              {performances.map((item) => (
                <div key={item.id} style={{ width: "210px", flexShrink: 0 }}>
                  <PerformanceCard item={item} isHovered={hoveredCard === `perf-${item.id}`} onMouseEnter={() => setHoveredCard(`perf-${item.id}`)} onMouseLeave={() => setHoveredCard(null)} COLORS={COLORS} />
                </div>
              ))}
            </div>
          </div>
        </section>

        <section style={{ padding: "0 40px 80px" }}>
          <div style={{ textAlign: "center", marginBottom: "48px" }}>
            <h3 style={{ fontSize: "24px", fontWeight: 800 }}>나의 취향 & 맞춤 혜택</h3>

            <p style={{ color: COLORS.textDim, marginTop: "10px" }}>관심 분야와 예술 활동 이력을 분석하여 선별한 핵심 혜택입니다.</p>
          </div>
          <div style={{ position: "relative", width: "100%" }}>
            <button onClick={() => handleScroll(benefitScrollRef, "left")} style={{ position: "absolute", left: "-20px", top: "50%", transform: "translateY(-50%)", zIndex: 10, width: "56px", height: "56px", borderRadius: "50%", background: COLORS.bgCard, border: `1px solid ${COLORS.border}`, color: COLORS.text, cursor: "pointer", boxShadow: `0 4px 12px ${COLORS.shadow}` }}><ChevronLeft /></button>
            <button onClick={() => handleScroll(benefitScrollRef, "right")} style={{ position: "absolute", right: "-20px", top: "50%", transform: "translateY(-50%)", zIndex: 10, width: "56px", height: "56px", borderRadius: "50%", background: COLORS.bgCard, border: `1px solid ${COLORS.border}`, color: COLORS.text, cursor: "pointer", boxShadow: `0 4px 12px ${COLORS.shadow}` }}><ChevronRight /></button>
            <div ref={benefitScrollRef} className="performance-scroll-container" style={{ 
              display: "flex", 
              gap: "30px", 
              overflowX: "auto", 
              padding: "0 40px 40px", 
              scrollBehavior: "smooth",
              justifyContent: benefitData.length < 5 ? "center" : "flex-start" 
            }}>
              {benefitData.map((item) => (
                <div key={item.id} style={{ flexShrink: 0 }}><BenefitCard item={item} isHovered={hoveredCard === `benefit-${item.id}`} onMouseEnter={() => setHoveredCard(`benefit-${item.id}`)} onMouseLeave={() => setHoveredCard(null)} COLORS={COLORS} /></div>
              ))}
            </div>
          </div>
        </section>

        <CultureExplorer COLORS={COLORS} isDarkMode={isDarkMode} />

        <section style={{ padding: "0 40px 60px" }}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "32px", marginBottom: "32px" }}>
            <h3 style={{ fontSize: "24px", fontWeight: 800 }}>기록 & 인사이트</h3>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px" }} className="insights-grid">
            <div style={{ background: COLORS.bgCard, border: `1px solid ${COLORS.border}`, borderRadius: "24px", padding: "32px", position: "relative", overflow: "hidden" }}>
              <div style={{ fontSize: "12px", fontWeight: 700, color: COLORS.textMuted, marginBottom: "24px", display: "flex", justifyContent: "space-between" }}>
                <span>최근 본 콘텐츠</span>
                <span style={{ color: COLORS.accent }}>Actionable</span>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                {recentItems.map((item, i) => (
                  <div key={i} 
                    onMouseEnter={() => setHoveredCategory(item.type)}
                    onMouseLeave={() => setHoveredCategory(null)}
                    style={{ 
                      display: "flex", alignItems: "center", gap: "16px", padding: "16px", 
                      background: hoveredCategory === item.type ? COLORS.bgCardHover : "#ffffff03", 
                      borderRadius: "16px", border: `1px solid ${hoveredCategory === item.type ? COLORS.accent : COLORS.border}`,
                      transition: "all 0.3s ease", position: "relative", cursor: "pointer"
                    }}>
                    <span style={{ fontSize: "24px" }}>{item.emoji}</span>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: "14px", fontWeight: 700, color: COLORS.text }}>{item.title}</div>
                      <div style={{ fontSize: "12px", color: COLORS.textMuted }}>{item.type}</div>
                    </div>
                    {i === 0 && (
                      <div className="benefit-badge-gold" style={{ 
                        position: "absolute", top: "-8px", right: "12px", padding: "4px 10px", 
                        borderRadius: "100px", fontSize: "10px", fontWeight: 800, color: "#000" 
                      }}>Benefit Match</div>
                    )}
                    {i === 1 && (
                      <div className="benefit-badge-silver" style={{ 
                        position: "absolute", top: "-8px", right: "12px", padding: "4px 10px", 
                        borderRadius: "100px", fontSize: "10px", fontWeight: 800, color: "#fff" 
                      }}>Match 82%</div>
                    )}
                    <span style={{ fontSize: "11px", color: COLORS.textMuted }}>{item.time}</span>
                  </div>
                ))}
              </div>

              {/* Next Step Section */}
              <div style={{ marginTop: "32px", paddingTop: "24px", borderTop: `1px dashed ${COLORS.border}` }}>
                <div style={{ fontSize: "12px", fontWeight: 700, color: COLORS.rose, marginBottom: "16px", display: "flex", alignItems: "center", gap: "6px" }}>
                  <Sparkles size={14} /> Next Step 추천
                </div>
                <div style={{ position: "relative", display: "flex", alignItems: "center", gap: "20px" }}>
                  <div style={{ padding: "12px 20px", background: COLORS.bg, borderRadius: "12px", border: `1px solid ${COLORS.border}`, fontSize: "13px", fontWeight: 600 }}>
                    홍개 가을 거리 축제
                  </div>
                  <svg width="40" height="20" style={{ flexShrink: 0 }}>
                    <path d="M0,10 L30,10 L25,5 M30,10 L25,15" fill="none" stroke={COLORS.rose} strokeWidth="2" className="next-step-line" />
                  </svg>
                  <div style={{ padding: "12px 20px", background: COLORS.rose, borderRadius: "12px", fontSize: "13px", fontWeight: 700, color: "white", boxShadow: `0 4px 12px ${COLORS.rose}40` }}>
                    참여 신청하기
                  </div>
                </div>
              </div>
            </div>

            {/* AI 취향 분석 Card */}
            <div style={{ background: COLORS.bgCard, border: `1px solid ${COLORS.border}`, borderRadius: "24px", padding: "32px", display: "flex", flexDirection: "column", position: "relative" }}>
              <div style={{ fontSize: "12px", fontWeight: 700, color: COLORS.textMuted, marginBottom: "8px" }}>AI 취향 분석</div>
              
              <div className="animate-glow" style={{ 
                position: "absolute", top: "32px", right: "32px", 
                padding: "8px 16px", borderRadius: "100px", 
                background: COLORS.bg, border: `1px solid ${COLORS.accent}`,
                fontSize: "12px", fontWeight: 700, color: COLORS.accent
              }}>
                이번 주 목표: 지식 +10%
              </div>

              <div style={{ flex: 1, display: "flex", justifyContent: "center", alignItems: "center", padding: "20px 0" }}>
                <RadarChart scores={tasteProfile.score} COLORS={COLORS} highlightCategory={hoveredCategory} />
              </div>

              {/* AI Concierge Mentions */}
              <div style={{ 
                marginTop: "20px", padding: "20px", background: isDarkMode ? "#ffffff05" : "#00000003", 
                borderRadius: "20px", border: `1px solid ${COLORS.borderLight}` 
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "8px" }}>
                  <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: COLORS.accent }} />
                  <span style={{ fontSize: "13px", fontWeight: 700 }}>AI 컨시어지 리포트</span>
                </div>
                <p style={{ fontSize: "14px", lineHeight: "1.6", color: COLORS.text, fontWeight: 500 }}>
                  {getConciergeMention()}
                </p>
              </div>
            </div>
          </div>
        </section>

        <BannerSection COLORS={COLORS} isDarkMode={isDarkMode} />
        <ProviderSection COLORS={COLORS} />
        <PartnerLogoSection COLORS={COLORS} />
        <ComprehensiveFooter COLORS={COLORS} />
        <FloatingActions COLORS={COLORS} />
      </div>
    </>
  );
}
