"use client";

import type { ReactNode } from "react";
import s from "./ProjectCover.module.css";

function CodeReviewScene() {
  return (
    <svg className={s.scene} viewBox="0 0 320 200" fill="none" aria-hidden="true">
      {/* Main terminal frame */}
      <g className={`${s.floatPrimary} ${s.softShadow}`}>
        <rect x="44" y="28" width="232" height="144" rx="10" fill="var(--c-card)" stroke="var(--c-border-strong)" strokeWidth="1" />
        {/* Window chrome */}
        <path d="M44 38a10 10 0 0 1 10-10h212a10 10 0 0 1 10 10v14H44V38Z" fill="var(--c-card-2)" />
        <line x1="44" y1="52" x2="276" y2="52" stroke="var(--c-border)" strokeWidth="1" />
        <circle cx="58" cy="40" r="2.5" fill="var(--c-muted)" opacity="0.55" />
        <circle cx="67" cy="40" r="2.5" fill="var(--c-muted)" opacity="0.55" />
        <circle cx="76" cy="40" r="2.5" fill="var(--c-muted)" opacity="0.55" />

        {/* Multi-LLM orchestration badges in header */}
        <g>
          <rect x="184" y="34" width="24" height="12" rx="6" fill="var(--c-sky-soft)" />
          <circle cx="190" cy="40" r="2" fill="var(--c-sky)" />
          <rect x="195" y="38.75" width="9" height="2.5" rx="1.25" fill="var(--c-sky)" opacity="0.85" />

          <rect x="212" y="34" width="24" height="12" rx="6" fill="var(--c-green-soft)" />
          <circle cx="218" cy="40" r="2" fill="var(--c-green)" />
          <rect x="223" y="38.75" width="9" height="2.5" rx="1.25" fill="var(--c-green)" opacity="0.85" />

          <rect x="240" y="34" width="24" height="12" rx="6" fill="var(--c-accent-soft)" />
          <circle cx="246" cy="40" r="2" fill="var(--c-accent)" />
          <rect x="251" y="38.75" width="9" height="2.5" rx="1.25" fill="var(--c-accent)" opacity="0.85" />
        </g>

        {/* Prompt line */}
        <path d="M58 67l5 4-5 4" stroke="var(--c-green)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        <text x="69" y="74" fill="var(--c-ink)" fontSize="8.5" fontWeight="500" className={s.mono}>
          review ./src --multi
        </text>
        <rect x="176" y="66.5" width="4.5" height="9.5" rx="1" fill="var(--c-sky)" className={s.blinkCursor} />

        {/* Subtle animated scan band across audit rows */}
        <g className={s.scanLine}>
          <rect x="54" y="84" width="212" height="17" rx="4.5" fill="var(--c-sky-soft)" opacity="0.55" />
          <line x1="54" y1="84" x2="266" y2="84" stroke="var(--c-sky)" strokeOpacity="0.4" strokeWidth="1" />
        </g>

        {/* Rich-style audit table rows */}
        {/* Row 1: pass */}
        <path d="M60 93l2.2 2.2 4.3-4.6" stroke="var(--c-green)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="74" y="90.5" width="54" height="4.5" rx="2.25" fill="var(--c-ink)" opacity="0.72" />
        <rect x="136" y="90.5" width="76" height="4.5" rx="2.25" fill="var(--c-muted)" opacity="0.4" />
        <rect x="234" y="88.5" width="26" height="8.5" rx="4.25" fill="var(--c-green-soft)" />
        <rect x="240" y="91.5" width="14" height="2.5" rx="1.25" fill="var(--c-green)" />

        {/* Row 2: pass */}
        <path d="M60 112l2.2 2.2 4.3-4.6" stroke="var(--c-green)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="74" y="109.5" width="44" height="4.5" rx="2.25" fill="var(--c-ink)" opacity="0.72" />
        <rect x="126" y="109.5" width="90" height="4.5" rx="2.25" fill="var(--c-muted)" opacity="0.4" />
        <rect x="234" y="107.5" width="26" height="8.5" rx="4.25" fill="var(--c-green-soft)" />
        <rect x="240" y="110.5" width="14" height="2.5" rx="1.25" fill="var(--c-green)" />

        {/* Row 3: highlighted security finding */}
        <rect x="54" y="123" width="212" height="19" rx="5" fill="var(--c-amber-soft)" stroke="var(--c-amber)" strokeOpacity="0.35" strokeWidth="0.9" />
        <rect x="58" y="127" width="2.2" height="11" rx="1.1" fill="var(--c-amber)" />
        <rect x="68" y="130.25" width="66" height="4.5" rx="2.25" fill="var(--c-ink)" opacity="0.85" />
        <rect x="142" y="130.25" width="62" height="4.5" rx="2.25" fill="var(--c-ink-soft)" opacity="0.5" />
        <rect x="228" y="128" width="32" height="9" rx="4.5" fill="var(--c-amber)" opacity="0.22" />
        <rect x="234" y="131.25" width="20" height="2.5" rx="1.25" fill="var(--c-amber)" />

        {/* Footer status line */}
        <rect x="58" y="152" width="38" height="3.5" rx="1.75" fill="var(--c-muted)" opacity="0.45" />
        <rect x="104" y="152" width="26" height="3.5" rx="1.75" fill="var(--c-muted)" opacity="0.32" />
        <text x="225" y="156.5" fill="var(--c-muted)" fontSize="7" className={s.mono}>
          3 LLMs · ok
        </text>
      </g>
    </svg>
  );
}

