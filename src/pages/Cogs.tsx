import { useEffect, useState } from 'react'
import { RetroDesktop, RetroDesktopArea, RetroDesktopIcon, RetroDesktopMenuBar } from '../components/ui/retro-desktop'
import { RetroWindow } from '../components/ui/retro-window'
import { RetroPlacard } from '../components/ui/retro-placard'
import { RetroTable, RetroTableBody, RetroTableCell, RetroTableRow } from '../components/ui/retro-table'
import { RetroBadge } from '../components/ui/retro-badge'
import { RetroButton } from '../components/ui/retro-button'
import { RetroControlStrip, RetroControlStripModule } from '../components/ui/retro-control-strip'
import { RetroIconAlert, RetroIconDocument, RetroIconFolder, RetroIconHardDrive, RetroIconNetwork, RetroIconPreferences, RetroIconTrash } from '../components/ui/retro-icons'
import {
  RetroAlertDialog,
  RetroAlertDialogAction,
  RetroAlertDialogBody,
  RetroAlertDialogCancel,
  RetroAlertDialogContent,
  RetroAlertDialogHeader,
  RetroAlertDialogDescription,
  RetroAlertDialogFooter,
  RetroAlertDialogTitle,
} from '../components/ui/retro-alert-dialog'
import { RetroTooltip, RetroTooltipContent, RetroTooltipTrigger } from '../components/ui/retro-tooltip'

type Scene = 'desk' | 'dialog' | 'map'

const MONO = 'font-[family-name:var(--os9-font-mono)]'
const HEAD = 'font-[family-name:var(--os9-font-heading)]'

const SOURCE = 'https://github.com/james-gibson/le.cogs'
const DECK = 'deck.html'

const WORKPAPER: Array<{ label: string; value: string; strong?: boolean; warn?: boolean }> = [
  { label: 'Beginning inventory', value: '1,842,000' },
  { label: 'Net purchases + freight-in', value: '4,316,000' },
  { label: 'Cost of goods available', value: '6,158,000' },
  { label: 'less Ending inventory', value: '(1,573,000)' },
  { label: 'COGS — devices', value: '4,585,000', strong: true },
  { label: 'Inference tokens', value: '1,897,600', warn: true },
  { label: 'Hosting / CDN', value: '412,000' },
  { label: 'Human review & support', value: '286,000' },
  { label: 'Payment processing', value: '98,750' },
  { label: 'COGS — AI service', value: '2,694,350', strong: true },
  { label: 'Total COGS', value: '7,279,350', strong: true },
]

const LENSES = [
  { title: 'vendor invoice', value: '246.5M', sub: '$1,897,600' },
  { title: 'internal meter', value: '237.8M', sub: '≈ $1,831,060' },
  { title: 'engineering', value: '~200M', sub: 'the parts they remember' },
]

const NODES = [
  { name: 'billing-service', tokens: '98.2M', dollars: '$756,140', note: 'customer-facing' },
  { name: 'cortex-agent', tokens: '87.1M', dollars: '$670,670', note: 'internal tooling' },
  { name: 'evals-grid', tokens: '31.4M', dollars: '$241,780', note: 'experiments' },
  { name: 'untagged — attributed', tokens: '21.1M', dollars: '$162,470', note: 'orphaned keys · parallel jobs' },
  { name: 'vendor-side gap', tokens: '8.7M', dollars: '$66,990', note: 'prefetch · retries · scaffolding' },
]

const REVEAL_STAGES = [
  { caption: 'the report opens', next: 'Fan out' },
  { caption: 'the witness testifies', next: 'Flip the signature' },
  { caption: 'the signature flips', next: 'The tagline' },
  { caption: 'SPEND IS MEASURABLE, NOT INFERRED.', next: null },
]

