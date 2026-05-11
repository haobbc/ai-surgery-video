import type { ChapterStepProps } from "../../registry/types";
import "./Postop.css";

export default function Postop({ step }: ChapterStepProps) {
  if (step === 0) return <Step1Intro />;
  if (step === 1) return <Step2AUC />;
  if (step === 2) return <Step3Predictors />;
  if (step === 3) return <Step4Dialog />;
  return <Step5Paperwork />;
}

function Corners() {
  return (
    <>
      <div className="po-corner po-corner--tl">+</div>
      <div className="po-corner po-corner--tr">+</div>
      <div className="po-corner po-corner--bl">+</div>
      <div className="po-corner po-corner--br">+</div>
    </>
  );
}

/* ── Step 1 — intro ── */
function Step1Intro() {
  return (
    <div className="po-scene po-scene--intro">
      <Corners />
      <div className="po-intro">
        <div className="po-intro__tick po-mono">CHAPTER · 05 / AFTER THE CUT</div>
        <div className="po-intro__cn">刀做完</div>
        <div className="po-intro__hint">AI 還沒下班</div>
        <div className="po-intro__en po-mono">POST-OP · PREDICTION + DOCUMENTATION</div>
      </div>
    </div>
  );
}

/* ── Step 2 — AUC 0.71 ROC curve ── */
function Step2AUC() {
  return (
    <div className="po-scene po-scene--auc">
      <Corners />

      <div className="po-auc__head">
        <span className="po-mono po-auc__topic">VENTRAL HERNIA · RECURRENCE PREDICTION</span>
        <span className="po-mono po-auc__src">Hassan et al. · Am Surg 2023</span>
      </div>

      <div className="po-auc__body">
        <div className="po-auc__roc">
          <svg viewBox="0 0 460 460" className="po-auc__svg" aria-hidden="true">
            {/* axes */}
            <line x1="60" y1="400" x2="420" y2="400" stroke="var(--text-mute)" strokeWidth="1.5" />
            <line x1="60" y1="40" x2="60" y2="400" stroke="var(--text-mute)" strokeWidth="1.5" />
            {/* grid */}
            {[0.25, 0.5, 0.75].map((t) => (
              <g key={t}>
                <line
                  x1="60"
                  y1={400 - t * 360}
                  x2="420"
                  y2={400 - t * 360}
                  stroke="var(--text-faint)"
                  strokeWidth="0.6"
                  strokeDasharray="2 4"
                />
                <line
                  x1={60 + t * 360}
                  y1="40"
                  x2={60 + t * 360}
                  y2="400"
                  stroke="var(--text-faint)"
                  strokeWidth="0.6"
                  strokeDasharray="2 4"
                />
              </g>
            ))}
            {/* axis labels */}
            <text x="240" y="438" textAnchor="middle" fill="var(--text-mute)" fontFamily="var(--font-mono)" fontSize="14">
              1 − specificity
            </text>
            <text
              x="20"
              y="220"
              fill="var(--text-mute)"
              fontFamily="var(--font-mono)"
              fontSize="14"
              transform="rotate(-90 20 220)"
            >
              sensitivity
            </text>
            <text x="60" y="416" textAnchor="middle" fill="var(--text-mute)" fontFamily="var(--font-mono)" fontSize="11">0</text>
            <text x="420" y="416" textAnchor="middle" fill="var(--text-mute)" fontFamily="var(--font-mono)" fontSize="11">1</text>
            <text x="44" y="46" textAnchor="end" fill="var(--text-mute)" fontFamily="var(--font-mono)" fontSize="11">1</text>

            {/* diagonal */}
            <line x1="60" y1="400" x2="420" y2="40" stroke="var(--text-faint)" strokeWidth="1.5" strokeDasharray="4 4" />

            {/* fill under curve */}
            <path
              d="M 60 400 C 90 380, 130 220, 200 130 C 260 80, 340 55, 420 40 L 420 400 Z"
              fill="var(--accent-soft)"
              className="po-auc__fill"
            />
            {/* curve */}
            <path
              d="M 60 400 C 90 380, 130 220, 200 130 C 260 80, 340 55, 420 40"
              fill="none"
              stroke="var(--accent)"
              strokeWidth="3"
              className="po-auc__curve"
            />
            {/* operating point */}
            <g className="po-auc__op">
              <circle cx="200" cy="130" r="6" fill="var(--accent)" />
              <circle cx="200" cy="130" r="14" fill="none" stroke="var(--accent)" strokeWidth="2" strokeDasharray="3 3" />
            </g>
          </svg>
        </div>

        <div className="po-auc__metric">
          <div className="po-mono po-auc__lead">MODEL · ENSEMBLE</div>
          <div className="po-auc__numwrap">
            <span className="po-mono po-auc__eq">AUC =</span>
            <span className="po-auc__num hero-num">0.71</span>
          </div>
          <hr className="rule po-auc__rule" />
          <div className="po-auc__caption">hernia recurrence prediction</div>
          <div className="po-mono po-auc__sub">outperforms classical risk tools</div>
        </div>
      </div>
    </div>
  );
}

