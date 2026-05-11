import type { ChapterStepProps } from "../../registry/types";
import "./TechStack.css";

type PillarKey = "ml-dl" | "nlp";
type PillarState = "hidden" | "shown";

function getPillarState(step: number, key: PillarKey): PillarState {
  if (key === "ml-dl") return step >= 1 ? "shown" : "hidden";
  if (key === "nlp") return step >= 2 ? "shown" : "hidden";
  return "hidden";
}

export default function TechStack({ step }: ChapterStepProps) {
  return (
    <div className="ts-scene">
      <div className="ts-corner ts-corner--tl">+</div>
      <div className="ts-corner ts-corner--tr">+</div>
      <div className="ts-corner ts-corner--bl">+</div>
      <div className="ts-corner ts-corner--br">+</div>

      <div className="ts-tag ts-mono">CHAPTER · 06 / TECH PILLARS</div>

      {step === 0 ? (
        <div className="ts-question">
          <div className="ts-q__cn">這些應用底下是什麼？</div>
          <div className="ts-q__hero">
            <span className="ts-q__num hero-num">3</span>
            <span className="ts-q__unit ts-mono">TECHNICAL PILLARS</span>
          </div>
          <hr className="rule ts-q__rule" />
          <div className="ts-q__pillars-ghost">
            <PillarSlot ghost />
            <PillarSlot ghost />
            <PillarSlot ghost />
          </div>
        </div>
      ) : (
        <div className="ts-pillars">
          <Pillar
            mono="ML"
            cn="機器學習"
            desc="data-driven prediction"
            apps={["術前風險評估", "預測併發症"]}
            svg={<MLSvg />}
            state={getPillarState(step, "ml-dl")}
            delayMs={0}
          />
          <Pillar
            mono="DL"
            cn="深度學習"
            desc="image · sequence understanding"
            apps={["術前 3D 模型", "術中 segmentation"]}
            svg={<DLSvg />}
            state={getPillarState(step, "ml-dl")}
            delayMs={400}
            featured
          />
          <Pillar
            mono="NLP"
            cn="自然語言處理"
            desc="text · speech generation"
            apps={["自動報告", "語音追蹤"]}
            svg={<NLPSvg />}
            state={getPillarState(step, "nlp")}
            delayMs={0}
            featured={step === 2}
          />
        </div>
      )}

      {step === 2 && (
        <div className="ts-stack-note">
          <span className="ts-mono ts-stack-note__mono">STACKED</span>
          <span className="ts-stack-note__cn">
            三個技術疊起來 → 你剛剛看到的全套流程
          </span>
        </div>
      )}
    </div>
  );
}

function Pillar({
  mono,
  cn,
  desc,
  apps,
  svg,
  state,
  delayMs,
  featured = false,
}: {
  mono: string;
  cn: string;
  desc: string;
  apps: string[];
  svg: React.ReactNode;
  state: PillarState;
  delayMs: number;
  featured?: boolean;
}) {
  const cls = [
    "ts-pillar card",
    state === "hidden" && "ts-pillar--hidden",
    featured && "ts-pillar--featured",
  ]
    .filter(Boolean)
    .join(" ");
  const style = { animationDelay: `${delayMs}ms` };
  return (
    <div className={cls} style={style}>
      <div className="ts-pillar__head">
        <span className="ts-mono ts-pillar__mono">{mono}</span>
        <span className="ts-pillar__cn">{cn}</span>
      </div>
      <div className="ts-mono ts-pillar__desc">{desc}</div>
      <div className="ts-pillar__svg">{state === "shown" ? svg : <GhostBox />}</div>
      <ul className="ts-pillar__apps">
        {apps.map((a) => (
          <li key={a} className="ts-pillar__app">
            {state === "shown" ? a : "—"}
          </li>
        ))}
      </ul>
    </div>
  );
}

function PillarSlot({ ghost = false }: { ghost?: boolean }) {
  return (
    <div className={`ts-slot${ghost ? " ts-slot--ghost" : ""}`}>
      <span className="ts-mono ts-slot__q">?</span>
    </div>
  );
}

function GhostBox() {
  return (
    <svg viewBox="0 0 160 100" width="160" height="100" aria-hidden="true">
      <rect x="6" y="6" width="148" height="88" fill="none" stroke="var(--text-faint)" strokeWidth="2" strokeDasharray="6 5" />
    </svg>
  );
}

