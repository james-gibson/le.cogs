import { mkdirSync, writeFileSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'dist')

/*
 * The CFO's Desk Pitch, boarded into fourteen frames. One focal object per
 * frame, one second read, one thing each frame must not show. Two throughlines
 * bind the set — the warmth rule (boards 1–10 warm, 11–14 cold indigo) and the
 * red rule (red names each accusation, spent exactly once by the flip).
 *
 * The seven screen-state boards (8–14) carry a wireframed mock UI: a schematic
 * SVG of the desktop, the dialog, the fold, and the four map states. They are
 * wireframes, not renders — outline boxes and labels, so the layout reads and
 * the final art is not pre-empted.
 *
 * This deck is a projection, like le.go's: a self-contained HTML file, no
 * runtime, no dependencies. It lives beside the desktop at /deck.html.
 */

const M = 'font-family="ui-monospace,SFMono-Regular,Menlo,monospace"'

/* A dark monitor frame (boards 8–10) */
const DESK_BG = '#141019'
const DESK_LINE = '#6f6a78'
const DESK_TEXT = '#8b8694'
const RED = '#ff2d55'
/* The map field (boards 11–14) */
const MAP_BG = '#0d1230'
const MAP_LINE = '#7ab8ff'
const MAP_TEXT = '#9db4d8'
const GREEN = '#1fbf6b'

const board8 = `<svg viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Wireframe of the mock OS desktop">
<rect width="480" height="300" fill="${DESK_BG}"/>
<g stroke="${DESK_LINE}" fill="none">
  <rect x="0" y="0" width="480" height="22"/>
  <rect x="10" y="34" width="30" height="30"/><rect x="10" y="70" width="30" height="30"/><rect x="10" y="106" width="30" height="30"/>
  <rect x="10" y="142" width="30" height="30"/><rect x="10" y="178" width="30" height="30"/>
  <rect x="106" y="34" width="196" height="192"/>
  <rect x="316" y="34" width="152" height="104"/>
  <rect x="316" y="146" width="152" height="80"/>
  <rect x="106" y="238" width="196" height="50"/>
  <rect x="360" y="266" width="108" height="22"/>
  <line x1="106" y1="56" x2="302" y2="56"/>
  <line x1="106" y1="76" x2="302" y2="76"/><line x1="106" y1="96" x2="302" y2="96"/><line x1="106" y1="116" x2="302" y2="116"/>
  <line x1="106" y1="136" x2="302" y2="136"/><line x1="106" y1="156" x2="302" y2="156"/><line x1="106" y1="176" x2="302" y2="176"/>
  <line x1="106" y1="196" x2="302" y2="196"/>
  <line x1="210" y1="56" x2="210" y2="226"/>
  <line x1="316" y1="56" x2="468" y2="56"/>
  <line x1="316" y1="84" x2="468" y2="84"/><line x1="316" y1="112" x2="468" y2="112"/>
  <line x1="316" y1="168" x2="468" y2="168"/><line x1="316" y1="196" x2="468" y2="196"/>
  <line x1="106" y1="260" x2="302" y2="260"/>
</g>
<g fill="${DESK_TEXT}" ${M} font-size="10">
  <text x="10" y="15">File  Edit  View  Special  Help</text>
  <text x="452" y="15" text-anchor="end">3:47 PM</text>
  <text x="46" y="52">Macintosh HD</text><text x="46" y="88">Invoices…</text><text x="46" y="124">COGS…xlsx</text>
  <text x="46" y="160">meter…csv</text><text x="46" y="196">TechCrunch…</text>
  <text x="116" y="49">COGS_Nov2026_FINAL_v3.xlsx</text>
  <text x="116" y="70">Beginning inventory</text><text x="296" y="70" text-anchor="end">1,842,000</text>
  <text x="116" y="90">Inference tokens</text><text x="296" y="90" text-anchor="end">1,897,600</text>
  <text x="116" y="110">Total COGS</text><text x="296" y="110" text-anchor="end">7,279,350</text>
  <text x="326" y="49">Legal pad</text>
  <text x="326" y="78">vendor 246.5M</text><text x="326" y="106">meter 237.8M</text>
  <text x="326" y="162">The suspects</text>
  <text x="116" y="254">302 — Certification</text>
  <text x="116" y="276">Reconcile — FAILED</text>
  <text x="368" y="280">VPN 14%</text>
</g>
<text x="24" y="161" fill="${RED}" ${M} font-size="16" font-weight="700">!</text>
<text x="120" y="248" fill="${RED}" ${M} font-size="10" font-weight="700">NOT SIGNED</text>
</svg>`

