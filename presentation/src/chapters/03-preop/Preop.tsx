import type { ChapterStepProps } from "../../registry/types";
import "./Preop.css";

export default function Preop({ step }: ChapterStepProps) {
  if (step === 0) return <Step1Intro />;
  if (step === 1) return <Step2TKA />;
  if (step === 2) return <Step3Implants />;
  if (step === 3) return <Step4Neurosurg />;
  return <Step5SeventyWorkflow />;
}

function Corners() {
  return (
    <>
      <div className="pr-corner pr-corner--tl">+</div>
      <div className="pr-corner pr-corner--tr">+</div>
      <div className="pr-corner pr-corner--bl">+</div>
      <div className="pr-corner pr-corner--br">+</div>
    </>
  );
}

/* ── Step 1 — chapter intro card ── */
function Step1Intro() {
  return (
    <div className="pr-scene pr-scene--intro">
      <Corners />
      <div className="pr-intro">
        <div className="pr-intro__tick pr-mono">CHAPTER · 03 / SECTION DETAIL</div>
        <div className="pr-intro__cn">先講術前</div>
        <div className="pr-intro__en pr-mono">PRE-OP · PLANNING</div>
        <hr className="rule pr-intro__rule" />
        <div className="pr-intro__topics pr-mono">
          <span>TKA · orthopedic</span>
          <span className="pr-intro__sep">·</span>
          <span>neurosurg · trajectory</span>
        </div>
      </div>
    </div>
  );
}

