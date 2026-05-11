import type { ChapterStepProps } from "../../registry/types";
import "./Takeaway.css";

type CardId = 1 | 2 | 3;

const CARDS: { id: CardId; mono: string; cn: string }[] = [
  { id: 1, mono: "INTEGRATE", cn: "技術整合" },
  { id: 2, mono: "LEARN",     cn: "持續學習" },
  { id: 3, mono: "ETHICS",    cn: "思考倫理" },
];

function isCardLit(step: number, id: CardId): boolean {
  // Lit when card has been introduced
  if (step >= 1 && id === 1) return true;
  if (step >= 2 && id === 2) return true;
  if (step >= 3 && id === 3) return true;
  // Step 4 (timeline) and step 5 (closer) — all cards remain lit
  if (step >= 4) return true;
  return false;
}

function isCardActive(step: number, id: CardId): boolean {
  return (step === 1 && id === 1) || (step === 2 && id === 2) || (step === 3 && id === 3);
}

export default function Takeaway({ step }: ChapterStepProps) {
  const showCardRow = step >= 0 && step <= 4;
  return (
    <div className="tk-scene">
      <div className="tk-corner tk-corner--tl">+</div>
      <div className="tk-corner tk-corner--tr">+</div>
      <div className="tk-corner tk-corner--bl">+</div>
      <div className="tk-corner tk-corner--br">+</div>

      {showCardRow && (
        <div className="tk-tag tk-mono">
          CHAPTER · 09 / TAKEAWAY · YOUR PLAYBOOK
        </div>
      )}

      {step === 0 && <Step1Intro />}
      {(step === 1 || step === 2 || step === 3) && <CardsRow step={step} highlightOnly />}
      {step === 4 && <Step5Timeline />}
      {step === 5 && <Step6Closer />}
    </div>
  );
}

