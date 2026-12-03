---
name: dreambase-pdf-reports
description: >-
  Design and build Dreambase PDF reports: light, print-ready US Letter pages
  with the Dreambase logo header, an outcome-first title block, a four-KPI row,
  one chart, one table and a "What to fix first" list. Bundles the report
  design system (DESIGN.md), the Observability report family (row level
  security, plan limits, database performance, egress), a working HTML
  template and the official logo files. Use whenever the user asks for a
  Dreambase report, PDF, focus report, observability report, health, security,
  RLS, plan limits, quota, capacity, performance, egress or cost report, a
  printable or emailable summary of Supabase project data, wants an export "as
  a PDF", or asks what a Dreambase report should look like, even if they don't
  say "design".
---

# Dreambase PDF Reports

Dreambase reports are one-page documents that someone reads in an inbox, forwards to a teammate or prints. Each page answers three questions in order: what is wrong, how big is it, and what to do first. This skill holds the design system for those pages and the report types built on it.

Pick the files you need before you design anything, then read them in full.

| You are making | Read | Why |
|---|---|---|
| Any Dreambase PDF report | [`references/DESIGN.md`](references/DESIGN.md) | The report design system: page architecture, color, type, components, chart rules, writing and the build path |
| An Observability report (row level security, plan limits, performance, egress, or the combined report) | [`references/observability/DESIGN.md`](references/observability/DESIGN.md) as well | The report family: what each category shows, which chart it uses, its KPIs, table columns and example values |
| A new report category | Both, then follow "Adding a category" in the observability file | A new category reuses the same page and picks one chart pattern that fits its question |

Start from [`assets/report-template.html`](assets/report-template.html). It is a complete, printable page (the Egress report) with every token and component class defined. Replace the content and keep the shell.

If the user gives you a newer design file or a report they want matched, that wins over what is bundled here.

## How reports differ from the app and the website

The Dreambase app and website are dark. Reports are not, because they get printed, pasted into documents and read in email clients with white backgrounds. Don't carry the dark surfaces across, and don't lighten the app's colors by eye. Use the report tokens.

| | PDF reports | App and website |
|---|---|---|
| Background | White paper `#FFFFFF` | Near-black |
| Text | Warm near-black `#111110` | Off-white |
| Green | Deep green `#0D9F5F`, which stays readable on white | Bright green `#14EC77` / `#00F065` |
| Bright brand green | Only inside the logo | Buttons, links, charts |
| Structure | Hairline rules and white space | Cards on layered dark surfaces |
| Cards, shadows, rounded panels | None | Yes |
| Headings | Geist | Inter in the app, Geist on the website |
| Interaction | None. Everything a reader needs is printed on the page | Tooltips, hovers, toggles |

What stays the same: Geist and Geist Mono, mono for every identifier and number, green means good, orange means warning, red means critical, and plain writing with concrete numbers.

## The page in one look

```
┌────────────────────────────────────────────────────────────┐
│ [logo] │ OBSERVABILITY                         DEC 3, 2026 │  header
├────────────────────────────────────────────────────────────┤
│ FOCUS REPORT · EGRESS                                      │  eyebrow
│ Egress report                                              │  title
│ One or two sentences with the finding and the numbers.     │  lead
│                                                            │
│ ──────────   ──────────   ──────────   ──────────          │
│ Label        Label        Label        Label               │  four KPIs
│ 412 GB       162 GB       $14.58       $36.00              │
│ note         note         note         note                │
│                                                            │
│ SECTION EYEBROW                              ■ legend      │
│ [ the one chart for this category ]                        │  evidence
│                                                            │
│ SECTION EYEBROW                                            │
│ [ the one table: the rows behind the chart ]               │  detail
│                                                            │
│ WHAT TO FIX FIRST                                          │
│ ❶ Fix title                               Impact label     │  three fixes
│ ❷ Fix title                               Impact label     │
│ ❸ Fix title                               Impact label     │
├────────────────────────────────────────────────────────────┤
│ Created in Dreambase · dreambase.com        scope    1 / 4 │  footer
└────────────────────────────────────────────────────────────┘
```

One category fills one page. A combined report is those pages in a fixed order with a shared header and `n / N` page numbers.

## Building the PDF

1. Copy `assets/report-template.html` and the `assets/logos/` folder into the working directory.
2. Fill in real data. Draw charts as inline SVG so the PDF stays vector and needs no chart library.
3. Print with headless Chrome, which keeps the exact page size and background colors:
   ```bash
   "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new \
     --no-pdf-header-footer --virtual-time-budget=8000 \
     --print-to-pdf=report.pdf "file://$PWD/report.html"
   ```
   On Linux the binary is usually `google-chrome` or `chromium`.
4. Open the PDF and check it. Each category must fit on one page, and fonts must be Geist and Geist Mono, not a fallback.

If Chrome isn't available, hand over the HTML and say the PDF step still has to be run. Don't switch to a PDF library that redraws the layout, because the measurements in the design file are CSS pixels.

## Logos

All files are in [`assets/logos/`](assets/logos/). Copy the file into your output. Never redraw the logo, set the name in a font as a substitute, or trace it from memory.

| File | What it is | Use it for |
|---|---|---|
| `dreambase-logo-light.svg` | Green outline mark plus the DREAMBASE wordmark in `#202221`, 1489×223 | **The report header.** Any white or light page |
| `dreambase-wordmark-dark.svg` | The wordmark alone in `#202221`, 1170×136 | Light pages where the mark already appears nearby |
| `dreambase-mark-green` (SVG, PNG) | Solid green circle mark, 512×512 | A cover page, the PDF thumbnail, an email that links to the report |
| `dreambase-mark-outline-green` (SVG, PNG) | Outline mark in green, 512×512 | Small sizes, and next to a partner logo |
| `dreambase-invader-green` (SVG, PNG) | The invader mascot in green, 512×512 | Marking content written by the Dreambase agent |
| `dreambase-logo-white` (SVG, PNG) | Outline mark plus wordmark, all white, 1489×223 | Dark surfaces only: a dark cover or a dark email banner |
| `dreambase-wordmark-white.svg` | The wordmark alone, white, 1170×136 | Dark surfaces only |
| `dreambase-mark-outline-white` (SVG, PNG) | Outline mark in white | Dark surfaces only |

Logo rules:

- Report pages are white, so the header uses `dreambase-logo-light.svg` at 20px tall. Never put a white file on a white page.
- Don't recolor, stretch, rotate, outline, crop, or add a shadow.
- Keep clear space around it. The only thing that sits beside it is the product name after a hairline divider.
- The invader is a supporting mark for agent content. It never replaces the logo in the header.
- The logos are Dreambase trademarks. They are bundled so Dreambase reports look right. The repository's MIT license covers the skill text and template, not use of the marks for anything else.

## Before you hand over a report

- Every category fits on one Letter page, with nothing clipped by the footer.
- The lead states the finding with numbers, and each KPI repeats or supports it.
- There is one chart and one table per page, and both carry a mono uppercase eyebrow.
- Green, orange and red each mean one thing: good, warning, critical. Bright brand green appears only in the logo.
- Every identifier and number is in Geist Mono. Headings and sentences are in Geist.
- "What to fix first" has three fixes, ordered by urgency, each with an impact label.
- The footer names the scope and the page number.
- Copy is plain and concrete. No filler, no hype words, no emoji.
