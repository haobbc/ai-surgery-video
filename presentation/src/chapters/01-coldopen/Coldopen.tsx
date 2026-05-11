import type { ChapterStepProps } from "../../registry/types";
import "./Coldopen.css";

export default function Coldopen({ step }: ChapterStepProps) {
  if (step === 0) return <Step1CTReport />;
  if (step === 1) return <Step2EntryQuestion />;
  if (step === 2) return <Step3OldVsAI />;
  return <Step4SeventyMin />;
}

function Step1CTReport() {
  return (
    <div className="cd-scene cd-scene--report">
      <div className="cd-corner cd-corner--tl">+</div>
      <div className="cd-corner cd-corner--tr">+</div>
      <div className="cd-corner cd-corner--bl">+</div>
      <div className="cd-corner cd-corner--br">+</div>

      <div className="cd-report card">
        <div className="cd-report__head">
          <span className="cd-mono cd-report__title">CT · CRANIAL</span>
          <span className="cd-mono cd-report__date">2026-05-11 · 07:42</span>
        </div>
        <hr className="rule cd-report__rule" />
        <div className="cd-report__row">
          <span className="cd-report__label">PATIENT</span>
          <span className="cd-mono cd-report__value">— · 62 / M</span>
        </div>
        <div className="cd-report__row">
          <span className="cd-report__label">ORDERED</span>
          <span className="cd-mono cd-report__value">NSGY · ON-CALL</span>
        </div>
        <div className="cd-report__row">
          <span className="cd-report__label">PROTOCOL</span>
          <span className="cd-mono cd-report__value">NC · 5MM AXIAL</span>
        </div>
        <hr className="rule cd-report__rule" />
        <div className="cd-report__finding">
          <div className="cd-report__finding-label">IMPRESSION</div>
          <div className="cd-report__finding-text">
            Right <span className="cd-accent">thalamus</span>, deep-seated
            mass · ~24 mm
          </div>
          <div className="cd-report__finding-sub">
            ddx · glioma vs metastasis · MRI advised
          </div>
        </div>
      </div>

      <div className="cd-brain-stub">
        <BrainSide highlight={[0.62, 0.48]} marker />
        <div className="cd-mono cd-brain-stub__label">R · THALAMUS</div>
      </div>

      <div className="cd-line cd-line--report-to-brain" />

      <div className="cd-headline cd-headline--bottom">
        週一早上的會診單
      </div>
    </div>
  );
}

