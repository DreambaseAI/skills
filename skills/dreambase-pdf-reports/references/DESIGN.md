# Dreambase PDF Report Design System (DESIGN.md)

How every Dreambase PDF report looks, reads and is built. Give this file to any designer or AI agent making a report. For what goes on each Observability page, read `observability/DESIGN.md` after this one.

**Source:** measured from five Dreambase reports printed from Chrome on 2026-12-03 (row level security, plan limits, database performance, egress, and the combined four-page Observability report). Sizes and colors are the values in the PDFs, not estimates. All measurements are CSS pixels at 96 per inch, so a US Letter page is 816 × 1056.

**In one line:** a white page with warm near-black type, one Geist headline, a row of four numbers, one chart and one table drawn with hairlines, and three numbered fixes.

## Contents

1. Report architecture
2. Page layout
3. Color
4. Typography
5. Components
6. Charts
7. Writing
8. Building and printing
9. Don't

---

## 1. Report architecture

### Levels

| Level | What it is | Example |
|---|---|---|
| Product | The Dreambase area the report belongs to. Shown in the header beside the logo | Observability |
| Report | One PDF file. Either one focus report or a combined report | "Dreambase Observability Report" |
| Focus report | One category on one page. Answers one question | Egress report |
| Section | A labelled block on the page | KPIs, chart, table, fixes |

A **focus report** is one page about one category. A **combined report** is several focus pages in a fixed order with the same header and date on every page and `n / N` page numbers. There is no cover page, table of contents or summary page. The first focus page is the first page.

### The reading order

Every focus page has the same five parts in the same order. Readers learn the layout once and can then scan any report.

| Part | Job | Size |
|---|---|---|
| Title block | Says what is wrong in one or two sentences | Eyebrow, title, lead |
| KPI row | Sizes the problem with four numbers | Always four |
| Evidence | Shows the shape of the problem | One chart |
| Detail | Lists the specific items behind the chart | One table, 5 to 7 rows |
| What to fix first | Tells the reader what to do | Three numbered fixes |

Keep to one chart and one table. A second chart is allowed only as a small breakdown that sits beside the first one and shares its section (see the egress report). If a category needs more than that, it is two categories.

### One page per category

A focus report always fits on one Letter page. This forces the report to rank: the top rows, the top three fixes. When content runs long, cut rows, don't shrink type and don't add a page.

- Tables: 5 to 7 rows.
- Bar lists: at most 9 rows.
- Fixes: exactly three. Only the fix that needs it gets a code block, and at most one per page.

---

## 2. Page layout

| | Value |
|---|---|
| Page | US Letter, 816 × 1056 |
| Side margins | 58 |
| Content width | 700 |
| Header rule | y = 82 |
| Footer rule | y = 987 |
| Usable height between rules | about 900 |

For A4 (794 × 1123) keep the 58 margins, let the content width become 678, and move the footer rule to y = 1054. Don't rescale type.

### Vertical positions on a focus page

Text positions are baselines. These are the same on every page down to the KPI row. Below that, sections flow.

| Element | y |
|---|---|
| Logo top (20 tall) | 48 |
| Product name and date | 61 |
| Header rule | 82 |
| Report eyebrow | 114 |
| Title | 147 |
| Lead, line 1 and line 2 | 171, 189 |
| KPI top rule | 214 |
| KPI label, value, note | 236, 263, 281 |
| First section eyebrow | 314 |
| Footer rule | 987 |
| Footer text | 1009 |

### Spacing

- Between sections: about 34 from the bottom of one block to the next section eyebrow.
- Section eyebrow to its content: 20 to 27.
- KPI columns: four columns of 157 with a 24 gap.
- Table rows: 27 apart.
- Bar rows: 24 to 25 apart.
- Fix items: 57 tall with a one-line description, 72 with two lines.
- Lead: wraps at about 560 wide (80% of the content width). Fix descriptions wrap at about 505.

Everything is left-aligned to the 58 margin. Numbers in tables are right-aligned. Nothing is centered.

---

## 3. Color

Reports are light only. The palette is warm: grays lean slightly yellow, and black is never `#000`.