function MapView({ onClose }: { onClose: () => void }) {
  const [stage, setStage] = useState(0)
  const fanOut = stage >= 1
  const signed = stage >= 2
  const done = stage >= 3
  const step = REVEAL_STAGES[stage]

  return (
    <div className="relative min-h-[600px] flex-1 overflow-hidden bg-[#100d26]">
      <div className="absolute left-4 top-3 text-[11px] tracking-wider text-[#7ab8ff]">
        The monitor's report — where every token goes
      </div>
      <svg viewBox="0 0 820 440" preserveAspectRatio="xMidYMid meet" className="h-full w-full" role="img" aria-label="The monitor's report: three testimonies fold into one stream, then fan out into five feature nodes and one certification.">
        <defs>
          <marker id="fold-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M0 0L8 4L0 8Z" fill="#7ab8ff" />
          </marker>
        </defs>
        {LENSES.map((lens, i) => {
          const y = 30 + i * 108
          return (
            <g key={lens.title}>
              <rect x={16} y={y} width={150} height={58} rx={2} fill="#1b1636" stroke="#7ab8ff" strokeOpacity={0.8} />
              <text x={28} y={y + 20} fontSize={11} fill="#7ab8ff" fontFamily="var(--os9-font-mono)">{lens.title}</text>
              <text x={28} y={y + 40} fontSize={14} fontWeight={700} fill="#d9d3c6" fontFamily="var(--os9-font-mono)">{lens.value}</text>
              <text x={92} y={y + 40} fontSize={10} fill="#8b84b8" fontFamily="var(--os9-font-mono)">{lens.sub}</text>
              <path d={`M166 ${y + 29} C 250 ${y + 29}, 250 205, 330 205`} fill="none" stroke="#7ab8ff" strokeOpacity={0.55} strokeWidth={1} markerEnd="url(#fold-arrow)" />
            </g>
          )
        })}
        <rect x={330} y={176} width={74} height={58} rx={2} fill="#1b1636" stroke="#7ab8ff" />
        <text x={367} y={200} fontSize={14} fontWeight={700} fill="#d9d3c6" textAnchor="middle" fontFamily="var(--os9-font-mono)">246.5M</text>
        <text x={367} y={216} fontSize={10} fill="#7ab8ff" textAnchor="middle" fontFamily="var(--os9-font-mono)">one stream</text>
        <text x={367} y={229} fontSize={9} fill="#8b84b8" textAnchor="middle" fontFamily="var(--os9-font-mono)">three views</text>
        {fanOut && NODES.map((node, i) => {
          const y = 14 + i * 62
          const att = i === 3
          return (
            <g key={node.name}>
              <path d={`M404 205 L470 ${y + 22}`} fill="none" stroke="#7ab8ff" strokeOpacity={0.5} strokeWidth={1} markerEnd="url(#fold-arrow)" />
              <rect x={470} y={y} width={252} height={44} rx={2} fill="#1b1636" stroke={att ? '#d9d3c6' : '#7ab8ff'} strokeOpacity={0.9} />
              <text x={482} y={y + 18} fontSize={11} fill={att ? '#ffc2dd' : '#d9d3c6'} fontFamily="var(--os9-font-mono)">{node.name}</text>
              <text x={482} y={y + 34} fontSize={10} fill="#8b84b8" fontFamily="var(--os9-font-mono)">{node.note}</text>
              <text x={600} y={y + 18} fontSize={11} fontWeight={700} fill="#d9d3c6" fontFamily="var(--os9-font-mono)">{node.tokens}</text>
              <text x={660} y={y + 18} fontSize={11} fill="#7ab8ff" fontFamily="var(--os9-font-mono)">{node.dollars}</text>
              <path d={`M596 ${y + 44} L596 344`} fill="none" stroke="#1fbf6b" strokeOpacity={0.35} strokeWidth={1} markerEnd="url(#fold-arrow)" />
            </g>
          )
        })}
        <rect x={470} y={344} width={252} height={54} rx={3} fill={signed ? '#0d2b1d' : '#2a1014'} stroke={signed ? '#1fbf6b' : '#ff4d5e'} strokeWidth={1.5} />
        <text x={596} y={368} fontSize={11} fill="#7ab8ff" textAnchor="middle" fontFamily="var(--os9-font-mono)">302 — Certification</text>
        <text x={596} y={388} fontSize={15} fontWeight={700} fill={signed ? '#1fbf6b' : '#ff4d5e'} textAnchor="middle" fontFamily="var(--os9-font-mono)">{signed ? 'SIGNED' : 'NOT SIGNED'}</text>
        <text x={16} y={424} fontSize={10} fill="#8b84b8" fontFamily="var(--os9-font-mono)">
          inference +9.1% vs revenue +2.0% — 157,600 ÷ 140,000 = a dollar thirteen of tokens per new dollar of goods
        </text>
      </svg>
      <div className="absolute inset-x-0 bottom-0 flex items-center justify-between border-t border-[#2a2450] bg-[#0d0a20] px-4 py-3">
        <span className="text-[10px] tracking-[0.18em] text-[#d9d3c6]">{step.caption}</span>
        <span className="flex items-center gap-3">
          {done ? (
            <>
              <span className="text-[10px] text-[#7ab8ff]">smoke-alarm</span>
              <RetroButton onClick={onClose}>Close the report</RetroButton>
            </>
          ) : (
            <RetroButton onClick={() => setStage((st) => st + 1)}>{step.next}</RetroButton>
          )}
        </span>
      </div>
    </div>
  )
}