function ClipOwlScene() {
  return (
    <svg className={s.scene} viewBox="0 0 320 200" fill="none" aria-hidden="true">
      {/* Back browser article card */}
      <g className={`${s.floatPrimary} ${s.softShadow}`}>
        <rect x="42" y="24" width="174" height="130" rx="10" fill="var(--c-card)" stroke="var(--c-border-strong)" strokeWidth="1" />
        {/* Browser top bar */}
        <line x1="42" y1="42" x2="216" y2="42" stroke="var(--c-border)" strokeWidth="1" />
        <circle cx="54" cy="33" r="2.2" fill="var(--c-muted)" opacity="0.5" />
        <circle cx="62" cy="33" r="2.2" fill="var(--c-muted)" opacity="0.5" />
        <rect x="74" y="30" width="84" height="6" rx="3" fill="var(--c-faint)" />

        {/* Article skeleton lines */}
        <rect x="56" y="54" width="82" height="6" rx="3" fill="var(--c-ink)" opacity="0.72" />
        <rect x="56" y="67" width="140" height="4" rx="2" fill="var(--c-muted)" opacity="0.35" />
        <rect x="56" y="75" width="124" height="4" rx="2" fill="var(--c-muted)" opacity="0.35" />

        {/* Highlighted passage band */}
        <g className={s.highlightSweep}>
          <rect x="54" y="86" width="144" height="27" rx="5" fill="var(--c-sky-soft)" />
          <rect x="54" y="86" width="2.5" height="27" rx="1.25" fill="var(--c-sky)" />
          <rect x="63" y="92" width="124" height="4" rx="2" fill="var(--c-sky)" opacity="0.6" />
          <rect x="63" y="100" width="108" height="4" rx="2" fill="var(--c-sky)" opacity="0.45" />
        </g>

        <rect x="56" y="122" width="132" height="4" rx="2" fill="var(--c-muted)" opacity="0.32" />
        <rect x="56" y="130" width="94" height="4" rx="2" fill="var(--c-muted)" opacity="0.28" />
      </g>

      {/* Overlapping ClipOwl summary popover */}
      <g className={`${s.floatSecondary} ${s.softShadow}`}>
        <rect x="134" y="76" width="146" height="100" rx="10" fill="var(--c-card)" stroke="var(--c-sky)" strokeOpacity="0.42" strokeWidth="1.1" />

        {/* Owl brand badge */}
        <rect x="146" y="87" width="22" height="22" rx="6" fill="var(--c-sky)" />
        <circle cx="153.5" cy="97.5" r="2.8" stroke="#ffffff" strokeWidth="1.4" />
        <circle cx="160.5" cy="97.5" r="2.8" stroke="#ffffff" strokeWidth="1.4" />
        <circle cx="153.5" cy="97.5" r="0.9" fill="#ffffff" />
        <circle cx="160.5" cy="97.5" r="0.9" fill="#ffffff" />
        <path d="M155.8 101.2L157 103.3l1.2-2.1" fill="#fbbf24" />

        {/* Title & BYOK privacy shield */}
        <rect x="175" y="92" width="52" height="4.5" rx="2.25" fill="var(--c-ink)" opacity="0.82" />
        <rect x="175" y="100" width="34" height="3.2" rx="1.6" fill="var(--c-muted)" opacity="0.55" />
        <path
          d="M259 90.5l6 2.2v4.8c0 3.7-2.6 6.4-6 7.5-3.4-1.1-6-3.8-6-7.5v-4.8l6-2.2Z"
          stroke="var(--c-sky)"
          strokeWidth="1.2"
          fill="var(--c-sky-soft)"
        />

        <line x1="146" y1="117" x2="268" y2="117" stroke="var(--c-border)" strokeWidth="1" />

        {/* Condensed summary bullets */}
        <circle cx="150" cy="129" r="2.2" fill="var(--c-sky)" />
        <rect x="158" y="127" width="104" height="4" rx="2" fill="var(--c-ink)" opacity="0.72" />
        <rect x="158" y="134" width="76" height="3" rx="1.5" fill="var(--c-muted)" opacity="0.4" />

        <circle cx="150" cy="146" r="2.2" fill="var(--c-sky)" />
        <rect x="158" y="144" width="92" height="4" rx="2" fill="var(--c-ink)" opacity="0.72" />

        <circle cx="150" cy="160" r="2.2" fill="var(--c-sky)" />
        <rect x="158" y="158" width="100" height="4" rx="2" fill="var(--c-ink)" opacity="0.65" />
      </g>
    </svg>
  );
}