function Step2EntryQuestion() {
  return (
    <div className="cd-scene cd-scene--entry">
      <div className="cd-corner cd-corner--tl">+</div>
      <div className="cd-corner cd-corner--tr">+</div>
      <div className="cd-corner cd-corner--bl">+</div>
      <div className="cd-corner cd-corner--br">+</div>

      <svg className="cd-brain-large" viewBox="0 0 720 540" aria-hidden="true">
        <defs>
          <pattern
            id="cd-brainstipple"
            width="6"
            height="6"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="3" cy="3" r="0.6" fill="var(--text-faint)" />
          </pattern>
        </defs>
        <path
          d="M 80 270 C 80 130, 240 70, 380 80 C 540 90, 660 180, 660 290 C 660 410, 540 470, 380 470 C 240 470, 110 410, 80 290 Z"
          fill="url(#cd-brainstipple)"
          stroke="var(--rule)"
          strokeWidth="2"
          strokeDasharray="6 4"
        />
        {/* sulcus hints */}
        <path
          d="M 140 230 Q 230 200, 320 240"
          stroke="var(--text-mute)"
          strokeWidth="1.5"
          strokeDasharray="2 3"
          fill="none"
          opacity="0.5"
        />
        <path
          d="M 200 340 Q 320 320, 420 360"
          stroke="var(--text-mute)"
          strokeWidth="1.5"
          strokeDasharray="2 3"
          fill="none"
          opacity="0.5"
        />

        {/* tumor target */}
        <g transform="translate(440 270)">
          <circle r="18" fill="none" stroke="var(--accent)" strokeWidth="2.5" />
          <circle r="6" fill="var(--accent)" />
          <line x1="-32" y1="0" x2="-22" y2="0" stroke="var(--accent)" strokeWidth="2" />
          <line x1="22" y1="0" x2="32" y2="0" stroke="var(--accent)" strokeWidth="2" />
          <line x1="0" y1="-32" x2="0" y2="-22" stroke="var(--accent)" strokeWidth="2" />
          <line x1="0" y1="22" x2="0" y2="32" stroke="var(--accent)" strokeWidth="2" />
        </g>

        {/* candidate trajectories */}
        <line
          x1="600"
          y1="120"
          x2="450"
          y2="262"
          stroke="var(--accent-glow)"
          strokeWidth="2"
          strokeDasharray="4 5"
          className="cd-traj cd-traj--1"
        />
        <line
          x1="540"
          y1="80"
          x2="450"
          y2="262"
          stroke="var(--accent-glow)"
          strokeWidth="2"
          strokeDasharray="4 5"
          className="cd-traj cd-traj--2"
        />
        <line
          x1="460"
          y1="70"
          x2="450"
          y2="262"
          stroke="var(--accent-glow)"
          strokeWidth="2"
          strokeDasharray="4 5"
          className="cd-traj cd-traj--3"
        />

        {/* obstacle callouts: vessels (red) */}
        <g className="cd-obstacle cd-obstacle--vessel">
          <path
            d="M 360 200 Q 380 230, 400 260"
            stroke="#e85a5a"
            strokeWidth="3"
            fill="none"
            opacity="0.8"
          />
          <path
            d="M 410 180 Q 420 220, 430 250"
            stroke="#e85a5a"
            strokeWidth="3"
            fill="none"
            opacity="0.8"
          />
        </g>
        {/* white matter tracts */}
        <g className="cd-obstacle cd-obstacle--tract">
          <line
            x1="380"
            y1="290"
            x2="500"
            y2="340"
            stroke="var(--text-2)"
            strokeWidth="1.5"
            strokeDasharray="2 4"
          />
          <line
            x1="370"
            y1="310"
            x2="490"
            y2="370"
            stroke="var(--text-2)"
            strokeWidth="1.5"
            strokeDasharray="2 4"
          />
          <line
            x1="360"
            y1="330"
            x2="480"
            y2="400"
            stroke="var(--text-2)"
            strokeWidth="1.5"
            strokeDasharray="2 4"
          />
        </g>
      </svg>

      <div className="cd-callout cd-callout--vessel">
        <span className="cd-callout__dot" />
        <span className="cd-mono">vessels</span>
      </div>
      <div className="cd-callout cd-callout--tract">
        <span className="cd-callout__dot cd-callout__dot--tract" />
        <span className="cd-mono">white-matter tracts</span>
      </div>

      <div className="cd-question">
        <div className="cd-question__mark">?</div>
        <div className="cd-question__body">
          <div className="cd-question__line">entry point</div>
          <div className="cd-question__sub">
            主治問你 — 該從哪裡進去
          </div>
        </div>
      </div>
    </div>
  );
}

