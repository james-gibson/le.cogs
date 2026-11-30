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
 * This deck is a projection, like le.go's: a self-contained HTML file, no
 * runtime, no dependencies. It lives beside the desktop at /deck.html.
 */

const boards = [
  { n: 1, title: 'The Room', tone: 'warm', body: 'Wide, dark; one desk in a single pool of warm light; the presenter standing beside it, face off-frame.', focus: 'the desk', second: 'the presenter\u2019s stillness at the edge', not: 'the presenter\u2019s face', light: 'near-black, one warm pool' },
  { n: 2, title: 'The Day', tone: 'warm', body: '3/4 overhead of the desk surface: two cold mugs, granola bar, chewed pencil, sticky notes, the legal pad.', focus: 'the two mugs \u2014 coldness read as no steam and ring stains', second: 'the legal pad waiting', not: 'any screen \u2014 this is the paper world', light: 'tired warm gray, desk-lamp amber' },
  { n: 3, title: 'Three Testimonies', tone: 'warm', body: 'Triptych: vendor invoice (crisp corporate white) \u00b7 meter export (raw monospace) \u00b7 Slack message (\u201cwe think ~200M\u201d).', focus: 'the three documents\u2019 different whites \u2014 three worlds, three records', second: 'the numbers on each: 246.5 / 237.8 / ~200', not: 'the numbers agreeing', light: 'three whites under one lamp' },
  { n: 4, title: 'The Legal Pad', tone: 'warm', body: 'Extreme close-up of the pad: three numbers in pencil, gaps circled blue, bottom line 229,460 \u00d7 12 = 2,753,520.', focus: 'the circled gap between 246.5M and 237.8M', second: 'the annualized hole already computed at the bottom', not: 'a solution \u2014 this board is the problem, framed', light: 'yellow pad, amber lamp, blue circles' },
  { n: 5, title: 'The Workpaper', tone: 'warm', body: 'The workpaper\u2019s Oct vs Nov block: two trend columns \u2014 tokens +9.1%, revenue +2.0% \u2014 the gap highlighted; in the margin, 157,600 \u00f7 140,000 = 1.13.', focus: 'the two trend lines refusing to align', second: 'the 113\u00a2 \u2014 the circled division in the margin', not: 'the presenter explaining it \u2014 the numbers carry the board', light: 'warm, spreadsheet white' },
  { n: 6, title: 'The Suspects', tone: 'warm', body: 'Diptych of two hands holding two printouts: TechCrunch (SABOTAGE? in red) \u00b7 Business Insider (highlighted quote, red margin note).', focus: 'the red marks \u2014 the two accusations', second: 'the headline texts', not: 'a face \u2014 hands only', light: 'warm; the only two reds so far' },
  { n: 7, title: 'The Signature', tone: 'warm', body: 'Close-up of the 302 page: his name printed under an empty line; a pen resting parallel, not touching.', focus: 'the empty signature line', second: 'the pen \u2014 the temptation', not: 'a hand reaching for it', light: 'the page is the brightest object in the room' },
  { n: 8, title: 'The Screen', tone: 'warm', body: 'The mock OS desktop exactly as composed: icons, windows, taskbar, 3:47 PM, 14%.', focus: 'the broken Attribution Map shortcut with the red !', second: 'the clutter \u2014 eye path: the day\u2019s files, then the one icon that isn\u2019t his', not: 'any other deliberate red \u2014 the ! is the only saturated mark', light: 'cool monitor glow, everything desaturated but the !' },
  { n: 9, title: 'The Dialog', tone: 'warm', body: 'The screen fills the frame; the dialog box: \u201cThe item that this shortcut refers to has not been produced. It may have been moved or never existed.\u201d', focus: 'the words never existed', second: 'the cursor, still on the icon', not: 'mid-click motion \u2014 this is the after-still', light: 'dark screen, white dialog' },
  { n: 10, title: 'The Fold', tone: 'hinge', body: 'Windows cascading into the taskbar, wallpaper dissolving, screen draining to black.', focus: 'the motion \u2014 the collapse', second: 'the first edge of the map appearing from the void', not: 'any readable desktop element \u2014 everything is already gone', light: 'warm draining to black \u2014 the transition board' },
  { n: 11, title: 'The Map Opens', tone: 'indigo', body: 'Full spread (double-width): three lenses left, spine center, terminus right.', focus: 'the three lenses at the moment of folding onto the spine', second: 'the terminus far right \u2014 one red node, the signature', not: 'text-heavy labels \u2014 the map reads graphically', light: 'deep indigo field, phosphor-blue edges' },
  { n: 12, title: 'The Witness', tone: 'indigo', body: 'Close-up inside the map: the untagged 21.1M node receiving its edges \u2014 key, job, owner.', focus: 'the node finding its home, label resolving from untagged to its names', second: 'the edges arriving', not: 'the word untagged still attached after resolution', light: 'blue, the node brightening' },
  { n: 13, title: 'The Flip', tone: 'flip', body: 'The 302 terminus: red NOT SIGNED flipping to green SIGNED.', focus: 'the flip \u2014 the last red in the story', second: 'the completed edges feeding it', not: 'red anywhere else in the frame', light: 'the single green \u2014 first and only' },
  { n: 14, title: 'The Close', tone: 'close', body: 'Wide return: the completed map; beneath it, SPEND IS MEASURABLE, NOT INFERRED; cost.py sigil small in a corner; the desk below, dim, empty.', focus: 'the tagline', second: 'the empty chair \u2014 the buyer\u2019s seat, now theirs', not: 'the presenter \u2014 the story ends on the product, not the man', light: 'the map\u2019s blue, the one green, the desk\u2019s warmth faded below' },
]

const total = boards.length

const slides = [
  { title: 'The CFO\u2019s Desk Pitch', tone: 'title', body: 'Fourteen boards. One focal object per frame, one second read, one thing each frame must not show. Two throughlines bind the set \u2014 the warmth rule and the red rule.', meta: false },
  ...boards.map((b) => ({
    title: b.title,
    tone: b.tone,
    body: b.body,
    meta: { focus: b.focus, second: b.second, not: b.not, light: b.light },
    board: b.n,
  })),
  { title: 'The still-life', tone: 'close', body: 'Four boards survive as a four-frame strip \u2014 the pitch\u2019s minimal skeleton: 1 \u2192 9 \u2192 11 \u2192 14. The room, the dialog, the map, the tagline. If the pitch cannot be told in those four stills, the story is being carried by the frames between them.', meta: false, kicker: 'throughline' },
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
  return `<section class="slide${i === 0 ? ' active' : ''}" id="s${i}" data-tone="${s.tone}"><span class="kicker">${kick}</span><h1>${s.title}</h1><p class="body">${s.body}</p>${metaHTML(s.meta)}</section>`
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