function PlayPaceScene() {
  return (
    <svg className={s.scene} viewBox="0 0 320 200" fill="none" aria-hidden="true">
      {/* Main pacing card */}
      <g className={`${s.floatPrimary} ${s.softShadow}`}>
        <rect x="38" y="30" width="206" height="132" rx="11" fill="var(--c-card)" stroke="var(--c-border-strong)" strokeWidth="1" />
        <line x1="38" y1="50" x2="244" y2="50" stroke="var(--c-border)" strokeWidth="1" />
        <circle cx="52" cy="40" r="2.2" fill="var(--c-muted)" opacity="0.5" />
        <circle cx="60" cy="40" r="2.2" fill="var(--c-muted)" opacity="0.5" />
        <circle cx="68" cy="40" r="2.2" fill="var(--c-muted)" opacity="0.5" />
        <text x="190" y="42.5" fill="var(--c-muted)" fontSize="7" className={s.mono}>
          8h / wk
        </text>

        {/* Left: Precision circular completion ring + play mark */}
        <g transform="translate(96, 106)">
          <circle cx="0" cy="0" r="39" stroke="var(--c-border)" strokeWidth="1" strokeDasharray="1.5 5.5" />
          <circle cx="0" cy="0" r="31" stroke="var(--c-faint)" strokeWidth="6" />
          {/* Secondary violet arc */}
          <circle
            cx="0"
            cy="0"
            r="31"
            stroke="var(--c-violet)"
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray="40 195"
            strokeDashoffset="-105"
            transform="rotate(-90)"
          />
          {/* Primary sky completion arc */}
          <circle
            cx="0"
            cy="0"
            r="31"
            stroke="var(--c-sky)"
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray="195"
            strokeDashoffset="68"
            transform="rotate(-90)"
            className={s.paceArc}
          />
          {/* Inner play badge */}
          <circle cx="0" cy="0" r="20" fill="var(--c-card-2)" stroke="var(--c-border)" strokeWidth="1" />
          <path
            d="M-5 -8.5l14 8.5-14 8.5V-8.5Z"
            fill="var(--c-sky)"
            className={s.playMark}
          />
        </g>

        {/* Right: Backlog completion timelines */}
        <g transform="translate(148, 70)">
          <rect x="0" y="0" width="50" height="4" rx="2" fill="var(--c-ink)" opacity="0.78" />
          <rect x="0" y="8" width="80" height="5" rx="2.5" fill="var(--c-faint)" />
          <rect x="0" y="8" width="64" height="5" rx="2.5" fill="var(--c-sky)" />

          <rect x="0" y="25" width="40" height="4" rx="2" fill="var(--c-ink)" opacity="0.68" />
          <rect x="0" y="33" width="80" height="5" rx="2.5" fill="var(--c-faint)" />
          <rect x="0" y="33" width="44" height="5" rx="2.5" fill="var(--c-violet)" />

          <rect x="0" y="50" width="56" height="4" rx="2" fill="var(--c-ink)" opacity="0.58" />
          <rect x="0" y="58" width="80" height="5" rx="2.5" fill="var(--c-faint)" />
          <rect x="0" y="58" width="26" height="5" rx="2.5" fill="var(--c-cyan)" />
        </g>
      </g>

      {/* Overlapping weekly hours / AI mood sparkline card */}
      <g className={`${s.floatSecondary} ${s.softShadow}`}>
        <rect x="184" y="114" width="102" height="60" rx="9" fill="var(--c-card)" stroke="var(--c-border-strong)" strokeWidth="1" />
        {/* Gemini 4-point sparkle */}
        <path
          d="M198 122c.3 3 1.7 4.4 4.7 4.7-3 .3-4.4 1.7-4.7 4.7-.3-3-1.7-4.4-4.7-4.7 3-.3 4.4-1.7 4.7-4.7Z"
          fill="var(--c-sky)"
        />
        <rect x="208" y="124.5" width="44" height="3.8" rx="1.9" fill="var(--c-ink)" opacity="0.72" />

        {/* 7-day pacing equalizer bars */}
        <g transform="translate(195, 138)">
          <rect x="0" y="14" width="8" height="12" rx="2.5" fill="var(--c-faint)" />
          <rect x="12" y="9" width="8" height="17" rx="2.5" fill="var(--c-border-strong)" />
          <rect x="24" y="12" width="8" height="14" rx="2.5" fill="var(--c-faint)" />
          <rect x="36" y="3" width="8" height="23" rx="2.5" fill="var(--c-sky)" className={s.eqBar1} />
          <rect x="48" y="6" width="8" height="20" rx="2.5" fill="var(--c-cyan)" className={s.eqBar2} />
          <rect x="60" y="0" width="8" height="26" rx="2.5" fill="var(--c-violet)" className={s.eqBar3} />
          <rect x="72" y="10" width="8" height="16" rx="2.5" fill="var(--c-border-strong)" />
        </g>
      </g>
    </svg>
  );
}