/* ── Step 2 — TKA 39.7% ── */
function Step2TKA() {
  return (
    <div className="pr-scene pr-scene--tka">
      <Corners />

      <div className="pr-tka">
        <div className="pr-tka__head">
          <span className="pr-mono pr-tka__topic">TKA · TOTAL KNEE ARTHROPLASTY</span>
          <span className="pr-mono pr-tka__src">Frontiers · Robot AI 2022</span>
        </div>

        <div className="pr-tka__body">
          <div className="pr-tka__diagram">
            <svg viewBox="0 0 320 420" width="320" height="420" aria-hidden="true">
              {/* femur */}
              <path
                d="M 140 30 L 180 30 L 200 200 L 220 250 L 200 280 L 120 280 L 100 250 L 120 200 Z"
                fill="none"
                stroke="var(--text-2)"
                strokeWidth="2"
                strokeDasharray="5 4"
              />
              {/* joint line */}
              <line x1="80" y1="290" x2="240" y2="290" stroke="var(--accent)" strokeWidth="2" strokeDasharray="3 3" />
              <text x="248" y="294" fill="var(--accent)" fontFamily="var(--font-mono)" fontSize="14">
                joint line
              </text>
              {/* tibia */}
              <path
                d="M 110 300 L 210 300 L 200 380 L 180 410 L 140 410 L 120 380 Z"
                fill="none"
                stroke="var(--text-2)"
                strokeWidth="2"
                strokeDasharray="5 4"
              />
              {/* implant markers */}
              <rect x="116" y="270" width="88" height="20" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
              <rect x="118" y="296" width="84" height="14" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
              {/* annotation arrows */}
              <line x1="220" y1="160" x2="270" y2="160" stroke="var(--text-mute)" strokeWidth="1.5" strokeDasharray="2 3" />
              <text x="274" y="164" fill="var(--text-mute)" fontFamily="var(--font-mono)" fontSize="14">femur</text>
              <line x1="220" y1="360" x2="270" y2="360" stroke="var(--text-mute)" strokeWidth="1.5" strokeDasharray="2 3" />
              <text x="274" y="364" fill="var(--text-mute)" fontFamily="var(--font-mono)" fontSize="14">tibia</text>
            </svg>
          </div>

          <div className="pr-tka__metric">
            <div className="pr-tka__lead pr-mono">REVISION OF PRE-OP PLAN</div>
            <div className="pr-tka__numwrap">
              <span className="pr-tka__sign hero-num">−</span>
              <span className="pr-tka__num hero-num">39.7</span>
              <span className="pr-tka__pct hero-num">%</span>
            </div>
            <hr className="rule pr-tka__rule" />
            <div className="pr-tka__caption">術前計畫調整次數減少</div>
            <div className="pr-tka__sub pr-mono">fewer iterations · faster decisions</div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Step 3 — Implant sizes 82.2 / 85.0 ── */
function Step3Implants() {
  return (
    <div className="pr-scene pr-scene--implants">
      <Corners />

      <div className="pr-imp__head pr-mono">IMPLANT · SIZE-PICK ACCURACY</div>

      <div className="pr-imp">
        <ImplantCard
          mono="FEMUR"
          cn="股骨"
          value="82.2"
          delayMs={0}
        />
        <div className="pr-imp__divider" />
        <ImplantCard
          mono="TIBIA"
          cn="脛骨"
          value="85.0"
          delayMs={650}
        />
      </div>

      <div className="pr-imp__foot">
        <span className="pr-imp__foot-text">一次命中 · 少了台上反覆試誤的時間</span>
      </div>
    </div>
  );
}

function ImplantCard({
  mono,
  cn,
  value,
  delayMs,
}: {
  mono: string;
  cn: string;
  value: string;
  delayMs: number;
}) {
  const style = { animationDelay: `${delayMs}ms` };
  return (
    <div className="pr-imp__card card" style={style}>
      <div className="pr-imp__tag pr-mono">{mono}</div>
      <div className="pr-imp__cn">{cn}</div>
      <div className="pr-imp__svg">
        {mono === "FEMUR" ? (
          <svg viewBox="0 0 160 200" width="120" height="150" aria-hidden="true">
            <path
              d="M 70 10 L 90 10 L 100 80 L 120 130 L 110 160 L 50 160 L 40 130 L 60 80 Z"
              fill="var(--accent-soft)"
              stroke="var(--accent)"
              strokeWidth="2"
            />
            <line x1="30" y1="170" x2="130" y2="170" stroke="var(--accent)" strokeWidth="2" strokeDasharray="3 3" />
          </svg>
        ) : (
          <svg viewBox="0 0 160 200" width="120" height="150" aria-hidden="true">
            <line x1="30" y1="30" x2="130" y2="30" stroke="var(--accent)" strokeWidth="2" strokeDasharray="3 3" />
            <path
              d="M 50 40 L 110 40 L 105 130 L 90 180 L 70 180 L 55 130 Z"
              fill="var(--accent-soft)"
              stroke="var(--accent)"
              strokeWidth="2"
            />
          </svg>
        )}
      </div>
      <div className="pr-imp__numwrap">
        <span className="pr-imp__num hero-num">{value}</span>
        <span className="pr-imp__pct hero-num">%</span>
      </div>
      <div className="pr-imp__caption pr-mono">size-pick accuracy</div>
    </div>
  );
}

/* ── Step 4 — Neurosurg / RL ── */
function Step4Neurosurg() {
  return (
    <div className="pr-scene pr-scene--ns">
      <Corners />

      <div className="pr-ns__head">
        <div className="pr-ns__topic pr-mono">NEUROSURGERY · CRANIAL ENTRY POINT</div>
        <div className="pr-ns__src pr-mono">Dundar et al. · Front Surg 2022</div>
      </div>

      <div className="pr-ns__body">
        {/* MRI tile */}
        <div className="pr-ns__mri">
          <svg viewBox="0 0 280 320" width="280" height="320" aria-hidden="true">
            <rect x="6" y="6" width="268" height="308" fill="var(--surface-2)" stroke="var(--accent)" strokeWidth="2" />
            {/* axial brain slice */}
            <ellipse cx="140" cy="170" rx="100" ry="118" fill="none" stroke="var(--text-2)" strokeWidth="1.5" strokeDasharray="4 3" />
            <ellipse cx="140" cy="170" rx="76" ry="92" fill="none" stroke="var(--text-mute)" strokeWidth="1" strokeDasharray="2 3" />
            <line x1="140" y1="60" x2="140" y2="280" stroke="var(--text-mute)" strokeWidth="0.8" strokeDasharray="2 4" />
            {/* tumor target */}
            <g transform="translate(168 200)">
              <circle r="14" fill="none" stroke="var(--accent)" strokeWidth="2" />
              <circle r="5" fill="var(--accent)" />
            </g>
            {/* trajectory */}
            <line x1="220" y1="80" x2="168" y2="200" stroke="var(--accent)" strokeWidth="2.5" />
            <circle cx="220" cy="80" r="4" fill="var(--accent)" />
            <text x="14" y="304" fill="var(--text-mute)" fontFamily="var(--font-mono)" fontSize="12">
              MRI · AXIAL
            </text>
          </svg>
        </div>

        {/* RL diagram */}
        <div className="pr-ns__rl">
          <div className="pr-ns__rl-title pr-mono">REINFORCEMENT LEARNING</div>
          <svg viewBox="0 0 380 280" width="380" height="280" aria-hidden="true">
            {/* agent box */}
            <rect x="40" y="40" width="120" height="60" fill="var(--surface-2)" stroke="var(--accent)" strokeWidth="2" />
            <text x="100" y="76" textAnchor="middle" fill="var(--text)" fontFamily="var(--font-mono)" fontSize="16">AGENT</text>
            {/* env box */}
            <rect x="220" y="160" width="120" height="60" fill="var(--surface-2)" stroke="var(--accent)" strokeWidth="2" />
            <text x="280" y="196" textAnchor="middle" fill="var(--text)" fontFamily="var(--font-mono)" fontSize="16">MRI · ENV</text>
            {/* arrow agent -> env (action) */}
            <path
              d="M 160 90 Q 230 90, 280 156"
              stroke="var(--accent)"
              strokeWidth="2"
              fill="none"
              strokeDasharray="4 4"
              markerEnd="url(#pr-arrow)"
            />
            <text x="220" y="120" fill="var(--accent)" fontFamily="var(--font-mono)" fontSize="13">action · trajectory</text>
            {/* arrow env -> agent (reward) */}
            <path
              d="M 220 184 Q 130 184, 100 104"
              stroke="var(--text-2)"
              strokeWidth="2"
              fill="none"
              strokeDasharray="4 4"
              markerEnd="url(#pr-arrow-soft)"
            />
            <text x="100" y="240" fill="var(--text-2)" fontFamily="var(--font-mono)" fontSize="13">reward · path quality</text>
            <defs>
              <marker id="pr-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto">
                <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--accent)" />
              </marker>
              <marker id="pr-arrow-soft" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto">
                <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--text-2)" />
              </marker>
            </defs>
          </svg>
        </div>
      </div>

      <div className="pr-ns__foot pr-mono">
        agent learns the best cranial entry from imaging features
      </div>
    </div>
  );
}