const board9 = `<svg viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Wireframe of the not-produced dialog">
<rect width="480" height="300" fill="${DESK_BG}"/>
<g stroke="${DESK_LINE}" fill="none" opacity="0.35">
  <rect x="24" y="40" width="150" height="90"/><rect x="200" y="60" width="150" height="110"/><rect x="360" y="30" width="90" height="70"/>
</g>
<rect x="110" y="76" width="260" height="148" fill="#f7f3e8" stroke="#1a1a1a"/>
<rect x="110" y="76" width="260" height="22" fill="#e8e2d2" stroke="#1a1a1a"/>
<g stroke="#8a8373">
  <line x1="120" y1="80" x2="150" y2="80"/><line x1="160" y1="80" x2="190" y2="80"/>
  <line x1="300" y1="80" x2="330" y2="80"/><line x1="340" y1="80" x2="360" y2="80"/>
</g>
<g fill="#1a1a1a" ${M} font-size="11">
  <text x="126" y="116">The item that this shortcut refers to</text>
  <text x="126" y="134">has not been produced. It may have</text>
  <text x="126" y="152">been moved or</text>
</g>
<text x="236" y="152" fill="${RED}" ${M} font-size="11" font-weight="700">never existed</text>
<text x="126" y="152" fill="#1a1a1a" ${M} font-size="11">.</text>
<g fill="#1a1a1a" ${M} font-size="11">
  <rect x="126" y="176" width="60" height="24" fill="none" stroke="#1a1a1a"/>
  <text x="156" y="192" text-anchor="middle">Cancel</text>
  <rect x="196" y="176" width="70" height="24" fill="none" stroke="#1a1a1a"/>
  <text x="231" y="192" text-anchor="middle">Make it</text>
</g>
</svg>`

const board10 = `<svg viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Wireframe of the fold — windows draining to black">
<defs><linearGradient id="drain" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#141019"/><stop offset="1" stop-color="#05040a"/></linearGradient></defs>
<rect width="480" height="300" fill="url(#drain)"/>
<g stroke="${DESK_LINE}" fill="none" opacity="0.5">
  <rect x="40" y="20" width="150" height="100" transform="rotate(-8 40 120)"/>
  <rect x="220" y="40" width="170" height="120" transform="rotate(6 220 160)"/>
  <rect x="120" y="120" width="140" height="90" transform="rotate(-4 120 210)"/>
  <rect x="320" y="90" width="110" height="70" transform="rotate(10 320 160)"/>
</g>
<g stroke="#05040a" fill="none">
  <rect x="0" y="0" width="480" height="300"/>
  <rect x="0" y="300" width="480" height="0"/>
</g>
<line x1="0" y1="292" x2="480" y2="292" stroke="${MAP_LINE}" stroke-opacity="0.55"/>
</svg>`