function OmaJobScene() {
  return (
    <svg className={s.scene} viewBox="0 0 320 200" fill="none" aria-hidden="true">
      {/* Omarchy status bar strip across top */}
      <g className={`${s.floatPrimary} ${s.softShadow}`}>
        <rect x="36" y="24" width="248" height="22" rx="7" fill="var(--c-card)" stroke="var(--c-border-strong)" strokeWidth="1" />
        {/* Workspace indicators */}
        <rect x="46" y="32.5" width="14" height="5" rx="2.5" fill="var(--c-ink)" opacity="0.82" />
        <circle cx="66" cy="35" r="2" fill="var(--c-muted)" opacity="0.45" />
        <circle cx="74" cy="35" r="2" fill="var(--c-muted)" opacity="0.45" />
        {/* Center clock pill */}
        <rect x="144" y="32.5" width="32" height="5" rx="2.5" fill="var(--c-faint)" />
        {/* Active OmaJob status bar pill */}
        <rect x="244" y="28.5" width="32" height="13" rx="4.5" fill="var(--c-accent-soft)" stroke="var(--c-accent)" strokeOpacity="0.45" strokeWidth="0.9" />
        <rect x="247.5" y="31" width="8" height="8" rx="2.2" fill="var(--c-accent)" />
        <path d="M249.5 35l1.4 1.4 2.8-2.8" stroke="#ffffff" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
        <text x="259" y="37.5" fill="var(--c-accent)" fontSize="6.5" fontWeight="600" className={s.mono}>
          12
        </text>
      </g>

      {/* Left quick pipeline summary tile */}
      <g className={`${s.floatPrimary} ${s.softShadow}`}>
        <rect x="36" y="58" width="76" height="114" rx="9" fill="var(--c-card)" stroke="var(--c-border-strong)" strokeWidth="1" />
        <g transform="translate(74, 94)">
          <circle cx="0" cy="0" r="20" stroke="var(--c-faint)" strokeWidth="4.5" />
          <circle
            cx="0"
            cy="0"
            r="20"
            stroke="var(--c-green)"
            strokeWidth="4.5"
            strokeLinecap="round"
            strokeDasharray="34 126"
            strokeDashoffset="-68"
            transform="rotate(-90)"
          />
          <circle
            cx="0"
            cy="0"
            r="20"
            stroke="var(--c-accent)"
            strokeWidth="4.5"
            strokeLinecap="round"
            strokeDasharray="62 126"
            transform="rotate(-90)"
          />
          <path d="M-4.5 0.5l3 3 6-6.2" stroke="var(--c-ink)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </g>
        {/* Tiny status counters */}
        <circle cx="48" cy="132" r="2.2" fill="var(--c-accent)" />
        <rect x="55" y="130.25" width="44" height="3.5" rx="1.75" fill="var(--c-muted)" opacity="0.45" />
        <circle cx="48" cy="144" r="2.2" fill="var(--c-green)" />
        <rect x="55" y="142.25" width="34" height="3.5" rx="1.75" fill="var(--c-muted)" opacity="0.45" />
        <circle cx="48" cy="156" r="2.2" fill="var(--c-amber)" />
        <rect x="55" y="154.25" width="38" height="3.5" rx="1.75" fill="var(--c-muted)" opacity="0.45" />
      </g>

      {/* Main anchored job tracker popover */}
      <g className={`${s.floatSecondary} ${s.softShadow}`}>
        <rect x="122" y="56" width="162" height="118" rx="10" fill="var(--c-card)" stroke="var(--c-border-strong)" strokeWidth="1" />

        {/* Popover header */}
        <rect x="132" y="65" width="16" height="16" rx="4.5" fill="var(--c-accent)" />
        <rect x="136" y="69" width="8" height="8" rx="1.8" stroke="#ffffff" strokeWidth="1.2" />
        <path d="M138.2 73l1.3 1.3 2.5-2.6" stroke="#ffffff" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="154" y="68.5" width="54" height="4.2" rx="2.1" fill="var(--c-ink)" opacity="0.82" />
        <rect x="154" y="75.5" width="34" height="3" rx="1.5" fill="var(--c-muted)" opacity="0.5" />
        {/* Add button */}
        <rect x="260" y="66" width="14" height="14" rx="4" fill="var(--c-accent-soft)" />
        <path d="M267 69.5v7M263.5 73h7" stroke="var(--c-accent)" strokeWidth="1.4" strokeLinecap="round" />

        <line x1="132" y1="88" x2="274" y2="88" stroke="var(--c-border)" strokeWidth="1" />

        {/* Row 1: Interviewing */}
        <rect x="132" y="94" width="142" height="22" rx="5.5" fill="var(--c-card-2)" stroke="var(--c-border)" strokeWidth="0.8" />
        <rect x="140" y="100.5" width="58" height="3.8" rx="1.9" fill="var(--c-ink)" opacity="0.78" />
        <rect x="140" y="107.5" width="38" height="2.8" rx="1.4" fill="var(--c-muted)" opacity="0.55" />
        <rect x="228" y="99.5" width="39" height="11" rx="5.5" fill="var(--c-green-soft)" />
        <circle cx="235" cy="105" r="2.2" fill="var(--c-green)" />
        <circle cx="235" cy="105" r="2.2" fill="var(--c-green)" className={s.pulseDot} />
        <rect x="241" y="103.75" width="20" height="2.5" rx="1.25" fill="var(--c-green)" opacity="0.85" />

        {/* Row 2: Applied */}
        <rect x="132" y="121" width="142" height="22" rx="5.5" fill="var(--c-card-2)" stroke="var(--c-border)" strokeWidth="0.8" />
        <rect x="140" y="127.5" width="66" height="3.8" rx="1.9" fill="var(--c-ink)" opacity="0.76" />
        <rect x="140" y="134.5" width="44" height="2.8" rx="1.4" fill="var(--c-muted)" opacity="0.55" />
        <rect x="228" y="126.5" width="39" height="11" rx="5.5" fill="var(--c-accent-soft)" />
        <circle cx="235" cy="132" r="2.2" fill="var(--c-accent)" />
        <rect x="241" y="130.75" width="20" height="2.5" rx="1.25" fill="var(--c-accent)" opacity="0.85" />

        {/* Row 3: Follow-up */}
        <rect x="132" y="148" width="142" height="19" rx="5.5" fill="var(--c-card-2)" stroke="var(--c-border)" strokeWidth="0.8" />
        <rect x="140" y="155.5" width="52" height="3.8" rx="1.9" fill="var(--c-ink)" opacity="0.65" />
        <rect x="228" y="152" width="39" height="11" rx="5.5" fill="var(--c-amber-soft)" />
        <circle cx="235" cy="157.5" r="2.2" fill="var(--c-amber)" />
        <rect x="241" y="156.25" width="20" height="2.5" rx="1.25" fill="var(--c-amber)" opacity="0.85" />
      </g>
    </svg>
  );
}