function Step3OldVsAI() {
  return (
    <div className="cd-scene cd-scene--vs">
      <div className="cd-corner cd-corner--tl">+</div>
      <div className="cd-corner cd-corner--tr">+</div>
      <div className="cd-corner cd-corner--bl">+</div>
      <div className="cd-corner cd-corner--br">+</div>

      <div className="cd-vs__panel cd-vs__panel--old">
        <div className="cd-vs__tag cd-mono">~ 5 YR AGO</div>

        <div className="cd-atlas-stack" aria-hidden="true">
          <div className="cd-atlas-stack__book cd-atlas-stack__book--3" />
          <div className="cd-atlas-stack__book cd-atlas-stack__book--2" />
          <div className="cd-atlas-stack__book cd-atlas-stack__book--1">
            <span className="cd-mono cd-atlas-stack__spine">ATLAS · NSGY</span>
          </div>
        </div>

        <div className="cd-clock">
          <svg viewBox="0 0 120 120" width="120" height="120">
            <circle
              cx="60"
              cy="60"
              r="52"
              fill="none"
              stroke="var(--text-mute)"
              strokeWidth="2"
              strokeDasharray="3 4"
            />
            {[0, 90, 180, 270].map((deg) => (
              <line
                key={deg}
                x1="60"
                y1="14"
                x2="60"
                y2="22"
                stroke="var(--text-mute)"
                strokeWidth="2"
                transform={`rotate(${deg} 60 60)`}
              />
            ))}
            {/* hour hand to 3 */}
            <line
              x1="60"
              y1="60"
              x2="60"
              y2="34"
              stroke="var(--text)"
              strokeWidth="3"
              transform="rotate(90 60 60)"
            />
            <line
              x1="60"
              y1="60"
              x2="60"
              y2="22"
              stroke="var(--text)"
              strokeWidth="2"
            />
            <circle cx="60" cy="60" r="3" fill="var(--text)" />
          </svg>
          <span className="cd-mono cd-clock__label">03:00 AM</span>
        </div>

        <div className="cd-attempts" aria-hidden="true">
          <svg viewBox="0 0 240 160" width="240" height="160">
            <ellipse
              cx="120"
              cy="100"
              rx="90"
              ry="40"
              fill="none"
              stroke="var(--text-faint)"
              strokeWidth="1.5"
              strokeDasharray="3 3"
            />
            {/* attempted paths, crossed out */}
            <g stroke="var(--text-mute)" strokeWidth="2" fill="none">
              <line x1="40" y1="40" x2="120" y2="100" />
              <line x1="35" y1="45" x2="125" y2="55" />
              <line x1="200" y1="30" x2="120" y2="100" />
            </g>
            <g stroke="#e85a5a" strokeWidth="2" opacity="0.85">
              <line x1="35" y1="35" x2="125" y2="105" />
              <line x1="125" y1="35" x2="35" y2="105" />
              <line x1="195" y1="25" x2="125" y2="105" />
              <line x1="125" y1="25" x2="205" y2="35" />
            </g>
          </svg>
          <span className="cd-mono cd-attempts__label">manual trial · error</span>
        </div>
      </div>

      <div className="cd-vs__divider" aria-hidden="true">
        <span className="cd-mono cd-vs__divider-label">vs</span>
      </div>

      <div className="cd-vs__panel cd-vs__panel--ai">
        <div className="cd-vs__tag cd-vs__tag--ai cd-mono">NOW · AI</div>

        <div className="cd-ai-flow" aria-hidden="true">
          <svg viewBox="0 0 480 200" width="480" height="200">
            {/* MRI input */}
            <g transform="translate(20 60)">
              <rect
                width="80"
                height="80"
                fill="none"
                stroke="var(--accent)"
                strokeWidth="2"
              />
              <line x1="40" y1="0" x2="40" y2="80" stroke="var(--accent-soft)" strokeWidth="1" />
              <line x1="0" y1="40" x2="80" y2="40" stroke="var(--accent-soft)" strokeWidth="1" />
              <circle cx="55" cy="48" r="6" fill="var(--accent)" />
            </g>
            <text
              x="60"
              y="160"
              textAnchor="middle"
              fill="var(--text-mute)"
              fontFamily="var(--font-mono)"
              fontSize="13"
            >
              MRI
            </text>

            <line
              x1="100"
              y1="100"
              x2="160"
              y2="100"
              stroke="var(--accent)"
              strokeWidth="2"
              strokeDasharray="4 4"
            />

            {/* neural net nodes */}
            <g transform="translate(170 60)">
              {[0, 1, 2].map((col) =>
                [0, 1, 2].map((row) => (
                  <circle
                    key={`${col}-${row}`}
                    cx={col * 30}
                    cy={row * 30 + 10}
                    r="5"
                    fill="var(--accent-soft)"
                    stroke="var(--accent)"
                    strokeWidth="1.5"
                  />
                )),
              )}
              {[0, 1].map((col) =>
                [0, 1, 2].map((from) =>
                  [0, 1, 2].map((to) => (
                    <line
                      key={`${col}-${from}-${to}`}
                      x1={col * 30}
                      y1={from * 30 + 10}
                      x2={(col + 1) * 30}
                      y2={to * 30 + 10}
                      stroke="var(--accent-soft)"
                      strokeWidth="0.8"
                    />
                  )),
                ),
              )}
            </g>
            <text
              x="200"
              y="160"
              textAnchor="middle"
              fill="var(--text-mute)"
              fontFamily="var(--font-mono)"
              fontSize="13"
            >
              MODEL
            </text>

            <line
              x1="280"
              y1="100"
              x2="340"
              y2="100"
              stroke="var(--accent)"
              strokeWidth="2"
              strokeDasharray="4 4"
            />

            {/* trajectory output */}
            <g transform="translate(360 50)">
              <rect
                width="100"
                height="100"
                fill="none"
                stroke="var(--accent)"
                strokeWidth="2"
              />
              <ellipse
                cx="50"
                cy="55"
                rx="36"
                ry="20"
                fill="none"
                stroke="var(--text-2)"
                strokeWidth="1"
                strokeDasharray="2 3"
              />
              <line
                x1="14"
                y1="20"
                x2="62"
                y2="60"
                stroke="var(--accent)"
                strokeWidth="2.5"
              />
              <circle cx="62" cy="60" r="4" fill="var(--accent)" />
              <circle cx="14" cy="20" r="3" fill="var(--accent)" />
            </g>
            <text
              x="410"
              y="160"
              textAnchor="middle"
              fill="var(--accent)"
              fontFamily="var(--font-mono)"
              fontSize="13"
              fontWeight="500"
            >
              TRAJECTORY
            </text>
          </svg>
        </div>
      </div>
    </div>
  );
}