function MenuItems() {
  return (
    <>
      <span className="px-1 hover:bg-os9-black/10">File</span>
      <span className="px-1 hover:bg-os9-black/10">Edit</span>
      <span className="px-1 hover:bg-os9-black/10">View</span>
      <span className="px-1 hover:bg-os9-black/10">Special</span>
      <span className="px-1 hover:bg-os9-black/10">Help</span>
      <span className="ml-auto pl-8 text-os9-black">Fri 3:47 PM</span>
    </>
  )
}

export function Cogs() {
  useEffect(() => {
    document.title = 'The desk · le.cogs'
    const tag = document.querySelector('meta[name="description"]')
    if (tag) tag.setAttribute('content', 'A staged month-end on a staged desktop: three counts of one token bill, and the smoke-alarm that watches the normal transactions and catches the perturbation that wobbles the cost math.')
  }, [])
  const [scene, setScene] = useState<Scene>('desk')

  return (
    <div className="mx-auto w-full max-w-5xl px-5 py-14 sm:px-8 sm:py-20">
      <p className="text-xs uppercase tracking-[0.18em] text-pulse">The desk</p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight text-cream sm:text-5xl">
        Three numbers, because nobody was watching the transactions.
      </h1>
      <p className="mt-4 max-w-2xl text-lg leading-8 text-muted">
        A month-end close, staged on a working desktop. The vendor, the meter and the engineers
        each counted the same token bill — three inferences, because no one observed the
        transactions themselves. A smoke-alarm watches the normal flow: the perturbation is the
        smoke, and the wobble in the cost math is the alarm. The certification is due Sunday.
        Double-click the broken icon — or press <span className="text-cream">Open the report</span> on the desk.
      </p>

      <div className="mt-10 overflow-hidden rounded-2xl border border-line">
        <RetroDesktop className="h-auto min-h-[640px] w-full">
          <RetroDesktopMenuBar showClock={false}>
            <MenuItems />
          </RetroDesktopMenuBar>

          {scene === 'map' ? (
            <MapView onClose={() => setScene('desk')} />
          ) : (
            <RetroDesktopArea wallpaper="pattern" className="flex flex-col gap-3 p-3">
              {/* Main region: icon column | workpaper | right column */}
              <div className="grid gap-3 md:grid-cols-[100px_minmax(0,1fr)] xl:grid-cols-[100px_minmax(0,1fr)_minmax(0,300px)]">
                {/* Left icon column (wraps on narrow screens, stacks on md+) */}
                <div className="flex flex-row flex-wrap content-start items-start justify-start gap-x-2 gap-y-1 md:flex-col md:gap-1.5">
                  <RetroDesktopIcon icon={<RetroIconHardDrive />} label="Macintosh HD" />
                  <RetroDesktopIcon icon={<RetroIconFolder />} label="Invoices…" />
                  <RetroDesktopIcon icon={<RetroIconDocument />} label="COGS…xlsx" />
                  <RetroDesktopIcon icon={<RetroIconDocument />} label="meter…csv" />
                  <RetroDesktopIcon icon={<RetroIconDocument />} label="TechCrunch…" />
                  <RetroDesktopIcon icon={<RetroIconDocument />} label="budget…pdf" />
                  <RetroDesktopIcon icon={<RetroIconTrash />} label="Trash" />
                  <RetroTooltip>
                    <RetroTooltipTrigger>
                      <RetroDesktopIcon
                        icon={
                          <span className="relative inline-block">
                            <RetroIconAlert />
                            <span className="absolute -right-1 -top-1 text-[10px] font-bold leading-none text-red-600">!</span>
                          </span>
                        }
                        label="Monitor"
                        onSelect={() => setScene('dialog')}
                        onDoubleClick={() => setScene('dialog')}
                      />
                    </RetroTooltipTrigger>
                    <RetroTooltipContent side="right">This monitor has not been switched on.</RetroTooltipContent>
                  </RetroTooltip>
                </div>

                {/* Center workpaper */}
                <RetroWindow
                  title="COGS_Nov2026_FINAL_v3.xlsx"
                  className="min-w-0 self-start"
                  contentClassName="p-0"
                >
                  <div className={`flex items-end gap-1 border-b border-os9-black bg-os9-gray-300 px-1 pt-1 ${HEAD} text-[10px]`}>
                    <span className="border border-b-0 border-os9-black bg-os9-gray-200 px-2 py-0.5">Devices</span>
                    <span className="border border-b-0 border-os9-black bg-os9-gray-200 px-2 py-0.5">AI Service</span>
                    <span className="border border-b-0 border-os9-black bg-os9-gray-200 px-2 py-0.5">Oct vs Nov</span>
                  </div>
                  <RetroTable className="w-full">
                    <RetroTableBody>
                      {WORKPAPER.map((row) => (
                        <RetroTableRow key={row.label} className={row.warn ? 'bg-[#ffffcc]' : undefined}>
                          <RetroTableCell className={`${MONO} whitespace-normal text-[10px] ${row.strong ? 'font-bold' : ''}`}>{row.label}</RetroTableCell>
                          <RetroTableCell className={`${MONO} whitespace-nowrap text-right text-[10px] ${row.strong ? 'font-bold' : ''}`}>{row.value}</RetroTableCell>
                        </RetroTableRow>
                      ))}
                    </RetroTableBody>
                  </RetroTable>
                  <div className={`border-t border-os9-black bg-[#ffffcc] px-2 py-1 ${MONO} text-[10px] text-os9-black`}>
                    tokens +9.1% vs revenue +2.0% — 157,600 ÷ 140,000 = 1.13
                  </div>
                </RetroWindow>

                {/* Right column: legal pad + suspects */}
                <div className="hidden flex-col gap-3 xl:flex">
                  <RetroWindow
                    title="Legal pad"
                    contentClassName="p-0"
                    footer={<RetroPlacard>229,460 × 12 = 2,753,520</RetroPlacard>}
                  >
                    <RetroTable className="w-full">
                      <RetroTableBody>
                        <RetroTableRow>
                          <RetroTableCell className={`${MONO} whitespace-normal text-[10px]`}>vendor invoice</RetroTableCell>
                          <RetroTableCell className={`${MONO} whitespace-nowrap text-right text-[10px] font-bold`}>246.5M</RetroTableCell>
                          <RetroTableCell className={`${MONO} whitespace-nowrap text-right text-[10px]`}>1,897,600</RetroTableCell>
                        </RetroTableRow>
                        <RetroTableRow>
                          <RetroTableCell className={`${MONO} whitespace-normal text-[10px]`}>internal meter</RetroTableCell>
                          <RetroTableCell className={`${MONO} whitespace-nowrap text-right text-[10px] font-bold`}>237.8M</RetroTableCell>
                          <RetroTableCell className={`${MONO} whitespace-nowrap text-right text-[10px]`}>1,831,060</RetroTableCell>
                        </RetroTableRow>
                        <RetroTableRow>
                          <RetroTableCell className={`${MONO} whitespace-normal text-[10px]`}>engineering</RetroTableCell>
                          <RetroTableCell className={`${MONO} whitespace-nowrap text-right text-[10px] font-bold`}>~200M</RetroTableCell>
                          <RetroTableCell className={`${MONO} whitespace-nowrap text-right text-[10px]`}>—</RetroTableCell>
                        </RetroTableRow>
                        <RetroTableRow className="border-b-2 border-os9-azul">
                          <RetroTableCell className={`${MONO} whitespace-normal text-[10px] text-os9-azul`}>unaccounted</RetroTableCell>
                          <RetroTableCell className={`${MONO} whitespace-nowrap text-right text-[10px] font-bold text-os9-azul`}>29.8M</RetroTableCell>
                          <RetroTableCell className={`${MONO} whitespace-nowrap text-right text-[10px] text-os9-azul`}>229,460</RetroTableCell>
                        </RetroTableRow>
                      </RetroTableBody>
                    </RetroTable>
                  </RetroWindow>

                  <RetroWindow title="The suspects" contentClassName="p-0">
                    <div className={`space-y-2 px-2 py-2 ${MONO} text-[10px]`}>
                      <div className="border border-os9-black bg-os9-white px-2 py-1">
                        <span className="font-bold">TechCrunch</span> — “trained to sabotage work”
                        <span className="block text-red-600">SABOTAGE?</span>
                      </div>
                      <div className="border border-os9-black bg-os9-white px-2 py-1">
                        <span className="font-bold">Business Insider</span> — “hard to draw a line…”
                        <span className="block text-red-600">then WHY is it in my COGS??</span>
                      </div>
                    </div>
                  </RetroWindow>
                </div>
              </div>

              {/* Bottom row: certification + control strip */}
              <div className="flex flex-wrap items-end justify-between gap-3 border-t border-os9-gray-500 pt-3">
                <RetroWindow title="302 — Certification" className="w-full max-w-[360px]">
                  <div className={`space-y-2 ${MONO} text-[10px]`}>
                    <RetroBadge className="bg-red-600 text-white">NOT SIGNED</RetroBadge>
                    <p className="m-0">☐ Reconcile invoice to meter — FAILED (Δ 8.7M)</p>
                    <p className="m-0">☐ Attribute consumption — FAILED (21.1M untagged)</p>
                    <p className="m-0">☑ Variance review — 18.6% over, note required</p>
                    <p className="m-0 pt-1 font-bold">due Nov 30, 23:59</p>
                  </div>
                </RetroWindow>
                <div className="flex items-center gap-3">
                  <RetroButton isDefault onClick={() => setScene('map')}>Open the report</RetroButton>
                  <RetroControlStrip>
                    <RetroControlStripModule icon={<RetroIconNetwork />} label="Network" text="VPN" />
                    <RetroControlStripModule icon={<RetroIconPreferences />} label="Battery" text="14%" />
                    <RetroControlStripModule icon={<RetroIconDocument />} label="Clock" text="3:47 PM" />
                  </RetroControlStrip>
                </div>
              </div>
            </RetroDesktopArea>
          )}
        </RetroDesktop>

        <RetroAlertDialog
          open={scene === 'dialog'}
          onOpenChange={(open) => {
            if (!open) setScene((current) => (current === 'dialog' ? 'desk' : current))
          }}
        >
          <RetroAlertDialogContent>
            <RetroAlertDialogHeader>
              <RetroAlertDialogTitle>Monitor</RetroAlertDialogTitle>
            </RetroAlertDialogHeader>
            <RetroAlertDialogBody variant="note">
              <RetroAlertDialogDescription>
                This monitor has not been switched on. The transactions are still running,
                and no one is watching them.
              </RetroAlertDialogDescription>
            </RetroAlertDialogBody>
            <RetroAlertDialogFooter>
              <RetroAlertDialogCancel>Cancel</RetroAlertDialogCancel>
              <RetroAlertDialogAction onClick={() => setScene('map')}>Switch it on</RetroAlertDialogAction>
            </RetroAlertDialogFooter>

          </RetroAlertDialogContent>
        </RetroAlertDialog>
      </div>

      <div className="mt-6 grid gap-3 text-sm text-muted sm:grid-cols-4">
        <div className="rounded-xl border border-line-soft bg-surface p-4">
          <p className={`${MONO} text-xs text-pulse`}>boards 1–7</p>
          <p className="mt-1 text-xs leading-5">The day: the workpaper, the legal pad, the two
          printouts and the unsigned certification, each holding one fragment of the truth.</p>
        </div>
        <div className="rounded-xl border border-line-soft bg-surface p-4">
          <p className={`${MONO} text-xs text-pulse`}>boards 8–9</p>
          <p className="mt-1 text-xs leading-5">The click: a shortcut that points at nothing — the
          monitor was never switched on.</p>
        </div>
        <div className="rounded-xl border border-line-soft bg-surface p-4">
          <p className={`${MONO} text-xs text-pulse`}>boards 10–13</p>
          <p className="mt-1 text-xs leading-5">The report: three testimonies fold into one stream.
          The monitor already saw where every token went; the signature gets its support.</p>
        </div>
        <div className="rounded-xl border border-line-soft bg-surface p-4">
          <p className={`${MONO} text-xs text-pulse`}>board 14</p>
          <p className="mt-1 text-xs leading-5">The line: spend is measurable, not inferred. A smoke-alarm
          measures; the desk is a costume, and the monitor is the product.</p>
        </div>
      </div>

      <p className="mt-4 max-w-2xl text-sm leading-6 text-muted">
        The fourteen boards that staged the desk, broken into slides:{' '}
        <a href={DECK} className="text-pulse underline decoration-pulse/30 underline-offset-4">
          the deck
        </a>
        .
      </p>

      <p className="mt-6 max-w-2xl text-sm leading-6 text-muted">
        The company, the CFO and every number on the desk are invented. The shape of the problem
        is not — and neither is the product. What is being sold is the monitor, not the map: a
        smoke-alarm that observes the normal business transactions and catches the perturbation
        that wobbles the cost math. The argument is written down in{' '}
        <a href={SOURCE} className="text-pulse underline decoration-pulse/30 underline-offset-4">
          the cost of goods
        </a>
        .
      </p>
    </div>
  )
}