function CppTestGenScene() {
  return (
    <svg className={s.scene} viewBox="0 0 320 200" fill="none" aria-hidden="true">
      {/* Left: C++ source & LLaMA 3.1 generator card */}
      <g className={`${s.floatPrimary} ${s.softShadow}`}>
        <rect x="34" y="32" width="166" height="122" rx="10" fill="var(--c-card)" stroke="var(--c-border-strong)" strokeWidth="1" />
        <line x1="34" y1="52" x2="200" y2="52" stroke="var(--c-border)" strokeWidth="1" />
        <text x="46" y="44.5" fill="var(--c-sky)" fontSize="7.5" fontWeight="600" className={s.mono}>
          &lt;&gt; handler.cpp
        </text>
        <text x="150" y="44.5" fill="var(--c-muted)" fontSize="6.5" className={s.mono}>
          llama3.1
        </text>

        {/* Abstract C++ code structure with crisp cyan angle brackets */}
        <rect x="46" y="63" width="30" height="4" rx="2" fill="var(--c-sky)" opacity="0.85" />
        <rect x="81" y="63" width="54" height="4" rx="2" fill="var(--c-ink)" opacity="0.65" />

        <rect x="54" y="76" width="22" height="4" rx="2" fill="var(--c-muted)" opacity="0.45" />
        <rect x="81" y="76" width="36" height="4" rx="2" fill="var(--c-cyan)" opacity="0.9" />
        <path d="M124 75.5l-2.5 2.5 2.5 2.5M129 75.5l2.5 2.5-2.5 2.5" stroke="var(--c-sky)" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />

        <rect x="62" y="89" width="62" height="4" rx="2" fill="var(--c-ink)" opacity="0.55" />
        <rect x="130" y="89" width="26" height="4" rx="2" fill="var(--c-accent)" opacity="0.85" />

        <rect x="62" y="102" width="46" height="4" rx="2" fill="var(--c-muted)" opacity="0.4" />
        <rect x="114" y="102" width="38" height="4" rx="2" fill="var(--c-sky)" opacity="0.7" />

        <rect x="54" y="115" width="70" height="4" rx="2" fill="var(--c-ink)" opacity="0.5" />
        <rect x="46" y="128" width="34" height="4" rx="2" fill="var(--c-muted)" opacity="0.38" />
        <rect x="86" y="128" width="28" height="4" rx="2" fill="var(--c-cyan)" opacity="0.7" />
      </g>

      {/* Animated data-flow pipeline spline connecting C++ to Coverage */}
      <path
        d="M150 104 C 176 104, 174 134, 198 134"
        stroke="var(--c-sky)"
        strokeWidth="1.5"
        strokeDasharray="4 4"
        className={s.flowDash}
      />

      {/* Right overlapping coverage & passing test suite card */}
      <g className={`${s.floatSecondary} ${s.softShadow}`}>
        <rect x="172" y="92" width="114" height="78" rx="10" fill="var(--c-card)" stroke="var(--c-border-strong)" strokeWidth="1" />
        {/* Coverage ring */}
        <g transform="translate(206, 131)">
          <circle cx="0" cy="0" r="20" stroke="var(--c-faint)" strokeWidth="5" />
          <circle
            cx="0"
            cy="0"
            r="20"
            stroke="var(--c-accent)"
            strokeWidth="5"
            strokeLinecap="round"
            strokeDasharray="34 126"
            strokeDashoffset="-76"
            transform="rotate(-90)"
          />
          <circle
            cx="0"
            cy="0"
            r="20"
            stroke="var(--c-sky)"
            strokeWidth="5"
            strokeLinecap="round"
            strokeDasharray="72 126"
            transform="rotate(-90)"
          />
          <text x="0" y="3" textAnchor="middle" fill="var(--c-ink)" fontSize="8" fontWeight="600" className={s.mono}>
            94%
          </text>
        </g>

        {/* Passing test checkmarks */}
        <g transform="translate(238, 108)">
          {[0, 13, 26, 39].map((y, idx) => (
            <g key={y} transform={`translate(0, ${y})`}>
              <path d="M0 3.5l2 2 4-4.2" stroke="var(--c-green)" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
              <rect x="10" y="1.75" width={idx % 2 === 0 ? 28 : 22} height="3.2" rx="1.6" fill="var(--c-ink)" opacity="0.62" />
            </g>
          ))}
        </g>
      </g>
    </svg>
  );
}

