import type { ChapterStepProps } from "../../registry/types";
import "./ThreePhases.css";

type Phase = "preop" | "intraop" | "postop";
const PHASES: { key: Phase; label: string; mono: string; tick: string }[] = [
  { key: "preop", label: "術前", mono: "PREOP", tick: "T-1" },
  { key: "intraop", label: "術中", mono: "INTRAOP", tick: "T0" },
  { key: "postop", label: "術後", mono: "POSTOP", tick: "T+N" },
];

function activeForStep(step: number): Phase | null {
  if (step === 0) return null;
  if (step === 1) return "preop";
  if (step === 2) return "intraop";
  return "postop";
}

export default function ThreePhases({ step }: ChapterStepProps) {
  const active = activeForStep(step);
  return (
    <div className="tp-scene">
      <div className="tp-corner tp-corner--tl">+</div>
      <div className="tp-corner tp-corner--tr">+</div>
      <div className="tp-corner tp-corner--bl">+</div>
      <div className="tp-corner tp-corner--br">+</div>

      <div className="tp-tag tp-mono">CHAPTER · 02 / AI ACROSS THE TIMELINE</div>

      <Timeline active={active} />

      <div className="tp-panel">
        {step === 0 && <PanelIntro />}
        {step === 1 && <PanelPreop />}
        {step === 2 && <PanelIntraop />}
        {step === 3 && <PanelPostop />}
      </div>
    </div>
  );
}

function Timeline({ active }: { active: Phase | null }) {
  return (
    <div className="tp-timeline" aria-hidden="true">
      <div className="tp-timeline__rail" />
      {PHASES.map((p, i) => (
        <div
          key={p.key}
          className={[
            "tp-node",
            active === p.key && "tp-node--active",
            active && PHASES.findIndex((x) => x.key === active) > i && "tp-node--past",
          ]
            .filter(Boolean)
            .join(" ")}
          style={{ left: `${15 + i * 35}%` }}
        >
          <span className="tp-node__tick tp-mono">{p.tick}</span>
          <span className="tp-node__dot" />
          <span className="tp-node__mono tp-mono">{p.mono}</span>
          <span className="tp-node__cn">{p.label}</span>
        </div>
      ))}
    </div>
  );
}

/* ── Step 1 (idx 0) ── */
function PanelIntro() {
  return (
    <div className="tp-intro">
      <div className="tp-intro__lead tp-mono">AI · ROLE</div>
      <div className="tp-intro__line">
        從你進<span className="tp-accent">刀房前</span>就已經開始
      </div>
      <div className="tp-intro__line">
        到病人<span className="tp-accent">出院</span>都還沒結束
      </div>
      <div className="tp-intro__sub tp-mono">
        pre-op · intra-op · post-op — one continuum
      </div>
    </div>
  );
}

/* ── Step 2 (idx 1) — Preop ── */
function PanelPreop() {
  return (
    <div className="tp-phase tp-phase--preop">
      <PhaseHeader cn="術前" en="PRE-OP" desc="影像 → 3D 模型 → 手術路徑" />
      <div className="tp-flow">
        <FlowItem mono="CT · MRI">
          <svg viewBox="0 0 80 80" width="80" height="80">
            <rect x="6" y="6" width="68" height="68" fill="none" stroke="var(--accent)" strokeWidth="2" />
            <line x1="40" y1="6" x2="40" y2="74" stroke="var(--accent-soft)" />
            <line x1="6" y1="40" x2="74" y2="40" stroke="var(--accent-soft)" />
            <circle cx="50" cy="46" r="6" fill="var(--accent)" />
            <circle cx="32" cy="34" r="3" fill="var(--text-mute)" />
          </svg>
        </FlowItem>
        <FlowArrow />
        <FlowItem mono="3D MODEL">
          <svg viewBox="0 0 110 80" width="110" height="80">
            <ellipse cx="55" cy="40" rx="42" ry="28" fill="none" stroke="var(--text-2)" strokeWidth="2" strokeDasharray="4 3" />
            <ellipse cx="55" cy="40" rx="42" ry="14" fill="none" stroke="var(--text-mute)" strokeWidth="1.5" strokeDasharray="2 3" />
            <ellipse cx="55" cy="40" rx="14" ry="28" fill="none" stroke="var(--text-mute)" strokeWidth="1.5" strokeDasharray="2 3" />
            <circle cx="68" cy="44" r="4" fill="var(--accent)" />
          </svg>
        </FlowItem>
        <FlowArrow />
        <FlowItem mono="TRAJECTORY">
          <svg viewBox="0 0 110 80" width="110" height="80">
            <rect x="6" y="6" width="98" height="68" fill="none" stroke="var(--accent)" strokeWidth="2" />
            <ellipse cx="55" cy="44" rx="32" ry="16" fill="none" stroke="var(--text-mute)" strokeWidth="1" strokeDasharray="2 3" />
            <line x1="14" y1="18" x2="68" y2="50" stroke="var(--accent)" strokeWidth="2.5" />
            <circle cx="14" cy="18" r="3" fill="var(--accent)" />
            <circle cx="68" cy="50" r="4" fill="var(--accent)" />
          </svg>
        </FlowItem>
      </div>
      <div className="tp-foot tp-mono">
        例：神經外科深部腫瘤 entry point · TKA 植入物尺寸
      </div>
    </div>
  );
}