```css
:root {
  /* Paper and ink */
  --paper: #ffffff;
  --ink: #111110;
  --body: #3c3c39;
  --muted: #6b6b66;
  --subtle: #8a8a85;
  --faint: #a3a39e;
  --logo-ink: #202221;

  /* Lines and fills */
  --rule-strong: #111110;
  --rule: #ecece8;
  --rule-soft: #f2f2ee;
  --divider: #d9d9d4;
  --grid: #e7e7e3;
  --track: #efefeb;
  --code-bg: #f5f5f2;

  /* Meaning */
  --good: #0d9f5f;
  --warn: #ec7b10;
  --warn-ink: #d9620a;
  --critical: #e92408;
}
```

### Text

| Token | Hex | Use |
|---|---|---|
| `--ink` | `#111110` | Title, KPI values, table identifiers and numbers, fix titles |
| `--body` | `#3c3c39` | Lead paragraph, sentences in table cells, code |
| `--muted` | `#6b6b66` | KPI labels, fix descriptions, legend labels, bar summaries |
| `--subtle` | `#8a8a85` | Eyebrows, column headers, KPI notes, axis labels, the date, "Medium" risk |
| `--faint` | `#a3a39e` | Footer text, the limit in `412 GB / 250 GB` |
| `--logo-ink` | `#202221` | The product name beside the logo. Matches the wordmark |

### Lines and fills

| Token | Hex | Use |
|---|---|---|
| `--rule-strong` | `#111110` | The 1px rule above each KPI. The only dark line on the page |
| `--rule` | `#ecece8` | Header rule, footer rule, the line under table column headers, code block border |
| `--rule-soft` | `#f2f2ee` | Lines between table rows and between fixes |
| `--divider` | `#d9d9d4` | The short vertical line after the logo, the chart baseline |
| `--grid` | `#e7e7e3` | Dashed chart gridlines |
| `--track` | `#efefeb` | The empty part of a capacity bar |
| `--code-bg` | `#f5f5f2` | Code block fill |

### Meaning

Three colors carry meaning, and each has one job.

| Color | Hex | Means | Where |
|---|---|---|---|
| Green | `#0d9f5f` | Good, protected, within the plan, an improvement | Chart lines and bars for healthy data, impact labels that save or improve |
| Orange (fill) | `#ec7b10` | Warning, near or over a limit, weak | Bars, chart lines past a quota, quota lines |
| Orange (text) | `#d9620a` | The same, as text | KPI values, overage amounts, "High" risk, "Passed" |
| Red | `#e92408` | Critical, exposed, will cause an outage | KPI values, "Critical" risk, threshold lines, peak markers, impact labels that close a critical issue |
| Gray | `#8a8a85` | Medium or informational | "Medium" risk, neutral states |

Orange text uses the darker `#d9620a` because `#ec7b10` is too light to read at 10px on white. Fills and lines use `#ec7b10`.

The bright brand greens (`#14EC77`, `#00F065`) are not used in report content. They wash out on white paper. They appear only inside the logo file.

### Category series

Use these only when a chart splits one total into unrelated categories (for example egress by service). Assign them in this order and keep gray for "other".

| Order | Hex | |
|---|---|---|
| 1 | `#0d9f5f` | Green |
| 2 | `#21b5c4` | Teal |
| 3 | `#b8c93a` | Lime |
| 4 | `#9c4fd1` | Purple |
| Last | `#a3a39e` | Gray, always "other" |

More than four named categories plus "other" is too many for one bar. Group the rest into "other". Orange and red are never series colors, because on these pages they always mean a problem.

### Coloring a KPI value

A KPI value is ink by default. Color it only when the number itself is the problem.

- Red: something is exposed, failing or dropped (`7` tables without RLS, `97%` peak CPU, `12,480` messages dropped).
- Orange: a warning, an overage or money owed (`8` weak policies, `$55.03` overage, a grade of `58`).
- Ink: a neutral size or count (`1.18M` rows, `4` quotas near the limit).
- Green is not used on KPI values. Reports are sent when something needs attention.

---

## 4. Typography

Two families. Load both.