/* ── Step 1 intro: 3 placeholder cards + title ── */
function Step1Intro() {
  return (
    <div className="tk-intro">
      <div className="tk-intro__hook">
        所以對你 — 一個<span className="tk-accent">訓練中的住院醫師</span>
      </div>
      <div className="tk-intro__hero">
        <span className="tk-intro__num hero-num">3</span>
        <span className="tk-mono tk-intro__unit">ASSIGNMENTS</span>
        <span className="tk-intro__cn">件功課</span>
      </div>
      <hr className="rule tk-intro__rule" />
      <div className="tk-intro__cards">
        {CARDS.map((c, i) => (
          <div key={c.id} className="tk-slot" style={{ animationDelay: `${600 + i * 150}ms` }}>
            <span className="tk-mono tk-slot__num">0{c.id}</span>
            <span className="tk-mono tk-slot__placeholder">— · — · —</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── Steps 2/3/4: cards lit progressively, current one detailed ── */
function CardsRow({ step }: { step: number; highlightOnly: boolean }) {
  return (
    <div className="tk-cards-scene">
      <div className="tk-cards">
        {CARDS.map((c) => {
          const lit = isCardLit(step, c.id);
          const active = isCardActive(step, c.id);
          return (
            <div
              key={c.id}
              className={[
                "tk-card card",
                lit ? "tk-card--lit" : "tk-card--dim",
                active && "tk-card--active",
              ]
                .filter(Boolean)
                .join(" ")}
            >
              <div className="tk-card__head">
                <span className="tk-mono tk-card__num">0{c.id}</span>
                <span className="tk-mono tk-card__mono">{c.mono}</span>
              </div>
              <div className="tk-card__svg">
                {c.id === 1 && <IntegrateIcon dim={!lit} />}
                {c.id === 2 && <LearnIcon dim={!lit} />}
                {c.id === 3 && <EthicsIcon dim={!lit} />}
              </div>
              <div className="tk-card__cn">{c.cn}</div>
            </div>
          );
        })}
      </div>

      <div className="tk-detail">
        {step === 1 && <CardDetail1 />}
        {step === 2 && <CardDetail2 />}
        {step === 3 && <CardDetail3 />}
      </div>
    </div>
  );
}

function CardDetail1() {
  return (
    <div className="tk-detail__body" key="d1">
      <div className="tk-detail__lead tk-mono">CARD · 01 · INTEGRATE</div>
      <div className="tk-detail__line">把 AI 工具接進臨床流程</div>
      <div className="tk-detail__sub">不要只當旁觀者</div>
    </div>
  );
}

function CardDetail2() {
  return (
    <div className="tk-detail__body" key="d2">
      <div className="tk-detail__lead tk-mono">CARD · 02 · LEARN</div>
      <div className="tk-detail__line">每年新的 model 出來</div>
      <div className="tk-detail__sub">paper 自己讀 · 培訓自己上</div>
    </div>
  );
}

function CardDetail3() {
  return (
    <div className="tk-detail__body" key="d3">
      <div className="tk-detail__lead tk-mono">CARD · 03 · ETHICS</div>
      <div className="tk-detail__line">資料隱私 · 決策透明 · 責任歸屬</div>
      <div className="tk-detail__sub">
        <span className="tk-accent">你</span>會是第一個被問的人
      </div>
    </div>
  );
}

/* ── Step 5 timeline + bridge ── */
function Step5Timeline() {
  return (
    <div className="tk-tl-scene">
      <div className="tk-cards tk-cards--summary">
        {CARDS.map((c) => (
          <div key={c.id} className="tk-card tk-card--summary card">
            <span className="tk-mono tk-card__num">0{c.id}</span>
            <span className="tk-card__cn-small">{c.cn}</span>
          </div>
        ))}
      </div>

      <div className="tk-tl">
        <div className="tk-tl__head tk-mono">EDU · ROADMAP</div>
        <div className="tk-tl__rail">
          <div className="tk-tl__rail-line" />
          <TLPoint year="2026" label="現在 · today" muted />
          <TLPoint year="2030" label="AI 課程內建 · curriculum" />
          <TLPoint year="2036" label="跨學科 fellowship · bridges" featured />
        </div>
      </div>

      <div className="tk-bridge">
        <span className="tk-mono tk-bridge__mono">YOU · WHO MOVES EARLY</span>
        <span className="tk-bridge__cn">
          = 跨學科的<span className="tk-accent">橋樑</span>
        </span>
      </div>
    </div>
  );
}

function TLPoint({
  year,
  label,
  muted = false,
  featured = false,
}: {
  year: string;
  label: string;
  muted?: boolean;
  featured?: boolean;
}) {
  const cls = [
    "tk-tl__pt",
    muted && "tk-tl__pt--muted",
    featured && "tk-tl__pt--featured",
  ]
    .filter(Boolean)
    .join(" ");
  return (
    <div className={cls}>
      <span className="tk-tl__dot" />
      <span className="tk-mono tk-tl__year">{year}</span>
      <span className="tk-tl__label">{label}</span>
    </div>
  );
}

/* ── Step 6 closer ── */
function Step6Closer() {
  return (
    <div className="tk-closer">
      <div className="tk-closer__chart">
        <ChartSticker />
      </div>

      <div className="tk-closer__body">
        <div className="tk-mono tk-closer__rule-mono">RULE OF THE DESK</div>
        <div className="tk-closer__line tk-closer__line--1">
          下次值班碰到 AI 出來的報告
        </div>
        <div className="tk-closer__line tk-closer__line--2">
          不要直接<span className="tk-closer__strike">copy paste</span> 進病歷
        </div>
        <hr className="rule tk-closer__rule" />
        <div className="tk-closer__hero">
          <span className="tk-closer__hero-cn">它是助手</span>
          <span className="tk-mono tk-closer__hero-sep">·</span>
          <span className="tk-closer__hero-cn tk-closer__hero-cn--accent">不是主治</span>
        </div>
        <div className="tk-mono tk-closer__hero-en">an assistant — not the attending</div>
      </div>
    </div>
  );
}

/* ── icons ── */

function IntegrateIcon({ dim }: { dim: boolean }) {
  const stroke = dim ? "var(--text-faint)" : "var(--accent)";
  return (
    <svg viewBox="0 0 160 140" width="160" height="140" aria-hidden="true">
      {/* AI hub */}
      <circle cx="80" cy="70" r="22" fill="none" stroke={stroke} strokeWidth="2.5" />
      <text x="80" y="76" textAnchor="middle" fill={stroke} fontFamily="var(--font-mono)" fontSize="16" letterSpacing="0.1em">AI</text>
      {/* clinical nodes */}
      {[
        [20, 30],
        [140, 30],
        [20, 110],
        [140, 110],
      ].map(([x, y], i) => (
        <g key={i}>
          <rect x={x - 14} y={y - 8} width="28" height="16" fill="var(--surface-2)" stroke={stroke} strokeWidth="1.5" />
          <line x1={x} y1={y} x2="80" y2="70" stroke={stroke} strokeWidth="1.5" strokeDasharray="3 3" />
        </g>
      ))}
      <text x="20" y="22" textAnchor="middle" fill={stroke} fontFamily="var(--font-mono)" fontSize="9" letterSpacing="0.12em">CT</text>
      <text x="140" y="22" textAnchor="middle" fill={stroke} fontFamily="var(--font-mono)" fontSize="9" letterSpacing="0.12em">CHART</text>
      <text x="20" y="128" textAnchor="middle" fill={stroke} fontFamily="var(--font-mono)" fontSize="9" letterSpacing="0.12em">OR</text>
      <text x="140" y="128" textAnchor="middle" fill={stroke} fontFamily="var(--font-mono)" fontSize="9" letterSpacing="0.12em">PACS</text>
    </svg>
  );
}

function LearnIcon({ dim }: { dim: boolean }) {
  const stroke = dim ? "var(--text-faint)" : "var(--accent)";
  return (
    <svg viewBox="0 0 160 140" width="160" height="140" aria-hidden="true">
      {/* paper */}
      <rect x="30" y="20" width="50" height="60" fill="var(--surface-2)" stroke={stroke} strokeWidth="2" />
      <line x1="36" y1="32" x2="74" y2="32" stroke={stroke} strokeWidth="1.5" />
      <line x1="36" y1="42" x2="74" y2="42" stroke={stroke} strokeWidth="1.5" />
      <line x1="36" y1="52" x2="68" y2="52" stroke={stroke} strokeWidth="1.5" />
      <line x1="36" y1="62" x2="74" y2="62" stroke={stroke} strokeWidth="1.5" />
      {/* arrow loop */}
      <path
        d="M 80 50 C 120 50, 130 100, 100 110"
        fill="none"
        stroke={stroke}
        strokeWidth="2"
        strokeDasharray="4 3"
      />
      <polyline points="106,104 100,112 96,104" fill="none" stroke={stroke} strokeWidth="2" />
      {/* new model badge */}
      <rect x="92" y="40" width="48" height="24" fill={dim ? "transparent" : "var(--accent-soft)"} stroke={stroke} strokeWidth="2" />
      <text x="116" y="56" textAnchor="middle" fill={stroke} fontFamily="var(--font-mono)" fontSize="9" letterSpacing="0.18em">NEW · M</text>
    </svg>
  );
}

function EthicsIcon({ dim }: { dim: boolean }) {
  const stroke = dim ? "var(--text-faint)" : "var(--accent)";
  return (
    <svg viewBox="0 0 160 140" width="160" height="140" aria-hidden="true">
      {/* triangle warning */}
      <polygon points="80,18 140,118 20,118" fill={dim ? "transparent" : "var(--accent-soft)"} stroke={stroke} strokeWidth="2.5" />
      <line x1="80" y1="50" x2="80" y2="88" stroke={stroke} strokeWidth="3" />
      <circle cx="80" cy="100" r="3.5" fill={stroke} />
      {/* 3 small markers around triangle */}
      <text x="28" y="132" fill={stroke} fontFamily="var(--font-mono)" fontSize="9" letterSpacing="0.12em">PRIV</text>
      <text x="80" y="132" textAnchor="middle" fill={stroke} fontFamily="var(--font-mono)" fontSize="9" letterSpacing="0.12em">XAI</text>
      <text x="132" y="132" textAnchor="end" fill={stroke} fontFamily="var(--font-mono)" fontSize="9" letterSpacing="0.12em">ACCT</text>
    </svg>
  );
}

function ChartSticker() {
  return (
    <svg viewBox="0 0 240 320" width="240" height="320" aria-hidden="true">
      <rect x="14" y="20" width="212" height="284" fill="var(--surface-2)" stroke="var(--accent)" strokeWidth="2" />
      <rect x="78" y="8" width="84" height="22" fill="var(--accent)" />
      <text x="120" y="24" textAnchor="middle" fill="var(--shell)" fontFamily="var(--font-mono)" fontSize="13" letterSpacing="0.18em">CHART</text>
      <line x1="14" y1="60" x2="226" y2="60" stroke="var(--accent)" strokeWidth="2" />
      {/* lines of writing */}
      {[80, 96, 112, 128, 152, 168, 184, 200, 224, 240, 256, 272].map((y, i) => (
        <line
          key={y}
          x1="30"
          y1={y}
          x2={i % 3 === 0 ? 200 : 184}
          y2={y}
          stroke="var(--text-mute)"
          strokeWidth="1.5"
        />
      ))}
      <text x="30" y="74" fill="var(--accent)" fontFamily="var(--font-mono)" fontSize="11" letterSpacing="0.14em">POST-OP / DAY-2</text>
    </svg>
  );
}