const board11 = `<svg viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Wireframe of the report opening">
<rect width="480" height="300" fill="${MAP_BG}"/>
<g stroke="${MAP_LINE}" fill="none">
  <rect x="20" y="28" width="140" height="52"/><rect x="20" y="124" width="140" height="52"/><rect x="20" y="220" width="140" height="52"/>
  <rect x="248" y="122" width="64" height="52"/>
  <rect x="336" y="16" width="128" height="36"/><rect x="336" y="64" width="128" height="36"/><rect x="336" y="112" width="128" height="36"/>
  <rect x="336" y="160" width="128" height="36"/><rect x="336" y="208" width="128" height="36"/>
  <rect x="336" y="256" width="128" height="36"/>
  <path d="M160 54 C 200 54 200 148 248 148"/><path d="M160 150 C 200 150 200 148 248 148"/>
  <path d="M160 246 C 200 246 200 148 248 148"/>
  <path d="M312 148 L 336 148"/>
</g>
<g fill="${MAP_TEXT}" ${M} font-size="10">
  <text x="30" y="48">vendor invoice</text><text x="30" y="64">246.5M</text>
  <text x="30" y="144">internal meter</text><text x="30" y="160">237.8M</text>
  <text x="30" y="240">engineering</text><text x="30" y="256">~200M</text>
  <text x="258" y="148" text-anchor="middle">246.5M</text>
  <text x="346" y="38">billing-service</text><text x="346" y="86">cortex-agent</text><text x="346" y="134">evals-grid</text>
  <text x="346" y="182">untagged 21.1M</text><text x="346" y="230">vendor gap 8.7M</text>
  <text x="346" y="278">302 — Certification</text>
</g>
<text x="464" y="38" text-anchor="end" fill="${RED}" ${M} font-size="10" font-weight="700">!</text>
<text x="400" y="278" fill="${RED}" ${M} font-size="10" font-weight="700">NOT SIGNED</text>
</svg>`

const board12 = `<svg viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Wireframe of the witness — the untagged node resolving">
<rect width="480" height="300" fill="${MAP_BG}"/>
<g stroke="${MAP_LINE}" fill="none" stroke-dasharray="4 3">
  <path d="M20 90 L 180 140"/><path d="M20 140 L 180 140"/><path d="M20 190 L 180 140"/>
</g>
<rect x="180" y="118" width="180" height="48" stroke="${MAP_LINE}" fill="none"/>
<g fill="${MAP_TEXT}" ${M} font-size="10">
  <text x="30" y="86">key</text><text x="30" y="138">job</text><text x="30" y="196">owner</text>
  <text x="270" y="148" text-anchor="middle" text-decoration="line-through">untagged</text>
</g>
<text x="270" y="166" text-anchor="middle" fill="${GREEN}" ${M} font-size="10" font-weight="700">billing-service · evals-grid</text>
<g fill="${MAP_TEXT}" ${M} font-size="10">
  <text x="196" y="136">21.1M</text>
</g>
</svg>`

const board13 = `<svg viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Wireframe of the flip — not signed to signed">
<rect width="480" height="300" fill="${MAP_BG}"/>
<g stroke="${GREEN}" fill="none" stroke-opacity="0.5">
  <path d="M120 220 C 180 160 220 160 250 150"/><path d="M160 260 C 210 200 230 180 250 156"/>
  <path d="M360 240 C 320 180 280 170 250 156"/>
</g>
<rect x="150" y="120" width="180" height="60" stroke="${MAP_LINE}" fill="none"/>
<line x1="240" y1="120" x2="240" y2="180" stroke="${MAP_LINE}"/>
<text x="195" y="152" text-anchor="middle" fill="${RED}" ${M} font-size="12" font-weight="700">NOT SIGNED</text>
<text x="285" y="152" text-anchor="middle" fill="${GREEN}" ${M} font-size="12" font-weight="700">SIGNED</text>
<path d="M235 150 C 245 145 245 155 235 150" fill="none" stroke="#f7f3e8"/>
</svg>`