function HueYouScene() {
  return (
    <svg className={s.scene} viewBox="0 0 320 200" fill="none" aria-hidden="true">
      {/* Subtle architectural alignment hairlines */}
      <g stroke="var(--c-border)" strokeWidth="0.9" opacity="0.85">
        <line x1="160" y1="18" x2="160" y2="182" />
        <line x1="68" y1="100" x2="252" y2="100" />
        <line x1="108" y1="42" x2="108" y2="158" strokeDasharray="2 4" />
        <line x1="212" y1="42" x2="212" y2="158" strokeDasharray="2 4" />
      </g>

      {/* Modular fashion swatch cards */}
      <g className={`${s.floatPrimary} ${s.softShadow}`}>
        <rect x="92" y="36" width="44" height="58" rx="6" fill="var(--c-card)" stroke="var(--c-border-strong)" strokeWidth="1" />
        <rect x="142" y="28" width="38" height="46" rx="6" fill="var(--c-card-2)" stroke="var(--c-border-strong)" strokeWidth="1" />
        <rect x="186" y="42" width="42" height="54" rx="6" fill="var(--c-card)" stroke="var(--c-border-strong)" strokeWidth="1" />
        <rect x="86" y="104" width="46" height="56" rx="6" fill="var(--c-card-2)" stroke="var(--c-border-strong)" strokeWidth="1" />
        <rect x="138" y="84" width="44" height="62" rx="6" fill="var(--c-card)" stroke="var(--c-border-strong)" strokeWidth="1" />
        <rect x="188" y="106" width="44" height="58" rx="6" fill="var(--c-card)" stroke="var(--c-border-strong)" strokeWidth="1" />

        {/* Subtle Pantone swatch metadata bars on tiles */}
        <rect x="99" y="82" width="22" height="3" rx="1.5" fill="var(--c-muted)" opacity="0.5" />
        <rect x="193" y="152" width="24" height="3" rx="1.5" fill="var(--c-muted)" opacity="0.5" />
        <rect x="145" y="135" width="24" height="3" rx="1.5" fill="var(--c-muted)" opacity="0.45" />
      </g>

      {/* Floating translucent chromatic color-harmony lenses */}
      <g className={s.lensA}>
        <circle cx="128" cy="74" r="24" fill="var(--c-violet)" fillOpacity="0.48" stroke="var(--c-violet)" strokeOpacity="0.7" strokeWidth="1.1" />
        <circle cx="128" cy="74" r="15" stroke="#ffffff" strokeOpacity="0.28" strokeWidth="0.9" />
      </g>
      <g className={s.lensB}>
        <circle cx="192" cy="76" r="23" fill="var(--c-rose)" fillOpacity="0.44" stroke="var(--c-rose)" strokeOpacity="0.7" strokeWidth="1.1" />
        <circle cx="192" cy="76" r="14" stroke="#ffffff" strokeOpacity="0.28" strokeWidth="0.9" />
      </g>
      <g className={s.lensC}>
        <circle cx="182" cy="126" r="24" fill="var(--c-sky)" fillOpacity="0.46" stroke="var(--c-sky)" strokeOpacity="0.75" strokeWidth="1.1" />
        <circle cx="182" cy="126" r="15" stroke="#ffffff" strokeOpacity="0.28" strokeWidth="0.9" />
      </g>
      <g className={s.lensA}>
        <circle cx="124" cy="130" r="19" fill="var(--c-accent)" fillOpacity="0.38" stroke="var(--c-accent)" strokeOpacity="0.65" strokeWidth="1.1" />
      </g>
    </svg>
  );
}