| Font | Where |
|---|---|
| **Geist** | Title, lead, KPI labels and values, sentences, fix titles and descriptions, footer |
| **Geist Mono** | Eyebrows, column headers, every identifier (project, table, bucket, query), every number in a table or bar row, KPI notes, legends, axis labels, code, impact labels, page numbers |

```css
--sans: "Geist", "Helvetica Neue", Arial, sans-serif;
--mono: "Geist Mono", Menlo, ui-monospace, monospace;
```

Inter is not used in reports. If Geist Mono fails to load, Menlo is the fallback. Check the printed PDF's fonts before sending it.

### Type scale

| Use | Font | Size / weight | Line height | Tracking | Color |
|---|---|---|---|---|---|
| Title | Geist | 26 / 600 | 30 | `-0.03em` | ink |
| KPI value | Geist | 20 / 600 | 24 | `-0.02em` | ink, orange or red |
| KPI value unit (`GB`, `ms`, `M`) | Geist | 16 / 600 | | | same as the value |
| Lead | Geist | 12 / 400 | 18 | normal | body |
| Fix title | Geist | 11.5 / 600 | 16 | normal | ink |
| Body: table sentences, bar labels, breakdown labels | Geist | 10.5 / 400 | 14 | normal | body or ink |
| Fix description | Geist | 10.5 / 400 | 15 | normal | muted |
| Risk label, "Passed", run-out dates | Geist | 10.5 / 600 | 14 | normal | by meaning |
| KPI label | Geist | 10 / 400 | 14 | normal | muted |
| Footer | Geist | 8.5 / 400, "Dreambase" in 600 ink | 12 | normal | faint |
| Table and bar numbers | Geist Mono | 10.5 / 400, key column 700 | 14 | normal | ink |
| Identifiers in tables | Geist Mono | 10 / 400 | 14 | normal | ink |
| Product name in header | Geist Mono | 9.5 / 700, UPPERCASE | | `0.15em` | logo-ink |
| Impact label | Geist Mono | 9.5 / 700 | 16 | normal | green, orange or red |
| Code | Geist Mono | 9 / 400 | 14 | normal | body |
| Number in the fix circle | Geist Mono | 9 / 700 | | | white |
| Section eyebrow | Geist Mono | 8.5 / 400, UPPERCASE | 12 | `0.14em` | subtle |
| Column header, date | Geist Mono | 8.5 / 400, UPPERCASE | 12 | `0.1em` | subtle |
| KPI note, legend, axis label | Geist Mono | 8.5 / 400 | 12 | normal | subtle (legend: muted) |

Rules that come out of this:

- There is one big thing per page: the 26px title. KPI values at 20px are second. Everything else is 12px or smaller.
- Bold is rare. It marks the title, KPI values, fix titles, the key number column in a table, and labels that carry meaning.
- Uppercase is only for mono eyebrows, column headers, the product name and the date.
- Use `font-variant-numeric: tabular-nums` on Geist numbers and `text-wrap: pretty` on the lead and fix descriptions.
- The smallest size is 8.5px (about 6.4pt). Don't go below it.

---

## 5. Components

Class names refer to `assets/report-template.html`.

### Header (`.page-header`)

The same on every page of a report.

- Logo: `dreambase-logo-light.svg`, 20 tall (about 134 wide), top at y = 48, left edge at the margin.
- Divider: 1 × 20 vertical line in `--divider`, 10 to the right of the logo.
- Product name: 11 right of the divider. Mono 9.5 / 700, uppercase, `0.15em`, `--logo-ink`. For example `OBSERVABILITY`.
- Date: right-aligned, mono 8.5 uppercase, `--subtle`. Format `DEC 3, 2026`. This is the day the report was made.
- Rule: 1px `--rule` across the content width at y = 82.

### Title block

- **Eyebrow** (`.eyebrow`): `FOCUS REPORT · <CATEGORY>`, for example `FOCUS REPORT · PLAN LIMITS`. The separator is a middle dot with a space on each side.
- **Title** (`h1`): the category name followed by "report", in sentence case. "Row level security report", "Plan limits report".
- **Lead** (`.lead`): one or two sentences, at most two lines. See Writing.

### KPI row (`.kpis`)

Four columns, always. Each column:

1. A 1px `--rule-strong` line across the column's full width.
2. Label: Geist 10, muted, sentence case. Two to four words.
3. Value: Geist 20 / 600, colored by the rules in Color. Units such as `GB`, `ms` and `M` are set at 16. Currency and percent signs stay at 20.
4. Note: mono 8.5, subtle, lowercase. Gives the context that makes the number meaningful: the limit, the previous value, the date or the scope.

Order the four from the headline number to the consequence. The first KPI should be the number in the lead.

Value formats: `7`, `1.18M`, `58`, `$55.03`, `412 GB`, `97%`, `1,840 ms`, `114 / 120`.
Note formats: `of 250 GB included`, `was 320 ms`, `day 19 of 30`, `passed on Nov 27`, `aurora-prod · was 71`.

### Section head (`.section-head`)

An uppercase mono eyebrow on the left that names what the block shows, and an optional legend on the right on the same line.

- Eyebrows describe the data, with its scope or time range: `CPU, LAST 14 DAYS`, `USAGE AGAINST PLAN`, `TABLES THAT NEED A FIX`.
- Legend items: mono 8.5 muted, 16 apart. Swatches are an 8 × 8 square with a 2 radius for bars, a 10 × 2 dash for lines, and a round dot for point markers. A hatched swatch stands for overage.
- Every color and pattern used in the block appears in the legend, because a printed page has no tooltips.

### Table

- No outer border, no fills, no zebra rows.
- Column headers: mono 8.5 uppercase `0.1em`, subtle, with a 1px `--rule` line beneath.
- Rows: 27 tall, separated by 1px `--rule-soft`. No line under the last row.
- Identifier columns (table, project, bucket, query): mono 10, ink.
- Sentence columns: Geist 10.5, body.
- Number columns: mono 10.5, ink, right-aligned with a right-aligned header. Make the one column the table is sorted by bold.
- The last column is right-aligned and holds the verdict: a risk label, a cost, a yes/no.
- Sort by the column that matters most, worst first.
- 3 to 5 columns. The first is the widest.

**Risk labels** are Geist 10.5 / 600, right-aligned, with no pill or background:

| Label | Color |
|---|---|
| Critical | `#e92408` |
| High | `#d9620a` |
| Medium | `#8a8a85` |

### What to fix first (`.fixes`)

Every focus page ends with this section. The eyebrow is always `WHAT TO FIX FIRST`.

Each fix is a row with three columns:

- **Number**: a 16px `--ink` circle with a white mono 9 / 700 digit.
- **Body**, starting 34 from the margin:
  - Title: Geist 11.5 / 600. An instruction that starts with a verb. "Add an index for the orders lookup".
  - Description: Geist 10.5, muted, at most two lines. Says why, and what to do.
  - Optional code block: fill `--code-bg`, 1px `--rule` border, 6 radius, about 9 × 10 padding, mono 9 / 14, body color. One to three lines of SQL or a command the reader can run as is.
- **Impact label**: right-aligned on the title's line, mono 9.5 / 700. States the result in a few words.

Fixes are separated by 1px `--rule-soft` lines, with one above the first fix.

| Impact color | Use | Examples |
|---|---|---|
| Red | Closes a critical issue or prevents an outage | `Closes 7 critical issues`, `Avoids downtime`, `Cuts ~38% of load` |
| Green | Saves money, improves a score, fixes a failure | `Saves ~$12 a month`, `Security grade 58 → 84`, `Fixes failing reads` |
| Orange | Moves a warning metric back toward normal | `p95 1,840 → ~40 ms`, `Peak 114 → ~40 conns` |

Order fixes by urgency, not by effort. The first fix is the one that removes the most risk.

### Footer (`.page-footer`)

- Rule: 1px `--rule` at y = 987. Text baseline at y = 1009.
- Left: `Created in Dreambase · dreambase.com`. "Dreambase" is 600 in ink. The rest is faint.
- Right: one line that states the scope or the source of the data, then the page number.
  - `Aurora organization · Pro plan · billing period Nov 15 – Dec 14`
  - `aurora-prod · Medium compute · last 14 days`
  - `Scanned all public tables through the Data API`
- Page number: mono, `n / N`, for example `2 / 4`. A single focus report shows `1 / 1`.