/* ── Step 3 — 12 predictors + 2 questions ── */

const PREDICTORS: { mono: string; weight: number }[] = [
  { mono: "BMI",     weight: 0.92 },
  { mono: "AGE",     weight: 0.78 },
  { mono: "DM",      weight: 0.71 },
  { mono: "SMOKE",   weight: 0.66 },
  { mono: "COPD",    weight: 0.60 },
  { mono: "MESH",    weight: 0.55 },
  { mono: "HX",      weight: 0.51 },
  { mono: "CONTAM",  weight: 0.46 },
  { mono: "CLOSURE", weight: 0.40 },
  { mono: "ALB",     weight: 0.35 },
  { mono: "WOUND",   weight: 0.30 },
  { mono: "STAGE",   weight: 0.24 },
];

function Step3Predictors() {
  return (
    <div className="po-scene po-scene--pred">
      <Corners />

      <div className="po-pred__head">
        <span className="po-mono po-pred__topic">12 KEY PREDICTORS · FEATURE IMPORTANCE</span>
        <span className="po-mono po-pred__note">examples · not the exact 12 from the paper</span>
      </div>

      <div className="po-pred__body">
        <div className="po-pred__grid">
          {PREDICTORS.map((p, i) => (
            <div
              key={p.mono}
              className="po-pred__cell"
              style={{ animationDelay: `${150 + i * 80}ms` }}
            >
              <div className="po-mono po-pred__cell-mono">{p.mono}</div>
              <div className="po-pred__bar">
                <div className="po-pred__bar-fill" style={{ width: `${p.weight * 100}%` }} />
              </div>
            </div>
          ))}
        </div>

        <div className="po-pred__questions">
          <Question label="01" cn="會不會復發" en="WILL · IT · RECUR" muted />
          <div className="po-pred__plus po-mono">+</div>
          <Question label="02" cn="為什麼" en="WHY · IT · WILL" />
          <Question label="03" cn="哪些變數要追" en="WHAT · TO · MONITOR" />
        </div>
      </div>
    </div>
  );
}

function Question({
  label,
  cn,
  en,
  muted = false,
}: {
  label: string;
  cn: string;
  en: string;
  muted?: boolean;
}) {
  return (
    <div className={`po-q ${muted ? "po-q--muted" : ""}`}>
      <div className="po-mono po-q__label">{label}</div>
      <div className="po-q__cn">{cn}</div>
      <div className="po-mono po-q__en">{en}</div>
    </div>
  );
}

