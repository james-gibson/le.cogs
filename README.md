# le.cogs — the cost of goods

A staged month-end on a staged desktop. Three counts of the same token spend,
one document that convicts the thesis, and the monitor that closes them.

The desktop is a costume: the certification requires none of it. What is being
sold is the monitor — a smoke-alarm that observes the normal business
transactions, where the perturbation is the smoke and the wobble in the cost
math is the alarm. The audience is the person who signs the cost-of-goods
number. The assumption
is that you can read a profit-and-loss statement; nothing about AI is assumed.
The entrance is [the desk](https://james-gibson.github.io/le.cogs/), rendered
as a working desktop. Double-click the broken icon — or press **Open the map**.

## What is inside

- **The desk** — an artificial desktop, built board by board from a
  fourteen-frame storyboard: the workpaper, the legal pad, the two printouts,
  the unsigned certification, and the shortcut that opens the map. Every figure
  on it is invented; the argument it makes is not.
- **The three testimonies** — one month of token spend reported three ways, and
  why no single number owns the truth.
- **The ironic circle** — why "more tokens" was supposed to show up in the cost
  of goods sold, and what the statement actually says.
- **The monitor** — what the reveal introduces: a smoke-alarm that observes the
  normal transactions and reports the per-feature attribution that closes the gaps
  and turns the signature into something supportable.

## What is staged, and what is not

The company, the CFO, the desk and every number are invented, sized from 2026
blended token pricing. What is not invented is the shape of the problem: a
metered cost with three sources, a budget signed in good faith, and a
certification that requires support the books cannot give. The desk is a
costume; the seat is real.

## The three testimonies

| who says | tokens, November | dollars |
| --- | --- | --- |
| the vendor invoice | 246.5M | 1,897,600 |
| the internal meter | 237.8M | ≈ 1,831,060 |
| engineering's estimate | about 200M | — |

The gaps have owners even before the map names them: the 8.7M the vendor billed
that the meter never saw (parallel prefetch, retries, scaffolding), and the
untagged 21.1M on the meter itself. Together, 29.8M tokens — 229,460 for the
month, 2.75M annualized — with no cost centre.

## The ironic circle

Token spending's whole promise is that more tokens means more goods. The one
document where that promise has to prove itself is the cost-of-goods statement.
Here, it proves the opposite: inference up 9.1% month over month against revenue
up 2.0% — a dollar thirteen of tokens for every new dollar of service revenue,
before hosting, support and the rest. The statement was built to show the
thesis working. It convicts it instead.

## The monitor

The desk has a shortcut that points at nothing — a monitor that was never
switched on. The reveal switches it on: it has been observing the normal
transactions all along, and its report attributes every token to a feature, every
feature to an invoice line, a budget line and the exact cell it made in the
workpaper. The three testimonies fold into one stream; nothing is erased, and the
untagged tokens are attributed rather than forgiven. The last edge lands on the
certification, and the signature gets its support.

## What it costs without it

Two months over a signed budget is an incident with a recurrence. A
certification signed over an unexplained line item is a claim without support,
and the first audit that finds the gap finds the signature first. The instrument
is cheaper than the gap: attribution is a table, not an argument.

## Building

```sh
npm ci
npm run build   # tsc --noEmit && vite build
npm run preview
```

The site is a single-page Vite + React + Tailwind v4 app. The desktop uses a
vendored **nostalgia-ui** component set (`src/components/ui/retro-*`) built on
`@ui-sdk`, and ships to GitHub Pages from `dist/`. Production builds mount at
`/le.cogs/`; dev keeps the root.