/* ── Step 3 (idx 2) — Intraop ── */
function PanelIntraop() {
  return (
    <div className="tp-phase tp-phase--intraop">
      <PhaseHeader cn="術中" en="INTRA-OP" desc="即時影像辨識 · semantic segmentation" />
      <div className="tp-or">
        <div className="tp-or__view">
          <svg viewBox="0 0 480 280" width="480" height="280">
            {/* surgical field placeholder — abstract anatomy */}
            <defs>
              <pattern id="tp-or-tex" width="4" height="4" patternUnits="userSpaceOnUse">
                <circle cx="2" cy="2" r="0.5" fill="var(--text-faint)" />
              </pattern>
            </defs>
            <rect x="0" y="0" width="480" height="280" fill="url(#tp-or-tex)" stroke="var(--rule)" strokeWidth="2" strokeDasharray="6 5" />
            {/* danger zone — vessel cluster */}
            <path
              d="M 60 50 Q 140 30, 220 80 Q 280 110, 340 90"
              stroke="#e85a5a"
              strokeWidth="14"
              fill="none"
              opacity="0.3"
            />
            <path
              d="M 60 50 Q 140 30, 220 80 Q 280 110, 340 90"
              stroke="#e85a5a"
              strokeWidth="2"
              fill="none"
              strokeDasharray="6 4"
            />
            {/* safe zone */}
            <ellipse cx="160" cy="200" rx="100" ry="48" fill="#4dd2ff" opacity="0.12" />
            <ellipse cx="160" cy="200" rx="100" ry="48" fill="none" stroke="var(--accent)" strokeWidth="2" strokeDasharray="6 4" />
            {/* tumor target */}
            <g transform="translate(360 200)">
              <circle r="22" fill="none" stroke="var(--text-2)" strokeWidth="2" strokeDasharray="3 3" />
              <circle r="6" fill="var(--text-2)" />
            </g>
            {/* tool position */}
            <line x1="430" y1="20" x2="370" y2="180" stroke="var(--accent)" strokeWidth="3" />
            <circle cx="370" cy="180" r="4" fill="var(--accent)" />
          </svg>
          <div className="tp-or__legend">
            <LegendDot color="vessel">血管 vessel</LegendDot>
            <LegendDot color="tumor">腫瘤 tumor</LegendDot>
            <LegendDot color="safe">能切 safe</LegendDot>
            <LegendDot color="danger">碰不得 danger</LegendDot>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Step 4 (idx 3) — Postop + supervisor punch ── */
function PanelPostop() {
  return (
    <div className="tp-phase tp-phase--postop">
      <PhaseHeader cn="術後" en="POST-OP" desc="自動報告 · 風險預測 · 語音追蹤" />
      <div className="tp-postop">
        <div className="tp-postop__tasks">
          <PostopTask
            mono="REPORT"
            label="自動寫報告"
            svg={
              <svg viewBox="0 0 80 80" width="56" height="56">
                <rect x="14" y="8" width="52" height="64" fill="none" stroke="var(--accent)" strokeWidth="2" />
                <line x1="22" y1="22" x2="58" y2="22" stroke="var(--text-mute)" strokeWidth="2" />
                <line x1="22" y1="32" x2="58" y2="32" stroke="var(--text-mute)" strokeWidth="2" />
                <line x1="22" y1="42" x2="48" y2="42" stroke="var(--text-mute)" strokeWidth="2" />
                <line x1="22" y1="52" x2="58" y2="52" stroke="var(--text-mute)" strokeWidth="2" />
              </svg>
            }
          />
          <PostopTask
            mono="RISK"
            label="預測併發症"
            svg={
              <svg viewBox="0 0 80 80" width="56" height="56">
                <polyline
                  points="8,60 22,40 36,52 50,28 64,38 72,18"
                  stroke="var(--accent)"
                  strokeWidth="2.5"
                  fill="none"
                />
                <line x1="8" y1="68" x2="72" y2="68" stroke="var(--text-mute)" />
                <line x1="8" y1="8" x2="8" y2="68" stroke="var(--text-mute)" />
                <circle cx="50" cy="28" r="3" fill="var(--accent)" />
              </svg>
            }
          />
          <PostopTask
            mono="FOLLOW-UP"
            label="語音追蹤"
            svg={
              <svg viewBox="0 0 80 80" width="56" height="56">
                <g stroke="var(--accent)" strokeWidth="2" fill="none">
                  <line x1="14" y1="40" x2="14" y2="40" />
                  <line x1="22" y1="32" x2="22" y2="48" />
                  <line x1="30" y1="24" x2="30" y2="56" />
                  <line x1="38" y1="14" x2="38" y2="66" />
                  <line x1="46" y1="22" x2="46" y2="58" />
                  <line x1="54" y1="30" x2="54" y2="50" />
                  <line x1="62" y1="36" x2="62" y2="44" />
                  <line x1="70" y1="40" x2="70" y2="40" />
                </g>
              </svg>
            }
          />
        </div>

        <div className="tp-supervisor">
          <div className="tp-supervisor__lead tp-mono">YOUR ROLE</div>
          <div className="tp-supervisor__hero">
            <span className="tp-supervisor__from">主治</span>
            <span className="tp-supervisor__arrow tp-mono">→</span>
            <span className="tp-supervisor__to hero-num">監督者</span>
          </div>
          <div className="tp-supervisor__sub tp-mono">supervisor of an AI workflow</div>
        </div>
      </div>
    </div>
  );
}

/* ── small helpers ── */

function PhaseHeader({ cn, en, desc }: { cn: string; en: string; desc: string }) {
  return (
    <div className="tp-phead">
      <div className="tp-phead__cn">{cn}</div>
      <div className="tp-phead__en tp-mono">{en}</div>
      <div className="tp-phead__desc">{desc}</div>
    </div>
  );
}

function FlowItem({ mono, children }: { mono: string; children: React.ReactNode }) {
  return (
    <div className="tp-flow__item">
      <div className="tp-flow__svg">{children}</div>
      <div className="tp-flow__label tp-mono">{mono}</div>
    </div>
  );
}

function FlowArrow() {
  return (
    <svg className="tp-flow__arrow" viewBox="0 0 60 24" width="60" height="24" aria-hidden="true">
      <line x1="2" y1="12" x2="48" y2="12" stroke="var(--accent)" strokeWidth="2" strokeDasharray="4 4" />
      <polyline points="42,4 54,12 42,20" fill="none" stroke="var(--accent)" strokeWidth="2" />
    </svg>
  );
}

function LegendDot({
  color,
  children,
}: {
  color: "vessel" | "tumor" | "safe" | "danger";
  children: React.ReactNode;
}) {
  return (
    <div className={`tp-legend tp-legend--${color}`}>
      <span className="tp-legend__swatch" />
      <span className="tp-legend__label">{children}</span>
    </div>
  );
}

function PostopTask({
  mono,
  label,
  svg,
}: {
  mono: string;
  label: string;
  svg: React.ReactNode;
}) {
  return (
    <div className="tp-task card">
      <div className="tp-task__svg">{svg}</div>
      <div className="tp-task__mono tp-mono">{mono}</div>
      <div className="tp-task__label">{label}</div>
    </div>
  );
}