/* ── Step 5 — 70 min workflow ── */
function Step5SeventyWorkflow() {
  return (
    <div className="pr-scene pr-scene--seventy">
      <Corners />

      <div className="pr-sev">
        <div className="pr-sev__hero">
          <div className="pr-sev__lead pr-mono">DEEP-TUMOR TRAJECTORY · END-TO-END</div>
          <div className="pr-sev__numwrap">
            <span className="pr-sev__num hero-num">70</span>
            <span className="pr-sev__unit pr-mono">MIN</span>
          </div>
          <hr className="rule pr-sev__rule" />
          <div className="pr-sev__caption">complete trajectory plan delivered</div>
        </div>

        <div className="pr-sev__workflow">
          <div className="pr-sev__wf-title pr-mono">YOUR WORKFLOW</div>
          <ol className="pr-sev__steps">
            <li className="pr-sev__step pr-sev__step--1">
              <span className="pr-sev__step-num pr-mono">01</span>
              <span className="pr-sev__step-text">AI 跑路徑（70 min）</span>
            </li>
            <li className="pr-sev__step pr-sev__step--2">
              <span className="pr-sev__step-num pr-mono">02</span>
              <span className="pr-sev__step-text">你 review</span>
            </li>
            <li className="pr-sev__step pr-sev__step--3">
              <span className="pr-sev__step-num pr-mono">03</span>
              <span className="pr-sev__step-text">上台</span>
            </li>
          </ol>
        </div>
      </div>
    </div>
  );
}