function LanSharerScene() {
  return (
    <svg className={s.scene} viewBox="0 0 320 200" fill="none" aria-hidden="true">
      {/* Concentric UDP broadcast discovery radar rings */}
      <g transform="translate(160, 100)">
        <circle cx="0" cy="0" r="32" stroke="var(--c-border)" strokeWidth="1" />
        <circle cx="0" cy="0" r="56" stroke="var(--c-border)" strokeWidth="1" strokeDasharray="3 4" />
        <circle cx="0" cy="0" r="80" stroke="var(--c-border)" strokeWidth="0.8" opacity="0.6" />
        <circle cx="0" cy="0" r="52" stroke="var(--c-teal)" strokeWidth="1.2" className={s.radarRing1} />
        <circle cx="0" cy="0" r="52" stroke="var(--c-sky)" strokeWidth="1" className={s.radarRing2} />
      </g>

      {/* Peer TCP connection paths */}
      <path d="M96 100 L160 100 L224 68" stroke="var(--c-teal)" strokeWidth="1.4" strokeDasharray="4 3" className={s.flowDash} />
      <path d="M160 100 L224 132" stroke="var(--c-sky)" strokeWidth="1.4" strokeDasharray="4 3" className={s.flowDash} />

      {/* Peer node cards */}
      <g className={`${s.floatPrimary} ${s.softShadow}`}>
        {/* Left sender node */}
        <rect x="58" y="80" width="44" height="40" rx="8" fill="var(--c-card)" stroke="var(--c-border-strong)" strokeWidth="1" />
        <circle cx="70" cy="92" r="2.5" fill="var(--c-teal)" />
        <rect x="66" y="103" width="26" height="4" rx="2" fill="var(--c-ink)" opacity="0.65" />
        <rect x="66" y="110" width="18" height="3" rx="1.5" fill="var(--c-muted)" opacity="0.45" />

        {/* Right top receiver node */}
        <rect x="218" y="48" width="44" height="40" rx="8" fill="var(--c-card)" stroke="var(--c-border-strong)" strokeWidth="1" />
        <circle cx="230" cy="60" r="2.5" fill="var(--c-teal)" />
        <rect x="226" y="71" width="26" height="4" rx="2" fill="var(--c-ink)" opacity="0.65" />
        <rect x="226" y="78" width="16" height="3" rx="1.5" fill="var(--c-muted)" opacity="0.45" />

        {/* Right bottom receiver node */}
        <rect x="218" y="112" width="44" height="40" rx="8" fill="var(--c-card)" stroke="var(--c-border-strong)" strokeWidth="1" />
        <circle cx="230" cy="124" r="2.5" fill="var(--c-sky)" />
        <rect x="226" y="135" width="26" height="4" rx="2" fill="var(--c-ink)" opacity="0.65" />
        <rect x="226" y="142" width="20" height="3" rx="1.5" fill="var(--c-muted)" opacity="0.45" />
      </g>

      {/* Central file-transfer progress pill */}
      <g className={`${s.floatSecondary} ${s.softShadow}`}>
        <rect x="132" y="85" width="56" height="30" rx="15" fill="var(--c-card)" stroke="var(--c-teal)" strokeOpacity="0.55" strokeWidth="1.1" />
        <path d="M144 95h6l3 3v7h-9v-10Z" stroke="var(--c-ink)" strokeWidth="1.1" strokeLinejoin="round" />
        <rect x="158" y="98.25" width="22" height="3.5" rx="1.75" fill="var(--c-faint)" />
        <rect x="158" y="98.25" width="15" height="3.5" rx="1.75" fill="var(--c-teal)" />
      </g>

      {/* Traveling TCP packet dot */}
      <circle cx="174" cy="93" r="3" fill="var(--c-teal)" className={s.packetGlide} />
    </svg>
  );
}