/* ── Step 4 — AI dialog system ── */
function Step4Dialog() {
  return (
    <div className="po-scene po-scene--dialog">
      <Corners />

      <div className="po-dlg__head">
        <span className="po-mono po-dlg__topic">AI VOICE FOLLOW-UP · CLOUD PIPELINE</span>
        <span className="po-mono po-dlg__src">Bian et al. · JMIR 2020</span>
      </div>

      <div className="po-dlg__body">
        <div className="po-dlg__phone">
          <PhoneSchematic />
          <div className="po-mono po-dlg__phone-tag">PATIENT</div>
        </div>

        <div className="po-dlg__wave">
          <Waveform />
        </div>

        <div className="po-dlg__ai">
          <div className="po-dlg__ai-bubble">
            <div className="po-mono po-dlg__ai-tag">AI · VOICE</div>
            <div className="po-dlg__ai-line">「術後第三天，傷口狀況還好嗎？」</div>
            <div className="po-dlg__ai-line po-dlg__ai-line--soft">「有沒有發燒、紅腫、滲液？」</div>
          </div>
        </div>

        <div className="po-dlg__arrow po-mono">→</div>

        <div className="po-dlg__cloud">
          <CloudSchematic />
          <div className="po-mono po-dlg__cloud-file">followup-2026-05-14.json</div>
        </div>
      </div>

      <div className="po-dlg__pipeline">
        <div className="po-mono po-dlg__pipeline-step">SPEECH RECOG</div>
        <span className="po-dlg__pipeline-sep">·</span>
        <div className="po-mono po-dlg__pipeline-step">NLU</div>
        <span className="po-dlg__pipeline-sep">·</span>
        <div className="po-mono po-dlg__pipeline-step">RECORD GEN</div>
        <span className="po-dlg__pipeline-sep">·</span>
        <div className="po-mono po-dlg__pipeline-step">CLOUD UPLOAD</div>
      </div>
    </div>
  );
}

function PhoneSchematic() {
  return (
    <svg viewBox="0 0 160 240" width="120" height="180" aria-hidden="true">
      <rect x="20" y="20" width="120" height="200" fill="var(--surface-2)" stroke="var(--accent)" strokeWidth="2" />
      <rect x="40" y="40" width="80" height="140" fill="var(--surface)" stroke="var(--text-faint)" strokeWidth="1" />
      <circle cx="80" cy="204" r="8" fill="none" stroke="var(--text-mute)" strokeWidth="1.5" />
      {/* signal arcs */}
      <g stroke="var(--accent)" fill="none" strokeWidth="2">
        <path d="M 140 60 Q 156 70, 156 90" />
        <path d="M 140 90 Q 168 100, 168 120" opacity="0.7" />
        <path d="M 140 120 Q 180 130, 180 150" opacity="0.4" />
      </g>
    </svg>
  );
}

function Waveform() {
  return (
    <svg viewBox="0 0 220 80" width="200" height="80" aria-hidden="true">
      {Array.from({ length: 22 }).map((_, i) => {
        const h = 10 + Math.abs(Math.sin(i * 0.7)) * 50;
        return (
          <line
            key={i}
            x1={10 + i * 9}
            y1={40 - h / 2}
            x2={10 + i * 9}
            y2={40 + h / 2}
            stroke="var(--accent)"
            strokeWidth="2.5"
            className={`po-dlg__bar po-dlg__bar--${i % 4}`}
          />
        );
      })}
    </svg>
  );
}

function CloudSchematic() {
  return (
    <svg viewBox="0 0 220 160" width="180" height="130" aria-hidden="true">
      <path
        d="M 50 100 Q 30 100, 30 80 Q 30 60, 55 60 Q 60 40, 85 40 Q 110 35, 120 60 Q 150 50, 160 75 Q 185 80, 185 100 Q 185 120, 165 120 L 60 120 Q 50 120, 50 100 Z"
        fill="var(--surface-2)"
        stroke="var(--accent)"
        strokeWidth="2"
      />
      {/* up arrow */}
      <line x1="107" y1="158" x2="107" y2="130" stroke="var(--accent)" strokeWidth="2.5" />
      <polyline points="100,138 107,128 114,138" fill="none" stroke="var(--accent)" strokeWidth="2.5" />
    </svg>
  );
}