---

## 6. Charts

Charts are inline SVG or plain CSS. They print as vectors and need no chart library. A report page has no hover, so every value a reader needs is printed: in the legend, beside the bar, or in the table below.

### Shared rules

- **Size**: a full-width chart is 700 wide with a plot area about 150 tall. Beside a breakdown, the chart is 401 wide and the breakdown takes the rest after a 32 gap.
- **Y axis**: labels in a 34 to 40 gutter on the left, mono 8.5 subtle, right-aligned, with units (`100%`, `400 GB`). Three or four ticks, including zero.
- **X axis**: three to five date labels in mono 8.5 subtle. The first is left-aligned to the plot edge and the last is right-aligned to it.
- **Gridlines**: horizontal only, 1px `--grid`, dashed `3 3`. The zero line is a solid 1px `--divider`. No vertical gridlines, no axis lines, no frame.
- **Lines**: 1.5px, round joins and caps.
- **Area under a line**: the line's color at 8% opacity, flat, with no gradient.
- **Limit or threshold**: a 1px dashed (`4 3`) horizontal line. Orange for a plan quota, red for a danger threshold. Label it in mono 8.5 in the same color, placed just above the line: `250 GB included`, `90% CPU`.
- **Past the limit**: the line changes from green to orange where it crosses a quota.
- **Projection**: dashed (`4 3`) in the color of the state it is heading into. No area fill under a projection.
- **Peaks**: a filled 3px-radius dot in red with a 1px white outline on each point above a threshold.
- **Bars**: 8 tall with a 4 radius on the outer ends. Segments are separated by a 2px white gap. The bar track is `--track`.
- **Legend**: in the section head, right-aligned. See Components.
- **Alt text**: give each SVG `role="img"` and an `aria-label` that states the finding, so the PDF stays readable by screen readers.

### Chart patterns

| Need | Pattern | Details |
|---|---|---|
| A metric over time against a danger threshold | **Threshold line chart** | Full width. Green line with an 8% area fill. Dashed red threshold with a label. Red dots on each peak above it |
| A running total against a quota, with a forecast | **Cumulative line with projection** | Green until the quota, orange after. Dashed orange quota line with a label. Dashed orange projection to the end of the period. Area fill only under actual data |
| Usage against a limit, for many items | **Capacity bar list** | One row per item: name and scope, an 8px bar, `used / limit`, then the overage amount or the percent used |
| The same split compared across items | **Stacked bar list** | One row per item: mono name, an 8px bar split into colored segments, and a mono summary on the right |
| How one total divides into categories | **Breakdown bar with a list** | One segmented 8px bar using the category series, with a list below: swatch, name, amount, share |

**Capacity bar** (`.capacity-bar`):

- Under 80% of the limit: a green fill on the gray track. Legend label "Included".
- 80% to 100%: an orange fill on the gray track. Legend label "Near limit". The right column shows the percent used in muted mono.
- Over the limit: the bar's full length stands for the usage. The part up to the limit is solid orange. The part past the limit is hatched: 45° stripes of orange and white, 2px each, after a 2px gap. Legend label "Overage". The right column shows the overage cost in bold orange mono (`+$14.58`).
- Sort rows with items over the limit first, by overage cost, then items near the limit by percent used.

```css
.hatch { background: repeating-linear-gradient(135deg, #ec7b10 0 2px, #fff 2px 4px); }
```

**Stacked bar list** (`.bar-row.by-project`): the name column is 120 wide, the bar is 362 wide, and the summary is right-aligned in muted mono. Segment order is fixed, good first: green, then orange, then red. The summary spells out the counts: `5 exposed · 6 weak · 48 tables`, or `all protected · 24 tables` when the bar is all green.

**Breakdown list** (`.breakdown`): a Geist 10.5 heading in ink ("Where it goes"), then the bar, then rows 21 apart with an 8px swatch, the name in Geist 10.5 ink, the amount in muted mono and the share in subtle mono, right-aligned.

### Don't use

Pie or donut charts, gauges or rings (the app uses them, reports print the score as a number), 3D, gradients, drop shadows, more than one y axis, rotated axis labels, or a legend below the chart.