function HowLongToBeatScene() {
  return (
    <svg className={s.scene} viewBox="0 0 320 200" fill="none" aria-hidden="true">
      <g className={`${s.floatPrimary} ${s.softShadow}`}>
        <rect x="44" y="38" width="232" height="124" rx="11" fill="var(--c-card)" stroke="var(--c-border-strong)" strokeWidth="1" />

        {/* Left: Precision chronometer dial */}
        <g transform="translate(106, 100)">
          <circle cx="0" cy="0" r="36" stroke="var(--c-border-strong)" strokeWidth="1.2" />
          <circle cx="0" cy="0" r="30" stroke="var(--c-border)" strokeWidth="1" strokeDasharray="1.5 6.35" />
          {/* Cardinal ticks */}
          <line x1="0" y1="-36" x2="0" y2="-30" stroke="var(--c-ink)" strokeWidth="1.5" />
          <line x1="36" y1="0" x2="30" y2="0" stroke="var(--c-ink)" strokeWidth="1.5" />
          <line x1="0" y1="36" x2="0" y2="30" stroke="var(--c-ink)" strokeWidth="1.5" />
          <line x1="-36" y1="0" x2="-30" y2="0" stroke="var(--c-ink)" strokeWidth="1.5" />
          {/* Hour hand */}
          <line x1="0" y1="0" x2="-13" y2="-10" stroke="var(--c-ink)" strokeWidth="2.2" strokeLinecap="round" />
          {/* Animated sweeping hand */}
          <g className={s.clockHand}>
            <line x1="0" y1="4" x2="0" y2="-22" stroke="var(--c-sky)" strokeWidth="1.8" strokeLinecap="round" />
          </g>
          <circle cx="0" cy="0" r="3" fill="var(--c-sky)" />
        </g>

        {/* Right: REST JSON playtime duration bars */}
        <g transform="translate(164, 66)">
          <text x="0" y="6" fill="var(--c-muted)" fontSize="8" className={s.mono}>
            &#123; hours &#125;
          </text>

          <rect x="0" y="18" width="90" height="7" rx="3.5" fill="var(--c-faint)" />
          <rect x="0" y="18" width="38" height="7" rx="3.5" fill="var(--c-sky)" />

          <rect x="0" y="36" width="90" height="7" rx="3.5" fill="var(--c-faint)" />
          <rect x="0" y="36" width="60" height="7" rx="3.5" fill="var(--c-cyan)" />

          <rect x="0" y="54" width="90" height="7" rx="3.5" fill="var(--c-faint)" />
          <rect x="0" y="54" width="84" height="7" rx="3.5" fill="var(--c-ink)" opacity="0.72" />
        </g>
      </g>
    </svg>
  );
}

const SCENES: Record<string, () => ReactNode> = {
  "code-review-ai": CodeReviewScene,
  clipowl: ClipOwlScene,
  playpace: PlayPaceScene,
  "omajob-tracker": OmaJobScene,
  "cpp-test-gen": CppTestGenScene,
  "hue-you": HueYouScene,
  "lan-sharer": LanSharerScene,
  howlongtobeat: HowLongToBeatScene,
};

export default function ProjectCover({ slug, name }: { slug: string; name?: string }) {
  const Scene = SCENES[slug];
  return (
    <span className={s.cover} data-cover={slug} role="img" aria-label={name ? `${name} cover` : undefined}>
      <span className={s.gridLayer} aria-hidden="true" />
      <span className={s.glowLayer} aria-hidden="true" />
      <span className={s.ditherLayer} aria-hidden="true" />
      <span className={s.ticks} aria-hidden="true" />
      {Scene ? Scene() : null}
    </span>
  );
}