/* ── Step 5 — paperwork contrast ── */
function Step5Paperwork() {
  return (
    <div className="po-scene po-scene--paper">
      <Corners />

      <div className="po-paper__head po-mono">DOCUMENTATION LOAD</div>

      <div className="po-paper__body">
        <div className="po-paper__col po-paper__col--old">
          <div className="po-mono po-paper__col-tag">BEFORE</div>
          <PaperStack />
          <div className="po-paper__caption">手寫病歷 / 追蹤紀錄</div>
          <div className="po-mono po-paper__sub">manual · evening</div>
        </div>

        <div className="po-paper__arrow po-mono">→</div>

        <div className="po-paper__col po-paper__col--new">
          <div className="po-mono po-paper__col-tag po-paper__col-tag--new">AFTER</div>
          <CleanReport />
          <div className="po-paper__caption">AI 自動生成 + 個人化建議</div>
          <div className="po-mono po-paper__sub po-paper__sub--new">structured · ready</div>
        </div>
      </div>

      <div className="po-paper__warm">
        <div className="po-mono po-paper__warm-mono">DESIGN · TARGET</div>
        <div className="po-paper__warm-hero">
          <span className="po-paper__warm-plus hero-num">+</span>
          <span className="po-paper__warm-num hero-num">2</span>
          <span className="po-mono po-paper__warm-unit">HR · SLEEP</span>
        </div>
        <div className="po-paper__warm-disclaimer po-mono">at least, that is the goal</div>
      </div>
    </div>
  );
}

function PaperStack() {
  return (
    <svg viewBox="0 0 260 200" width="260" height="200" aria-hidden="true">
      {/* messy stack */}
      <g stroke="var(--text-mute)" strokeWidth="1.5" fill="var(--surface-2)">
        <rect x="20" y="150" width="200" height="38" transform="rotate(-2 120 169)" />
        <rect x="34" y="118" width="200" height="38" transform="rotate(3 134 137)" />
        <rect x="22" y="86" width="200" height="38" transform="rotate(-3 122 105)" />
        <rect x="36" y="58" width="200" height="38" transform="rotate(2 136 77)" />
        <rect x="24" y="30" width="200" height="38" transform="rotate(-1 124 49)" />
      </g>
      {/* scribbles on top */}
      <g stroke="var(--text-faint)" strokeWidth="1" fill="none">
        <line x1="48" y1="42" x2="180" y2="42" />
        <line x1="48" y1="50" x2="160" y2="50" />
        <line x1="48" y1="58" x2="170" y2="58" />
      </g>
    </svg>
  );
}

function CleanReport() {
  return (
    <svg viewBox="0 0 220 200" width="220" height="200" aria-hidden="true">
      <rect x="20" y="20" width="180" height="160" fill="var(--surface-2)" stroke="var(--accent)" strokeWidth="2" />
      <line x1="20" y1="48" x2="200" y2="48" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="30" y="40" fill="var(--accent)" fontFamily="var(--font-mono)" fontSize="11" letterSpacing="0.12em">
        POST-OP / DAY-3
      </text>
      <line x1="32" y1="64" x2="186" y2="64" stroke="var(--text-mute)" strokeWidth="1.5" />
      <line x1="32" y1="76" x2="170" y2="76" stroke="var(--text-mute)" strokeWidth="1.5" />
      <line x1="32" y1="88" x2="186" y2="88" stroke="var(--text-mute)" strokeWidth="1.5" />
      <line x1="32" y1="100" x2="156" y2="100" stroke="var(--text-mute)" strokeWidth="1.5" />
      <line x1="32" y1="118" x2="186" y2="118" stroke="var(--accent)" strokeWidth="1.5" />
      <line x1="32" y1="130" x2="178" y2="130" stroke="var(--accent)" strokeWidth="1.5" />
      <line x1="32" y1="148" x2="186" y2="148" stroke="var(--text-mute)" strokeWidth="1.5" />
      <line x1="32" y1="160" x2="160" y2="160" stroke="var(--text-mute)" strokeWidth="1.5" />
      {/* checkmark */}
      <polyline
        points="160,170 168,178 184,162"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="2.5"
      />
    </svg>
  );
}