function Step4SeventyMin() {
  return (
    <div className="cd-scene cd-scene--seventy">
      <div className="cd-corner cd-corner--tl">+</div>
      <div className="cd-corner cd-corner--tr">+</div>
      <div className="cd-corner cd-corner--bl">+</div>
      <div className="cd-corner cd-corner--br">+</div>

      <div className="cd-seventy">
        <div className="cd-seventy__hero">
          <span className="hero-num cd-seventy__num">70</span>
          <span className="cd-seventy__unit cd-mono">MIN</span>
        </div>
        <hr className="rule cd-seventy__rule" />
        <div className="cd-seventy__caption">
          AI 規劃完整 trajectory
        </div>
        <div className="cd-seventy__sub cd-mono">
          Dundar et al. · Front Surg 2022
        </div>
      </div>

      <div className="cd-pointer">
        <span className="cd-mono cd-pointer__line">1 of many surgical-AI applications</span>
        <span className="cd-pointer__arrow">→</span>
      </div>
    </div>
  );
}

/* ─── small reusable brain side-view ─── */
function BrainSide({
  highlight,
  marker = false,
}: {
  highlight?: [number, number];
  marker?: boolean;
}) {
  return (
    <svg viewBox="0 0 220 180" width="220" height="180" aria-hidden="true">
      <path
        d="M 30 100 C 30 50, 90 30, 130 35 C 175 40, 195 75, 195 105 C 195 140, 165 165, 120 165 C 80 165, 35 145, 30 110 Z"
        fill="none"
        stroke="var(--text-2)"
        strokeWidth="2"
        strokeDasharray="5 4"
      />
      {/* sulcus */}
      <path
        d="M 60 80 Q 100 60, 140 80"
        stroke="var(--text-mute)"
        strokeWidth="1.2"
        strokeDasharray="2 3"
        fill="none"
      />
      <path
        d="M 80 120 Q 120 115, 160 130"
        stroke="var(--text-mute)"
        strokeWidth="1.2"
        strokeDasharray="2 3"
        fill="none"
      />
      {marker && highlight && (
        <g
          transform={`translate(${highlight[0] * 220} ${highlight[1] * 180})`}
        >
          <circle r="10" fill="none" stroke="var(--accent)" strokeWidth="2" />
          <circle r="4" fill="var(--accent)" />
        </g>
      )}
    </svg>
  );
}