---

## 7. Writing

Reports are read by someone who didn't ask a question first, so the page has to make its own point.

### The lead

One or two sentences, at most two lines. State what was found, with the numbers, then what it leads to.

- "7 tables in 3 projects can be read by anyone with your public API key, including gift cards, invoices and webhook secrets. 8 more have policies that are too open or block your app."
- "aurora-prod ran above 90% CPU on 6 of the last 14 days. During those peaks, checkout requests took up to 4.2 seconds and 12,480 realtime messages were dropped."

Don't open with "This report shows" or describe the report. Don't hedge.

### Rules

- Write the way a person would say it. Plain words, concrete nouns, real numbers.
- Speak to the reader as "you" and "your". Name the organization or project when the finding is about one of them.
- Explain the consequence in the reader's terms: "A full disk puts the database in read-only mode and writes fail."
- No filler, no marketing words ("unlock", "empower", "leverage", "seamless"), no emoji, no exclamation marks.
- Fix titles are instructions that start with a verb: "Turn on RLS for the 7 exposed tables", "Set a budget alert for the organization".
- Use "about" or `~` for estimates: "in about 9 days", `Saves ~$12 a month`.

### Casing

- **Sentence case** for the title, KPI labels, fix titles, table cells and risk labels.
- **UPPERCASE mono** for eyebrows, column headers, the product name and the date.
- **lowercase mono** for KPI notes and bar summaries: `readable with the anon key`, `all protected · 24 tables`.
- Identifiers keep their own case: `aurora-prod`, `public.webhook_secrets`.

### Formats

| Kind | Format |
|---|---|
| Money | `$55.03`. Additions as `+$27.95`. Monthly as `~$12 a month` |
| Usage against a limit | `412 GB / 250 GB`, `640 / 500`, `108.6K / 100K` |
| Large numbers | `1.18M`, `84K` in KPIs and summaries. Exact with commas in tables: `902,114` |
| Time | `412 ms`, `1,840 ms`, `4.2 seconds` in sentences |
| Percent | `97%`, `38%` |
| Change | `58 → 84`, `was 71`, `was 320 ms` |
| Dates | `DEC 3, 2026` in the header. `Nov 27`, `Dec 12` elsewhere. Ranges with an en dash: `Nov 15 – Dec 14` |
| Separator | A middle dot with spaces: `aurora-prod · was 71` |
| Missing or not applicable | An em dash `—` in table cells only |

---

## 8. Building and printing

Reports are HTML printed to PDF by Chrome. Start from `assets/report-template.html`.

- One `.page` element per page: 816 × 1056, `overflow: hidden`, `break-after: page`.
- `@page { size: 8.5in 11in; margin: 0; }`. The page's own padding supplies the margins.
- `print-color-adjust: exact` on the root, or Chrome drops background fills (bars, the code block, the fix circles).
- Load Geist and Geist Mono (400, 500, 600, 700). Wait for fonts before printing. With headless Chrome, `--virtual-time-budget=8000` is enough.
- Reference the logo as a file or inline the SVG. Don't rasterize it.
- Turn off Chrome's own header and footer (`--no-pdf-header-footer`).
- In a combined report, repeat the header and footer inside each `.page` and write the page numbers yourself.
- File names: `Dreambase <Category> Report.pdf`, for example `Dreambase Egress Report.pdf`. The combined file is `Dreambase Observability Report.pdf`. Set the HTML `<title>` to the same name, because Chrome uses it as the PDF title.

After printing, open the PDF and check that the page count matches the number of categories, nothing overlaps the footer, and the fonts are Geist and Geist Mono.

---

## 9. Don't

- No dark pages, cards, panels, shadows, gradients or rounded containers. The only rounded shapes are bars, swatches, the code block and the fix circles.
- No bright brand green outside the logo.
- No colored backgrounds behind text, pills or badges for status. Status is colored text.
- No icons or emoji. The invader may mark agent-written content, and that is the only illustration.
- No second page for one category, and no shrinking type to make content fit.
- No chart without a printed legend or direct labels.
- No orange or red for anything that isn't a problem.
- No invented numbers. If a value is unknown, leave the row out or use `—`.
