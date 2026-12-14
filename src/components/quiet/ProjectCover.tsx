"use client";

import type { ReactNode } from "react";
import s from "./ProjectCover.module.css";

/* 1. Code Review AI — Morgana-inspired 3-column luxury brand bento + vertical fluted glass hero */
function CodeReviewCover() {
  return (
    <div className={s.codeReview}>
      {/* Left column */}
      <div className={s.crCol}>
        <div className={s.crTile}>
          <div className={`${s.crRibbon} ${s.crRibbonTop}`} />
          <span className={s.crIndex}>[ 01 ]</span>
          <div className={s.crMicroCopy}>
            Multi-LLM static analysis in your terminal.
          </div>
        </div>
        <div className={s.crTile}>
          <div className={s.crStagger}>
            <span>Security</span>
            <span>Clean Code</span>
            <span>[ 3 LLMs ]</span>
          </div>
          <div className={`${s.crRibbon} ${s.crRibbonBottom}`} />
        </div>
      </div>

      {/* Center hero: luminous fluted vertical emerald glass */}
      <div className={s.crHero}>
        <div className={s.crAurora} />
        <div className={s.flutedGlass} />
        <span className={s.crFoot}>PYTHON CLI</span>
        <div className={s.crBrand}>
          <span className={s.crBadge}>
            <svg viewBox="0 0 24 24" width="62%" height="62%" fill="none" aria-hidden="true">
              <path d="M6 7l5 5-5 5" stroke="var(--cr-a)" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M13 17h6" stroke="#ffffff" strokeWidth="2.6" strokeLinecap="round" />
            </svg>
          </span>
          <span className={s.crWordmark}>CodeReview</span>
        </div>
        <span className={s.crFoot}>review ./src --multi</span>
      </div>

      {/* Right column */}
      <div className={s.crCol}>
        <div className={s.crTile}>
          <div className={`${s.crRibbon} ${s.crRibbonTop}`} />
          <span className={s.crIndex}>[ 02 ]</span>
          <div className={s.crMicroCopy}>
            Local-first <span className={s.monoTag}>.env</span> keys. Zero leaks.
          </div>
        </div>
        <div className={s.crTile}>
          <span className={s.crIndex}>PROVIDERS</span>
          <div className={s.crPillRow}>
            <span className={`${s.crPill} ${s.crPillAccent}`}>Gemini</span>
            <span className={s.crPill}>GPT-4o</span>
            <span className={s.crPill}>Claude</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* 2. ClipOwl — QueryPal-inspired floating brand poster + stacked layered context cards */
function ClipOwlCover() {
  return (
    <div className={s.clipOwl}>
      <div className={s.coGlow} />
      <div className={s.coPoster}>
        <div className={s.coTop}>
          <div className={s.coBrandRow}>
            <span className={s.coIcon}>
              <svg viewBox="0 0 32 32" width="76%" height="76%" fill="none" aria-hidden="true">
                <circle cx="11.5" cy="14.5" r="4.2" stroke="#ffffff" strokeWidth="2.2" />
                <circle cx="20.5" cy="14.5" r="4.2" stroke="#ffffff" strokeWidth="2.2" />
                <circle cx="11.5" cy="14.5" r="1.4" fill="#ffffff" />
                <circle cx="20.5" cy="14.5" r="1.4" fill="#ffffff" />
                <path d="M14.2 19.6L16 22.6l1.8-3" fill="#fbbf24" />
              </svg>
            </span>
            <span className={s.coName}>ClipOwl</span>
          </div>
          <div className={s.coHeadline}>
            Any webpage, distilled in <em>one click.</em>
          </div>
        </div>

        <div className={s.coLower}>
          <div className={s.coStack}>
            <div className={`${s.coLayer} ${s.coLayer1}`}>
              <span className={s.coNum}>01</span>
              <span>Extract DOM &amp; selection</span>
            </div>
            <div className={`${s.coLayer} ${s.coLayer2}`}>
              <span className={s.coNum}>02</span>
              <span>BYOK local storage key</span>
            </div>
            <div className={`${s.coLayer} ${s.coLayer3}`}>
              <span className={s.coNum}>03</span>
              <span>Secret safety filter</span>
            </div>
          </div>

          <div className={s.coResult}>
            <div className={s.coResultKicker}>MANIFEST V3 · DIRECT REST</div>
            <div className={s.coResultText}>
              Instant summaries via Gemini, OpenAI, or Claude.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* 3. PlayPace — Reference 5 staggered trio of luminous analytics cards */
function PlayPaceCover() {
  return (
    <div className={s.playPace}>
      {/* Left card: Backlog Growth Bars */}
      <div className={`${s.ppCard} ${s.ppCardLeft}`}>
        <div className={s.ppInner}>
          <div className={s.ppBars}>
            <span className={s.ppBar} style={{ height: "42%" }} />
            <span className={s.ppBar} style={{ height: "68%" }} />
            <span className={s.ppBar} style={{ height: "54%" }} />
            <span className={s.ppBar} style={{ height: "86%" }} />
            <span className={s.ppBar} style={{ height: "98%" }} />
          </div>
          <div>
            <div className={s.ppTitle}>Backlog</div>
            <div className={s.ppSub}>Weekly hours</div>
          </div>
        </div>
      </div>

      {/* Center hero card: Completion Donut */}
      <div className={`${s.ppCard} ${s.ppCardCenter}`}>
        <div className={`${s.ppInner} ${s.ppInnerCenter}`}>
          <div className={s.ppDonutWrap}>
            <svg viewBox="0 0 100 100" width="100%" height="100%" fill="none" aria-hidden="true">
              <circle cx="50" cy="50" r="36" stroke="rgba(255,255,255,0.1)" strokeWidth="11" />
              <circle
                cx="50"
                cy="50"
                r="36"
                stroke="var(--pp-violet)"
                strokeWidth="11"
                strokeLinecap="round"
                strokeDasharray="48 226"
                strokeDashoffset="-124"
                transform="rotate(-90 50 50)"
              />
              <circle
                cx="50"
                cy="50"
                r="36"
                stroke="var(--pp-cyan)"
                strokeWidth="11"
                strokeLinecap="round"
                strokeDasharray="118 226"
                transform="rotate(-90 50 50)"
              />
            </svg>
            <span className={`${s.ppDonutVal} ${s.monoTag}`}>74%</span>
          </div>
          <div>
            <div className={s.ppTitle}>PlayPace</div>
            <div className={s.ppSub}>Dynamic timelines</div>
          </div>
        </div>
      </div>

      {/* Right card: Gemini Mood Match */}
      <div className={`${s.ppCard} ${s.ppCardRight}`}>
        <div className={`${s.ppInner} ${s.ppInnerRight}`}>
          <div className={s.ppBars}>
            <span className={s.ppBarV} style={{ height: "34%" }} />
            <span className={s.ppBarV} style={{ height: "48%" }} />
            <span className={s.ppBarV} style={{ height: "62%" }} />
            <span className={s.ppBarV} style={{ height: "78%" }} />
            <span className={s.ppBarV} style={{ height: "96%" }} />
          </div>
          <div>
            <div className={s.ppTitle}>AI Mood</div>
            <div className={s.ppSub}>Gemini picks</div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* 4. OmaJob Tracker — Xoto-inspired 2x3 Swiss brand mosaic with diagonal louvers & bold numerals */
function OmaJobCover() {
  return (
    <div className={s.omaJob}>
      {/* Tile 1: Dark + diagonal vermilion louvers */}
      <div className={`${s.ojTile} ${s.ojDark}`}>
        <div className={s.ojLouvers} />
        <span className={s.ojKicker}>OMARCHY</span>
        <div className={s.ojTitleSm}>
          TRACK
          <br />
          <em>NEXT</em>
        </div>
      </div>

      {/* Tile 2: Luminous gradient + brand + big metric */}
      <div className={`${s.ojTile} ${s.ojLight}`}>
        <div className={s.ojBrandInline}>
          <span className={s.ojMarkDot}>
            <svg viewBox="0 0 16 16" width="68%" height="68%" fill="none" aria-hidden="true">
              <path d="M3.5 8.2L6.6 11.3L12.5 5" stroke="#ffffff" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <span>OmaJob</span>
        </div>
        <div className={`${s.ojBigStat} ${s.monoTag}`}>100%</div>
      </div>

      {/* Tile 3: Dark + rising vertical fluted bars */}
      <div className={`${s.ojTile} ${s.ojDark}`}>
        <div className={s.ojVerticalBars} />
        <span className={s.ojKicker}>STATUS BAR</span>
        <div className={s.ojTitleSm} style={{ textAlign: "center", marginBottom: "5.2cqi" }}>
          LIVE IN
          <br />
          <em>SHELL</em>
        </div>
      </div>

      {/* Tile 4: Optical vertical fluted stripe tile */}
      <div className={`${s.ojTile} ${s.ojOptical}`} aria-hidden="true" />

      {/* Tile 5: Luminous gradient + big QML + Xoto-style chevrons */}
      <div className={`${s.ojTile} ${s.ojLight}`}>
        <div className={`${s.ojBigStat} ${s.monoTag}`} style={{ fontSize: "5.8cqi" }}>
          QML
        </div>
        <svg viewBox="0 0 60 32" width="44%" style={{ position: "absolute", right: "1.6cqi", bottom: "1.4cqi", opacity: 0.45 }} fill="none" aria-hidden="true">
          <path d="M18 4L6 16l12 12M34 4L22 16l12 12M50 4L38 16l12 12" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span className={s.ojKicker}>QUICKSHELL</span>
      </div>

      {/* Tile 6: Dark + diagonal geometric check slash */}
      <div className={`${s.ojTile} ${s.ojDark}`}>
        <span className={s.ojKicker}>LOCAL JSON</span>
        <svg viewBox="0 0 80 54" width="100%" height="66%" fill="none" aria-hidden="true">
          <path d="M6 48L74 6" stroke="var(--oj-a)" strokeWidth="4" strokeOpacity="0.45" />
          <path d="M24 30l11 11 23-24" stroke="var(--oj-a)" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    </div>
  );
}

/* 5. C++ Unit Test Generator — Contentstack-inspired angled editorial brand collage */
function CppTestGenCover() {
  return (
    <div className={s.cppGen}>
      <div className={s.cpWall}>
        {/* Tile 1: Stepped gradient */}
        <div className={s.cpTile}>
          <span className={s.crIndex}>OLLAMA</span>
          <div className={s.cpSteps}>
            <div className={s.cpStepBar} style={{ width: "62%" }} />
            <div className={s.cpStepBar} style={{ width: "86%", opacity: 0.72 }} />
          </div>
          <span className={s.crIndex}>LLaMA 3.1</span>
        </div>

        {/* Tile 2: Hero metrics tile (like Contentstack's 4 / 9.5x / 4.9x) */}
        <div className={s.cpTile} style={{ justifyContent: "flex-end", paddingBottom: "2.2cqi" }}>
          <div className={s.cpHeadline} style={{ fontSize: "3.5cqi" }}>
            C++ Test Gen
          </div>
          <div className={s.cpMetrics}>
            <div>
              <strong>94%</strong>
              <small>gcov</small>
            </div>
            <div>
              <strong>3.1</strong>
              <small>LLaMA</small>
            </div>
            <div>
              <strong>0ms</strong>
              <small>local</small>
            </div>
          </div>
        </div>

        {/* Tile 3: Highlighted editorial chip */}
        <div className={`${s.cpTile} ${s.cpGradIridescent}`}>
          <div className={s.cpHeadline}>
            Auto-fix <span className={s.cpHighlight}>builds</span>
          </div>
          <span className={s.crIndex}>CMAKE · DROGON</span>
        </div>

        {/* Tile 4: Iridescent gradient block */}
        <div className={`${s.cpTile} ${s.cpGradIridescent}`}>
          <span className={s.crIndex}>DOCKER + PG</span>
          <div className={s.cpHeadline}>Isolated suites</div>
        </div>

        {/* Tile 5: Bold statement */}
        <div className={s.cpTile} style={{ justifyContent: "flex-start", paddingTop: "2.6cqi" }}>
          <span className={s.crIndex}>COVERAGE LOOP</span>
          <div className={s.cpHeadline}>
            lcov &amp; <span className={s.cpHighlight}>gcov</span>
          </div>
          <span className={s.crIndex}>ZERO CLOUD API</span>
        </div>

        {/* Tile 6: Accent graphic */}
        <div className={s.cpTile}>
          <span className={s.crIndex}>&lt; C++20 &gt;</span>
          <div className={s.cpSteps}>
            <div className={s.cpStepBar} style={{ width: "92%", background: "linear-gradient(90deg, var(--cp-c), var(--cp-b))" }} />
            <div className={s.cpStepBar} style={{ width: "58%", background: "linear-gradient(90deg, var(--cp-d), var(--cp-a))" }} />
          </div>
        </div>
      </div>
    </div>
  );
}

/* 6. Hue-You — Morgana chromatic reeded glass curtain + fashion editorial tiles */
function HueYouCover() {
  return (
    <div className={s.hueYou}>
      {/* Left tall reeded chromatic glass panel */}
      <div className={s.hyCurtain}>
        <div className={s.hyAurora} />
        <div className={s.flutedGlass} />
        <span className={s.crFoot}>ML · NLP STYLING</span>
        <div className={s.hyLogo}>
          <svg viewBox="0 0 32 32" width="16%" height="16%" style={{ minWidth: "7cqi", minHeight: "7cqi" }} fill="none" aria-hidden="true">
            <rect width="32" height="32" rx="8" fill="rgba(18, 12, 28, 0.72)" stroke="rgba(255,255,255,0.28)" />
            <circle cx="13" cy="14" r="5.5" fill="#f472b6" fillOpacity="0.92" />
            <circle cx="19.5" cy="18" r="5.5" fill="#38bdf8" fillOpacity="0.92" />
          </svg>
          <span className={s.hyWordmark}>Hue-You</span>
        </div>
        <span className={s.crFoot}>FLASK · SCIKIT-LEARN</span>
      </div>

      {/* Right stacked editorial tiles */}
      <div className={s.hyRight}>
        <div className={s.hyTile}>
          <span className={s.crIndex}>[ PALETTE ]</span>
          <div className={s.crStagger} style={{ fontSize: "3.5cqi" }}>
            <span>Color</span>
            <span style={{ color: "var(--hy-b)" }}>Silhouette</span>
            <span style={{ borderColor: "color-mix(in srgb, var(--hy-a) 55%, transparent)", background: "color-mix(in srgb, var(--hy-a) 16%, transparent)" }}>
              [ NLP ]
            </span>
          </div>
        </div>
        <div className={s.hyTile}>
          <span className={s.crIndex}>HARMONY VECTOR</span>
          <div className={s.hySwatchStrip}>
            <span className={s.hySwatch} style={{ background: "var(--hy-a)" }} />
            <span className={s.hySwatch} style={{ background: "var(--hy-b)" }} />
            <span className={s.hySwatch} style={{ background: "var(--hy-c)" }} />
            <span className={s.hySwatch} style={{ background: "#f4ede4" }} />
          </div>
        </div>
      </div>
    </div>
  );
}

/* 7. Java LAN File Sharer — Xoto-inspired teal-mint 2x2 Swiss telemetry mosaic */
function LanSharerCover() {
  return (
    <div className={s.lanSharer}>
      <div className={`${s.lnTile} ${s.lnDark}`}>
        <div className={s.lnLouvers} />
        <span className={s.ojKicker}>TCP · UDP</span>
        <div className={s.ojTitleSm} style={{ fontSize: "3.6cqi" }}>
          ZERO
          <br />
          <em style={{ color: "var(--ln-a)" }}>CONFIG</em>
        </div>
      </div>
      <div className={`${s.lnTile} ${s.lnLight}`}>
        <span className={s.ojKicker}>DIRECT SOCKET</span>
        <div className={`${s.ojBigStat} ${s.monoTag}`} style={{ fontSize: "8.2cqi" }}>
          P2P
        </div>
      </div>
      <div className={`${s.lnTile} ${s.lnDark}`} style={{ padding: 0 }}>
        <div className={s.lnRibs} />
      </div>
      <div className={`${s.lnTile} ${s.lnDark}`}>
        <span className={s.ojKicker}>LOCAL MESH</span>
        <svg viewBox="0 0 96 42" width="100%" height="58%" fill="none" aria-hidden="true">
          <path d="M18 21L74 10M18 21L74 32" stroke="var(--ln-a)" strokeWidth="2.4" />
          <circle cx="18" cy="21" r="6" fill="var(--ln-a)" />
          <circle cx="74" cy="10" r="5" fill="#ecfdf9" />
          <circle cx="74" cy="32" r="5" fill="#ecfdf9" />
        </svg>
      </div>
    </div>
  );
}

/* 8. HowLongToBeat API — Reference 5 framed dark chronometer analytics showcase */
function HowLongToBeatCover() {
  return (
    <div className={s.hltb}>
      <div className={s.hlFrame}>
        <div className={s.hlInner}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "1.6cqi" }}>
            <div className={s.ppDonutWrap} style={{ width: "24cqi", height: "24cqi" }}>
              <svg viewBox="0 0 100 100" width="100%" height="100%" fill="none" aria-hidden="true">
                <circle cx="50" cy="50" r="38" stroke="rgba(255,255,255,0.1)" strokeWidth="9" />
                <circle
                  cx="50"
                  cy="50"
                  r="38"
                  stroke="var(--hl-a)"
                  strokeWidth="9"
                  strokeLinecap="round"
                  strokeDasharray="164 240"
                  transform="rotate(-90 50 50)"
                />
                <circle cx="50" cy="50" r="27" stroke="rgba(255,255,255,0.16)" strokeWidth="1" strokeDasharray="2 5" />
              </svg>
              <span className={`${s.ppDonutVal} ${s.monoTag}`} style={{ fontSize: "5.2cqi" }}>
                42h
              </span>
            </div>
            <span className={s.crIndex}>[ REST · JSON ]</span>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "2.2cqi" }}>
            <div>
              <div className={s.ppTitle} style={{ textAlign: "left", fontSize: "4.1cqi" }}>
                HowLongToBeat
              </div>
              <div className={s.ppSub} style={{ textAlign: "left", fontSize: "2.3cqi" }}>
                Playtime telemetry API
              </div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "1.6cqi" }}>
              {[
                { label: "Main", pct: "48%", bg: "var(--hl-a)" },
                { label: "Extras", pct: "72%", bg: "var(--hl-b)" },
                { label: "100%", pct: "96%", bg: "#e2eeff" },
              ].map((row) => (
                <div key={row.label} style={{ display: "flex", flexDirection: "column", gap: "0.7cqi" }}>
                  <span className={s.crIndex} style={{ fontSize: "2cqi" }}>
                    {row.label}
                  </span>
                  <div style={{ height: "2cqi", borderRadius: "99px", background: "rgba(255,255,255,0.1)", overflow: "hidden" }}>
                    <div style={{ width: row.pct, height: "100%", borderRadius: "99px", background: row.bg }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const COVERS: Record<string, () => ReactNode> = {
  "code-review-ai": CodeReviewCover,
  clipowl: ClipOwlCover,
  playpace: PlayPaceCover,
  "omajob-tracker": OmaJobCover,
  "cpp-test-gen": CppTestGenCover,
  "hue-you": HueYouCover,
  "lan-sharer": LanSharerCover,
  howlongtobeat: HowLongToBeatCover,
};

export default function ProjectCover({ slug, name }: { slug: string; name?: string }) {
  const Cover = COVERS[slug];
  return (
    <span className={s.cover} data-cover={slug} role="img" aria-label={name ? `${name} cover` : undefined}>
      {Cover ? Cover() : null}
      <span className={s.blueprintGrid} aria-hidden="true" />
    </span>
  );
}