const board14 = `<svg viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Wireframe of the close — the completed report and tagline">
<rect width="480" height="300" fill="${MAP_BG}"/>
<g stroke="${MAP_LINE}" fill="none">
  <rect x="20" y="24" width="130" height="44"/><rect x="20" y="104" width="130" height="44"/><rect x="20" y="184" width="130" height="44"/>
  <rect x="240" y="104" width="60" height="44"/>
  <rect x="330" y="24" width="130" height="36"/><rect x="330" y="76" width="130" height="36"/><rect x="330" y="128" width="130" height="36"/>
  <rect x="330" y="180" width="130" height="36"/>
  <path d="M150 46 C 200 46 200 126 240 126"/><path d="M150 126 C 200 126 200 126 240 126"/>
  <path d="M150 206 C 200 206 200 126 240 126"/>
  <path d="M300 126 L 330 126"/>
</g>
<g fill="${MAP_TEXT}" ${M} font-size="10">
  <text x="30" y="44">vendor invoice</text><text x="30" y="124">internal meter</text><text x="30" y="204">engineering</text>
  <text x="270" y="130" text-anchor="middle">246.5M</text>
  <text x="340" y="46">billing-service</text><text x="340" y="98">cortex-agent</text><text x="340" y="150">evals-grid</text><text x="340" y="202">untagged · gap</text>
</g>
<rect x="330" y="226" width="130" height="44" stroke="${GREEN}" fill="none"/>
<text x="395" y="250" text-anchor="middle" fill="${GREEN}" ${M} font-size="12" font-weight="700">SIGNED</text>
<text x="240" y="274" text-anchor="middle" fill="#f7f3e8" ${M} font-size="11" font-weight="700">SPEND IS MEASURABLE, NOT INFERRED.</text>
<text x="460" y="292" text-anchor="end" fill="${MAP_TEXT}" ${M} font-size="9">smoke-alarm</text>
</svg>`

const boards = [
  { n: 1, title: 'The Room', tone: 'warm', body: 'Wide, dark; one desk in a single pool of warm light; the presenter standing beside it, face off-frame.', focus: 'the desk', second: 'the presenter\u2019s stillness at the edge', not: 'the presenter\u2019s face', light: 'near-black, one warm pool' },
  { n: 2, title: 'The Day', tone: 'warm', body: '3/4 overhead of the desk surface: two cold mugs, granola bar, chewed pencil, sticky notes, the legal pad.', focus: 'the two mugs \u2014 coldness read as no steam and ring stains', second: 'the legal pad waiting', not: 'any screen \u2014 this is the paper world', light: 'tired warm gray, desk-lamp amber' },
  { n: 3, title: 'Three Testimonies', tone: 'warm', body: 'Triptych: vendor invoice (crisp corporate white) \u00b7 meter export (raw monospace) \u00b7 Slack message (\u201cwe think ~200M\u201d).', focus: 'the three documents\u2019 different whites \u2014 three worlds, three records', second: 'the numbers on each: 246.5 / 237.8 / ~200', not: 'the numbers agreeing', light: 'three whites under one lamp' },
  { n: 4, title: 'The Legal Pad', tone: 'warm', body: 'Extreme close-up of the pad: three numbers in pencil, gaps circled blue, bottom line 229,460 \u00d7 12 = 2,753,520.', focus: 'the circled gap between 246.5M and 237.8M', second: 'the annualized hole already computed at the bottom', not: 'a solution \u2014 this board is the problem, framed', light: 'yellow pad, amber lamp, blue circles' },
  { n: 5, title: 'The Workpaper', tone: 'warm', body: 'The workpaper\u2019s Oct vs Nov block: two trend columns \u2014 tokens +9.1%, revenue +2.0% \u2014 the gap highlighted; in the margin, 157,600 \u00f7 140,000 = 1.13.', focus: 'the two trend lines refusing to align', second: 'the 113\u00a2 \u2014 the circled division in the margin', not: 'the presenter explaining it \u2014 the numbers carry the board', light: 'warm, spreadsheet white' },
  { n: 6, title: 'The Suspects', tone: 'warm', body: 'Diptych of two hands holding two printouts: TechCrunch (SABOTAGE? in red) \u00b7 Business Insider (highlighted quote, red margin note).', focus: 'the red marks \u2014 the two accusations', second: 'the headline texts', not: 'a face \u2014 hands only', light: 'warm; the only two reds so far' },
  { n: 7, title: 'The Signature', tone: 'warm', body: 'Close-up of the 302 page: his name printed under an empty line; a pen resting parallel, not touching.', focus: 'the empty signature line', second: 'the pen \u2014 the temptation', not: 'a hand reaching for it', light: 'the page is the brightest object in the room' },
  { n: 8, title: 'The Screen', tone: 'warm', body: 'The mock OS desktop exactly as composed: icons, windows, taskbar, 3:47 PM, 14%.', focus: 'the broken Monitor shortcut with the red !', second: 'the clutter \u2014 eye path: the day\u2019s files, then the one icon that isn\u2019t his', not: 'any other deliberate red \u2014 the ! is the only saturated mark', light: 'cool monitor glow, everything desaturated but the !', frame: board8 },
  { n: 9, title: 'The Dialog', tone: 'warm', body: 'The screen fills the frame; the dialog box: \u201cThe item that this shortcut refers to has not been produced. It may have been moved or never existed.\u201d', focus: 'the words never existed', second: 'the cursor, still on the icon', not: 'mid-click motion \u2014 this is the after-still', light: 'dark screen, white dialog', frame: board9 },
  { n: 10, title: 'The Fold', tone: 'hinge', body: 'Windows cascading into the taskbar, wallpaper dissolving, screen draining to black.', focus: 'the motion \u2014 the collapse', second: 'the first edge of the report appearing from the void', not: 'any readable desktop element \u2014 everything is already gone', light: 'warm draining to black \u2014 the transition board', frame: board10 },
  { n: 11, title: 'The Report Opens', tone: 'indigo', body: 'Full spread (double-width): three lenses left, spine center, terminus right.', focus: 'the three lenses at the moment of folding onto the spine', second: 'the terminus far right \u2014 one red node, the signature', not: 'text-heavy labels \u2014 the report reads graphically', light: 'deep indigo field, phosphor-blue edges', frame: board11 },
  { n: 12, title: 'The Witness', tone: 'indigo', body: 'Close-up inside the report: the untagged 21.1M node receiving its edges \u2014 key, job, owner.', focus: 'the node finding its home, label resolving from untagged to its names', second: 'the edges arriving', not: 'the word untagged still attached after resolution', light: 'blue, the node brightening', frame: board12 },
  { n: 13, title: 'The Flip', tone: 'flip', body: 'The 302 terminus: red NOT SIGNED flipping to green SIGNED.', focus: 'the flip \u2014 the last red in the story', second: 'the completed edges feeding it', not: 'red anywhere else in the frame', light: 'the single green \u2014 first and only', frame: board13 },
  { n: 14, title: 'The Close', tone: 'close', body: 'Wide return: the completed report; beneath it, SPEND IS MEASURABLE, NOT INFERRED; smoke-alarm sigil small in a corner; the desk below, dim, empty.', focus: 'the tagline', second: 'the empty chair \u2014 the buyer\u2019s seat, now theirs', not: 'the presenter \u2014 the story ends on the product, not the man', light: 'the report\u2019s blue, the one green, the desk\u2019s warmth faded below', frame: board14 },
]

