import type { ChapterStepProps } from "../../registry/types";
import "./Intraop.css";

export default function Intraop({ step }: ChapterStepProps) {
  if (step === 0) return <Step1Intro />;
  if (step === 1) return <Step2LapField overlay={false} />;
  if (step === 2) return <Step2LapField overlay />;
  if (step === 3) return <Step4Robot />;
  return <Step5Fellow />;
}

function Corners() {
  return (
    <>
      <div className="io-corner io-corner--tl">+</div>
      <div className="io-corner io-corner--tr">+</div>
      <div className="io-corner io-corner--bl">+</div>
      <div className="io-corner io-corner--br">+</div>
    </>
  );
}

/* ── Step 1 — chapter intro ── */
function Step1Intro() {
  return (
    <div className="io-scene io-scene--intro">
      <Corners />
      <div className="io-intro">
        <div className="io-intro__tick io-mono">CHAPTER · 04 / IN THE OR</div>
        <div className="io-intro__cn">進手術房</div>
        <div className="io-intro__hint">AI 換一張臉</div>
        <div className="io-intro__en io-mono">INTRA-OP · LIVE GUIDANCE</div>
      </div>
    </div>
  );
}

/* ── Step 2 / Step 3 — laparoscopic field with optional overlay ── */
function Step2LapField({ overlay }: { overlay: boolean }) {
  return (
    <div className="io-scene io-scene--lap">
      <Corners />

      <div className="io-lap__head">
        <span className="io-mono io-lap__topic">LAPAROSCOPIC CHOLECYSTECTOMY</span>
        <span className="io-mono io-lap__src">Madani et al. · Ann Surg 2022</span>
      </div>

      <div className="io-lap__body">
        <div className="io-lap__viewport">
          <svg viewBox="0 0 700 460" className="io-lap__svg" aria-hidden="true">
            <defs>
              <pattern id="io-tex" width="4" height="4" patternUnits="userSpaceOnUse">
                <circle cx="2" cy="2" r="0.5" fill="var(--text-faint)" />
              </pattern>
              <radialGradient id="io-light" cx="0.45" cy="0.4" r="0.6">
                <stop offset="0%" stopColor="var(--surface-3)" />
                <stop offset="100%" stopColor="var(--surface-2)" />
              </radialGradient>
            </defs>
            <rect x="6" y="6" width="688" height="448" fill="url(#io-light)" stroke="var(--accent)" strokeWidth="2" />
            <rect x="6" y="6" width="688" height="448" fill="url(#io-tex)" />

            {/* gallbladder (abstract anatomy) */}
            <path
              d="M 300 100 Q 360 80, 420 110 Q 460 140, 460 200 Q 460 270, 400 300 Q 340 320, 300 290 Q 280 260, 290 200 Z"
              fill="var(--surface)"
              stroke="var(--text-2)"
              strokeWidth="2"
              strokeDasharray="5 4"
            />
            <text x="380" y="200" textAnchor="middle" fill="var(--text-mute)" fontFamily="var(--font-mono)" fontSize="13">
              gallbladder
            </text>

            {/* cystic duct */}
            <path
              d="M 290 260 Q 240 280, 200 320"
              stroke="var(--text-2)"
              strokeWidth="6"
              fill="none"
            />
            <text x="160" y="338" fill="var(--text-mute)" fontFamily="var(--font-mono)" fontSize="13">
              cystic duct
            </text>

            {/* cystic artery */}
            <path
              d="M 300 280 Q 250 310, 220 350"
              stroke="#e85a5a"
              strokeWidth="3"
              fill="none"
              opacity="0.6"
            />
            <text x="190" y="370" fill="#e85a5a" fontFamily="var(--font-mono)" fontSize="13" opacity="0.8">
              cystic artery
            </text>

            {/* CBD nearby */}
            <path
              d="M 240 360 Q 280 380, 320 410"
              stroke="var(--text-2)"
              strokeWidth="5"
              fill="none"
            />
            <text x="240" y="430" fill="var(--text-mute)" fontFamily="var(--font-mono)" fontSize="13">
              CBD
            </text>

            {/* graspers */}
            <line x1="20" y1="40" x2="280" y2="180" stroke="var(--text-mute)" strokeWidth="6" />
            <line x1="680" y1="40" x2="430" y2="180" stroke="var(--text-mute)" strokeWidth="6" />
            <circle cx="280" cy="180" r="6" fill="var(--text-mute)" />
            <circle cx="430" cy="180" r="6" fill="var(--text-mute)" />

            {/* overlays (only when overlay=true) */}
            {overlay && (
              <>
                {/* safe zone */}
                <ellipse
                  cx="500"
                  cy="180"
                  rx="120"
                  ry="80"
                  fill="var(--accent-soft)"
                  stroke="var(--accent)"
                  strokeWidth="2"
                  strokeDasharray="6 4"
                  className="io-lap__safe"
                />
                <text x="500" y="184" textAnchor="middle" fill="var(--accent)" fontFamily="var(--font-mono)" fontSize="13" letterSpacing="0.18em">
                  SAFE
                </text>

                {/* danger zone over CBD/artery area */}
                <ellipse
                  cx="250"
                  cy="370"
                  rx="100"
                  ry="60"
                  fill="#e85a5a22"
                  stroke="#e85a5a"
                  strokeWidth="2"
                  strokeDasharray="6 4"
                  className="io-lap__danger"
                />
                <text x="250" y="374" textAnchor="middle" fill="#e85a5a" fontFamily="var(--font-mono)" fontSize="13" letterSpacing="0.18em">
                  DANGER
                </text>
              </>
            )}
          </svg>

          {/* hud overlays */}
          <div className="io-lap__hud">
            <div className="io-mono io-lap__hud-tag">REC ●</div>
            <div className="io-mono io-lap__hud-time">00:47:12</div>
          </div>
        </div>

        {/* side panel */}
        <div className="io-lap__side">
          {!overlay ? (
            <>
              <div className="io-mono io-lap__side-tag">TRAINING SET</div>
              <div className="io-lap__numwrap">
                <span className="io-mono io-lap__side-eq">N =</span>
                <span className="io-lap__num hero-num">290</span>
              </div>
              <div className="io-lap__caption">surgical videos</div>
              <hr className="rule io-lap__rule" />
              <div className="io-lap__bullets">
                <Bullet mono="MODEL" text="semantic segmentation" />
                <Bullet mono="TASK" text="anatomy identification" />
                <Bullet mono="OUTPUT" text="per-pixel class labels" />
              </div>
            </>
          ) : (
            <>
              <div className="io-mono io-lap__side-tag">QUANTIFIED</div>
              <div className="io-lap__metrics">
                <MetricChip name="IOU" desc="intersection-over-union" />
                <MetricChip name="F1" desc="precision · recall" />
              </div>
              <hr className="rule io-lap__rule" />
              <div className="io-lap__legend">
                <LegendRow color="safe" mono="SAFE" cn="安全區 · 能切" />
                <LegendRow color="danger" mono="DANGER" cn="危險區 · 碰不得" />
              </div>
              <div className="io-lap__foot io-mono">
                real-time inference · per-frame overlay
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function Bullet({ mono, text }: { mono: string; text: string }) {
  return (
    <div className="io-bullet">
      <span className="io-mono io-bullet__mono">{mono}</span>
      <span className="io-bullet__text">{text}</span>
    </div>
  );
}

function MetricChip({ name, desc }: { name: string; desc: string }) {
  return (
    <div className="io-metric card">
      <div className="io-mono io-metric__name">{name}</div>
      <div className="io-mono io-metric__desc">{desc}</div>
    </div>
  );
}

function LegendRow({
  color,
  mono,
  cn,
}: {
  color: "safe" | "danger";
  mono: string;
  cn: string;
}) {
  return (
    <div className={`io-legrow io-legrow--${color}`}>
      <span className="io-legrow__swatch" />
      <span className="io-mono io-legrow__mono">{mono}</span>
      <span className="io-legrow__cn">{cn}</span>
    </div>
  );
}

/* ── Step 4 — robot 93.02% ── */
function Step4Robot() {
  return (
    <div className="io-scene io-scene--robot">
      <Corners />

      <div className="io-robot__head">
        <span className="io-mono io-robot__topic">ROBOTIC SURGERY · TOOL TRACKING + HAPTIC</span>
        <span className="io-mono io-robot__src">Knudsen et al. · J Robot Surg 2024</span>
      </div>

      <div className="io-robot__body">
        <div className="io-robot__art">
          <svg viewBox="0 0 420 400" width="420" height="400" aria-hidden="true">
            {/* robot arm pivot base */}
            <rect x="200" y="320" width="80" height="40" fill="var(--surface-3)" stroke="var(--accent)" strokeWidth="2" />
            <circle cx="240" cy="320" r="10" fill="var(--surface)" stroke="var(--accent)" strokeWidth="2" />
            {/* upper arm */}
            <line x1="240" y1="320" x2="160" y2="180" stroke="var(--accent)" strokeWidth="8" />
            <circle cx="160" cy="180" r="10" fill="var(--surface)" stroke="var(--accent)" strokeWidth="2" />
            {/* forearm */}
            <line x1="160" y1="180" x2="260" y2="80" stroke="var(--accent)" strokeWidth="8" />
            <circle cx="260" cy="80" r="10" fill="var(--surface)" stroke="var(--accent)" strokeWidth="2" />
            {/* end effector */}
            <line x1="260" y1="80" x2="320" y2="50" stroke="var(--text-2)" strokeWidth="4" />
            <line x1="320" y1="50" x2="350" y2="40" stroke="var(--text-2)" strokeWidth="3" />
            <line x1="320" y1="50" x2="345" y2="60" stroke="var(--text-2)" strokeWidth="3" />

            {/* tracking markers */}
            <g className="io-robot__track">
              <circle cx="160" cy="180" r="22" fill="none" stroke="var(--accent)" strokeWidth="1.5" strokeDasharray="3 3" />
              <circle cx="260" cy="80" r="22" fill="none" stroke="var(--accent)" strokeWidth="1.5" strokeDasharray="3 3" />
              <circle cx="320" cy="50" r="16" fill="none" stroke="var(--accent)" strokeWidth="1.5" strokeDasharray="3 3" />
            </g>

            {/* coord callouts */}
            <text x="186" y="190" fill="var(--accent)" fontFamily="var(--font-mono)" fontSize="11">J1</text>
            <text x="286" y="90" fill="var(--accent)" fontFamily="var(--font-mono)" fontSize="11">J2</text>
            <text x="342" y="58" fill="var(--accent)" fontFamily="var(--font-mono)" fontSize="11">TIP</text>

            {/* haptic feedback arrows on tip */}
            <g className="io-robot__haptic">
              <line x1="350" y1="40" x2="380" y2="20" stroke="var(--accent)" strokeWidth="2" />
              <line x1="350" y1="40" x2="385" y2="42" stroke="var(--accent)" strokeWidth="2" />
              <line x1="350" y1="40" x2="370" y2="60" stroke="var(--accent)" strokeWidth="2" />
            </g>
          </svg>
        </div>

        <div className="io-robot__metric">
          <div className="io-mono io-robot__metric-lead">SENSITIVITY</div>
          <div className="io-robot__numwrap">
            <span className="io-robot__num hero-num">93.02</span>
            <span className="io-robot__pct hero-num">%</span>
          </div>
          <hr className="rule io-robot__rule" />
          <div className="io-robot__rows">
            <FeatureRow mono="TOOL TRACKING" text="6-DOF pose estimation" />
            <FeatureRow mono="HAPTIC FB" text="force feedback channel" />
          </div>
        </div>
      </div>
    </div>
  );
}

function FeatureRow({ mono, text }: { mono: string; text: string }) {
  return (
    <div className="io-feat">
      <div className="io-mono io-feat__mono">{mono}</div>
      <div className="io-feat__text">{text}</div>
    </div>
  );
}

/* ── Step 5 — fellow training contrast ── */
function Step5Fellow() {
  return (
    <div className="io-scene io-scene--fellow">
      <Corners />

      <div className="io-fellow__head io-mono">FELLOW TRAINING · FORCE FEEDBACK CHANNEL</div>

      <div className="io-fellow__body">
        <div className="io-fellow__col io-fellow__col--old">
          <div className="io-mono io-fellow__col-tag">WITHOUT</div>
          <div className="io-fellow__art">
            <SutureSchematic showForce={false} />
          </div>
          <div className="io-fellow__caption">「估算」靠手感</div>
          <div className="io-mono io-fellow__sub">subjective · trial-and-error</div>
        </div>

        <div className="io-fellow__divider">
          <span className="io-mono io-fellow__divider-label">→</span>
        </div>

        <div className="io-fellow__col io-fellow__col--new">
          <div className="io-mono io-fellow__col-tag io-fellow__col-tag--new">WITH</div>
          <div className="io-fellow__art">
            <SutureSchematic showForce />
          </div>
          <div className="io-fellow__caption">數據撐的反饋</div>
          <div className="io-mono io-fellow__sub">measured · repeatable</div>
        </div>
      </div>

      <div className="io-fellow__foot">
        force feedback ≠ guesswork — useful for surgical residents
      </div>
    </div>
  );
}

function SutureSchematic({ showForce }: { showForce: boolean }) {
  return (
    <svg viewBox="0 0 320 220" width="320" height="220" aria-hidden="true">
      {/* tissue surface */}
      <line x1="20" y1="150" x2="300" y2="150" stroke="var(--text-mute)" strokeWidth="2" strokeDasharray="4 4" />
      {/* needle arc */}
      <path
        d="M 80 150 C 80 90, 200 60, 240 150"
        fill="none"
        stroke={showForce ? "var(--accent)" : "var(--text-2)"}
        strokeWidth="3"
      />
      {/* thread */}
      <path
        d="M 240 150 L 280 180 L 260 200"
        fill="none"
        stroke={showForce ? "var(--accent)" : "var(--text-2)"}
        strokeWidth="2"
      />
      {/* suture entry/exit dots */}
      <circle cx="80" cy="150" r="4" fill={showForce ? "var(--accent)" : "var(--text-2)"} />
      <circle cx="240" cy="150" r="4" fill={showForce ? "var(--accent)" : "var(--text-2)"} />

      {/* force readout box */}
      {showForce && (
        <g className="io-force">
          <rect x="40" y="20" width="240" height="42" fill="var(--surface-2)" stroke="var(--accent)" strokeWidth="1.5" />
          <text x="54" y="38" fill="var(--accent)" fontFamily="var(--font-mono)" fontSize="11" letterSpacing="0.16em">
            FORCE · N
          </text>
          {/* sparkline */}
          <polyline
            points="54,52 80,46 100,50 120,42 140,38 160,44 180,40 200,46 220,42 260,48"
            fill="none"
            stroke="var(--accent)"
            strokeWidth="2"
          />
          <line x1="54" y1="58" x2="266" y2="58" stroke="var(--text-mute)" strokeWidth="0.6" />
        </g>
      )}

      {/* missing force placeholder when off */}
      {!showForce && (
        <g>
          <rect x="40" y="20" width="240" height="42" fill="none" stroke="var(--text-faint)" strokeWidth="1.5" strokeDasharray="4 4" />
          <text x="160" y="48" textAnchor="middle" fill="var(--text-faint)" fontFamily="var(--font-mono)" fontSize="13" letterSpacing="0.12em">
            no force channel
          </text>
        </g>
      )}
    </svg>
  );
}