/* ── pillar SVGs ── */

function MLSvg() {
  return (
    <svg viewBox="0 0 200 130" width="200" height="130" aria-hidden="true">
      {/* scatter + regression line */}
      <line x1="20" y1="110" x2="180" y2="110" stroke="var(--text-mute)" strokeWidth="1.5" />
      <line x1="20" y1="20" x2="20" y2="110" stroke="var(--text-mute)" strokeWidth="1.5" />
      {[
        [40, 92],
        [55, 84],
        [70, 78],
        [88, 70],
        [105, 62],
        [125, 48],
        [142, 42],
        [158, 32],
        [55, 96],
        [88, 80],
        [125, 60],
      ].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="3.5" fill="var(--accent)" />
      ))}
      <line x1="30" y1="100" x2="170" y2="32" stroke="var(--accent)" strokeWidth="2" strokeDasharray="4 4" />
    </svg>
  );
}

function DLSvg() {
  return (
    <svg viewBox="0 0 200 130" width="200" height="130" aria-hidden="true">
      {/* 4-layer net */}
      {[0, 1, 2, 3].map((col) =>
        [0, 1, 2, 3].map((row) => (
          <circle
            key={`${col}-${row}`}
            cx={20 + col * 50}
            cy={15 + row * 30}
            r="6"
            fill={col === 1 || col === 2 ? "var(--accent-soft)" : "var(--surface-3)"}
            stroke="var(--accent)"
            strokeWidth="1.8"
          />
        )),
      )}
      {[0, 1, 2].map((col) =>
        [0, 1, 2, 3].map((from) =>
          [0, 1, 2, 3].map((to) => (
            <line
              key={`${col}-${from}-${to}`}
              x1={20 + col * 50}
              y1={15 + from * 30}
              x2={20 + (col + 1) * 50}
              y2={15 + to * 30}
              stroke="var(--accent-soft)"
              strokeWidth="0.7"
            />
          )),
        ),
      )}
    </svg>
  );
}

function NLPSvg() {
  return (
    <svg viewBox="0 0 200 130" width="200" height="130" aria-hidden="true">
      {/* text + speech bubble */}
      <rect x="14" y="14" width="86" height="60" fill="var(--surface-2)" stroke="var(--accent)" strokeWidth="2" />
      <line x1="22" y1="28" x2="92" y2="28" stroke="var(--text-mute)" strokeWidth="1.5" />
      <line x1="22" y1="38" x2="86" y2="38" stroke="var(--text-mute)" strokeWidth="1.5" />
      <line x1="22" y1="48" x2="90" y2="48" stroke="var(--text-mute)" strokeWidth="1.5" />
      <line x1="22" y1="58" x2="76" y2="58" stroke="var(--text-mute)" strokeWidth="1.5" />
      <text x="22" y="22" fill="var(--accent)" fontFamily="var(--font-mono)" fontSize="9" letterSpacing="0.16em">
        REPORT
      </text>

      {/* arrow */}
      <line x1="106" y1="44" x2="124" y2="44" stroke="var(--accent)" strokeWidth="2" strokeDasharray="3 3" />
      <polyline points="120,38 128,44 120,50" fill="none" stroke="var(--accent)" strokeWidth="2" />

      {/* speech wave */}
      <g transform="translate(140 14)">
        <rect width="50" height="60" fill="var(--surface-2)" stroke="var(--accent)" strokeWidth="2" />
        {[...Array(7)].map((_, i) => {
          const h = 8 + Math.abs(Math.sin(i * 0.9)) * 28;
          return (
            <line
              key={i}
              x1={8 + i * 6}
              y1={30 - h / 2}
              x2={8 + i * 6}
              y2={30 + h / 2}
              stroke="var(--accent)"
              strokeWidth="2"
            />
          );
        })}
      </g>

      {/* bottom labels */}
      <text x="56" y="100" textAnchor="middle" fill="var(--text-mute)" fontFamily="var(--font-mono)" fontSize="11">
        text
      </text>
      <text x="166" y="100" textAnchor="middle" fill="var(--text-mute)" fontFamily="var(--font-mono)" fontSize="11">
        speech
      </text>
    </svg>
  );
}