const total = boards.length

const slides = [
  { title: 'The CFO\u2019s Desk Pitch', tone: 'title', body: 'Fourteen boards. The desktop is a costume \u2014 the certification requires none of it. What is being sold is the monitor: a smoke-alarm that observes the normal business transactions, where the perturbation is the smoke and the wobble in the cost math is the alarm. Two throughlines bind the boards \u2014 the warmth rule and the red rule.', meta: false },
  ...boards.map((b) => ({
    title: b.title,
    tone: b.tone,
    body: b.body,
    meta: { focus: b.focus, second: b.second, not: b.not, light: b.light },
    board: b.n,
    frame: b.frame,
  })),
  { title: 'The still-life', tone: 'close', body: 'Four boards survive as a four-frame strip \u2014 the pitch\u2019s minimal skeleton: 1 \u2192 9 \u2192 11 \u2192 14. The room, the dialog, the report, the tagline. If the pitch cannot be told in those four stills, the story is being carried by the frames between them. The report boards are the monitor\u2019s report \u2014 what it saw while the desk was still arguing.', meta: false, kicker: 'throughline' },
]

const slideCount = slides.length

const metaHTML = (m) => m
  ? `<dl class="meta">
      <div><dt>Focus</dt><dd>${m.focus}</dd></div>
      <div><dt>Second read</dt><dd>${m.second}</dd></div>
      <div><dt>Must not show</dt><dd>${m.not}</dd></div>
      <div><dt>Light / color</dt><dd>${m.light}</dd></div>
    </dl>`
  : ''

const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>le.cogs \u2014 the boards</title>
<style>
:root{
  --ink:#1a1a1a;--cream:#f7f3e8;--paper:#fffdf6;
  --warm:#c88a3d;--hinge:#4b4b4b;--indigo:#3b5bdb;--flip:#00a651;--close:#00a651;
  --line:#e4dccb;
}
*{box-sizing:border-box}
body{margin:0;font-family:ui-sans-serif,system-ui,sans-serif;background:var(--cream);color:var(--ink)}
.slide{min-height:100vh;display:none;flex-direction:column;justify-content:center;align-items:flex-start;padding:8vw;border-top:6px solid var(--ink)}
.slide.active{display:flex}
.slide[data-tone=warm]{border-top-color:var(--warm)}
.slide[data-tone=hinge]{border-top-color:var(--hinge)}
.slide[data-tone=indigo]{border-top-color:var(--indigo)}
.slide[data-tone=flip]{border-top-color:var(--flip)}
.slide[data-tone=close]{border-top-color:var(--close)}
.kicker{font-size:.8rem;font-weight:900;letter-spacing:.2em;text-transform:uppercase;color:var(--ink);opacity:.55}
h1{font-size:clamp(2rem,6vw,4rem);margin:.25em 0 .35em;line-height:1.02;letter-spacing:-.02em}
p.body{font-size:clamp(1.1rem,3vw,1.65rem);max-width:38ch;line-height:1.45;margin:0}
.frame{width:100%;max-width:44rem;margin:1.5rem 0 0;border:1px solid var(--line);border-radius:10px;overflow:hidden;box-shadow:0 12px 30px -18px rgba(0,0,0,.5)}
.frame svg{display:block;width:100%;height:auto}
.meta{margin:2.5rem 0 0;display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:1rem;width:100%;max-width:60rem}
.meta div{border-left:3px solid var(--line);padding-left:1rem}
.meta dt{font-size:.72rem;font-weight:900;letter-spacing:.14em;text-transform:uppercase;opacity:.55}
.meta dd{margin:.35rem 0 0;font-size:.95rem;line-height:1.4}
nav{position:fixed;right:1rem;bottom:1rem;display:flex;gap:.5rem}
button{font-weight:900;border:2px solid var(--ink);background:var(--ink);color:var(--cream);border-radius:10px;padding:.6rem 1rem;cursor:pointer}
button:hover{background:var(--cream);color:var(--ink)}
.bar{position:fixed;left:0;top:0;height:4px;background:var(--indigo);width:0;transition:width .2s}
</style>
</head>
<body>
<div class="bar" id="bar"></div>
${slides.map((s, i) => {
  const kick = s.kicker === 'throughline' ? 'throughline' : (s.board ? String(s.board).padStart(2, '0') + ' / ' + total : '')
  const frame = s.frame ? `<div class="frame">${s.frame}</div>` : ''
  return `<section class="slide${i === 0 ? ' active' : ''}" id="s${i}" data-tone="${s.tone}"><span class="kicker">${kick}</span><h1>${s.title}</h1>${frame}<p class="body">${s.body}</p>${metaHTML(s.meta)}</section>`
}).join('\n')}
<nav><button id="prev">\u2190</button><button id="next">\u2192</button></nav>
<script>
const slides=document.querySelectorAll('.slide');let i=0;
function show(n){i=(n+slides.length)%slides.length;slides.forEach((s,k)=>s.classList.toggle('active',k===i));document.getElementById('bar').style.width=((i+1)/slides.length*100)+'%';window.scrollTo({top:0});}
document.getElementById('prev').onclick=()=>show(i-1);
document.getElementById('next').onclick=()=>show(i+1);
document.addEventListener('keydown',e=>{if(e.key==='ArrowRight')show(i+1);if(e.key==='ArrowLeft')show(i-1);});
</script>
</body>
</html>`

mkdirSync(dist, { recursive: true })
writeFileSync(join(dist, 'deck.html'), html)
console.log(`deck: dist/deck.html written (${slideCount} slides)`)
