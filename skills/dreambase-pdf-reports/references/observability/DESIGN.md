# Dreambase Observability Reports (DESIGN.md)

What goes on each Observability report page. Read `../DESIGN.md` first: it defines the page, colors, type and components used here. This file covers the report family, the four categories, and how to add another.

All example values come from the sample reports, which use a made-up organization called Aurora. They show the format and the level of detail. Replace them with real data.

## Contents

1. The Observability report family
2. What every focus page shares
3. Row level security report
4. Plan limits report
5. Database performance report
6. Egress report
7. The combined report
8. Adding a category

---

## 1. The Observability report family

Dreambase Observability watches a team's Supabase organizations and projects: security, capacity, performance and cost. An Observability report takes one of those areas and turns it into a page someone can act on without opening the app.

| Category | Question it answers | Scope | Time range | Main chart |
|---|---|---|---|---|
| Row level security | Which tables can be read by people who shouldn't read them? | All projects in the organization | Now (a scan) | Stacked bar list by project |
| Plan limits | Which plan quotas are passed or about to be, and what will it cost? | Organization, current billing period | Billing period to date, plus forecast | Capacity bar list |
| Database performance | Is the database keeping up, and what is slowing it down? | One project | Last 14 days | Threshold line chart |
| Egress | Where is the data transfer going, and how far over will it end? | Organization, current billing period | Billing period to date, plus forecast | Cumulative line with projection, plus a breakdown bar |

The header on every page reads `OBSERVABILITY` beside the logo.

---

## 2. What every focus page shares

| Part | Rule |
|---|---|
| Eyebrow | `FOCUS REPORT · <CATEGORY>` |
| Title | `<Category> report` in sentence case |
| Lead | The finding, with counts and names, then the consequence |
| KPIs | Four. The first repeats the headline number from the lead |
| Chart section | One eyebrow, one legend, one chart pattern from the design system |
| Table section | The specific items behind the chart, worst first |
| Fixes | `WHAT TO FIX FIRST`, three items, most urgent first |
| Footer | The scope of the data and the page number |

Names used across pages should match. If the lead says "aurora-prod", the chart, table and fixes use the same name in mono.

---

## 3. Row level security report

**Question:** which public tables are exposed through the API, and which policies are too weak or broken?

| | |
|---|---|
| Eyebrow | `FOCUS REPORT · ROW LEVEL SECURITY` |
| Title | Row level security report |
| File | `Dreambase RLS Report.pdf` |
| Footer scope | `Scanned all public tables through the Data API` |

**Lead pattern:** how many tables in how many projects are readable, naming the most sensitive ones. Then how many more have weak or broken policies.

> 7 tables in 3 projects can be read by anyone with your public API key, including gift cards, invoices and webhook secrets. 8 more have policies that are too open or block your app.

### KPIs

| Label | Example | Color | Note |
|---|---|---|---|
| Tables without RLS | `7` | Red | `readable with the anon key` |
| Weak or missing policies | `8` | Orange | `5 open to everyone · 3 empty` |
| Rows exposed | `1.18M` | Ink | `across 7 tables` |
| Security grade | `58` | Orange | `aurora-prod · was 71` |

The security grade is the 0 to 100 score for the worst project. Print it as a number. Color it orange below 70 and red below 40.

### Chart: public tables by project

Pattern: **stacked bar list**. Eyebrow `PUBLIC TABLES BY PROJECT`.

- One row per project, sorted with the most exposed first. Projects that are fully protected go last.
- Each bar is the project's public tables split into three segments, always in this order:

| Segment | Color | Legend label |
|---|---|---|
| RLS on with sound policies | Green `#0d9f5f` | Protected |
| RLS on but the policy is too open or missing | Orange `#ec7b10` | Weak policy |
| RLS off | Red `#e92408` | No RLS |

- All bars are the same length (362), so each one shows proportions inside a project. The table count in the summary gives the size.
- Summary on the right, in muted mono: `5 exposed · 6 weak · 48 tables`. When nothing is wrong: `all protected · 24 tables`.
- Layout: project name in mono 10.5 ink in a 120 column, the bar, then the summary right-aligned. Rows are about 24.5 apart.

### Table: tables that need a fix

Eyebrow `TABLES THAT NEED A FIX`. Seven rows at most, sorted by risk and then by sensitivity.

| Column | Width | Style | Example |
|---|---|---|---|
| Table | 152 | Mono 10, ink, with the schema | `public.webhook_secrets` |
| Project | 130 | Mono 10, ink | `checkout-service` |
| Rows | 57 | Mono 10.5, right-aligned | `902,114` |
| Problem | 309 | Geist 10.5, body. One short sentence | `No RLS. Codes and balances can be listed` |
| Risk | 52 | Geist 10.5 / 600, right-aligned, colored | `Critical`, `High`, `Medium` |

How to assign risk:

| Risk | When |
|---|---|
| Critical | No RLS on a table with secrets, money or personal data, or a policy that lets every user read every row of such a table |
| High | No RLS on a less sensitive table, or a policy that checks the role but not the user |
| Medium | RLS is on with no policies, so nothing is exposed but the app's own reads fail |

Problem sentences say what a stranger could do, not which setting is off: "Names, emails and totals are readable", "Select policy uses true, so every user sees every profile".

### Fixes

| Order | Pattern | Example title | Impact |
|---|---|---|---|
| 1 | Turn on RLS for the exposed tables. Include the SQL | Turn on RLS for the 7 exposed tables | Red: `Closes 7 critical issues` |
| 2 | Tighten open policies | Replace open policies with checks on the signed-in user | Green: `Security grade 58 → 84` |
| 3 | Add missing policies that break the app | Add read policies to audit_log | Green: `Fixes failing reads` |

If secrets were exposed, the first fix also says to rotate them, since they may already have been read.

```sql
alter table public.webhook_secrets enable row level security;
alter table public.gift_cards enable row level security;
```

---

## 4. Plan limits report

**Question:** which plan quotas has the organization passed, which will it pass before the period ends, and what does that cost?

| | |
|---|---|
| Eyebrow | `FOCUS REPORT · PLAN LIMITS` |
| Title | Plan limits report |
| File | `Dreambase Limits Report.pdf` |
| Footer scope | `Aurora organization · Pro plan · billing period Nov 15 – Dec 14` |

**Lead pattern:** how many quotas are passed and the cost so far. Then how many more will run out, and the one with the hardest consequence.

> Aurora is over 5 of its Pro plan quotas, adding $55.03 to this month so far. 3 more quotas will run out before the period ends, and aurora-prod's disk fills up in about 9 days.

### KPIs

| Label | Example | Color | Note |
|---|---|---|---|
| Quotas passed | `5` | Orange | `of 12 tracked` |
| Near a quota | `4` | Ink | `above 80%` |
| Overage so far | `$55.03` | Orange | `day 19 of 30` |
| Projected overage | `$85.24` | Orange | `if usage holds` |

### Chart: usage against plan

Pattern: **capacity bar list**. Eyebrow `USAGE AGAINST PLAN`. Legend: Included (green square), Near limit (orange square), Overage (hatched square).

- Show only quotas that are over the limit or above 80%. Nine rows at most.
- Sort: over the limit first, by overage cost, highest first. Then near the limit, by percent used, highest first.
- Four columns per row, rows about 24 apart:

| Column | Width | Content |
|---|---|---|
| Name and scope | about 230 | Quota name in Geist 10.5 ink, then the scope in mono 9 subtle: `org · mostly aurora-prod`, or a project name for per-project quotas. Truncate the scope with an ellipsis |
| Bar | 258 | The capacity bar, 8 tall |
| Usage | flexible, right-aligned | `412 GB / 250 GB` in mono 10.5: usage in ink, the slash and limit in faint |
| Result | 62, right-aligned | Over: the overage cost in bold orange mono, `+$14.58`. Near: the percent used in muted mono, `88%` |

- Over the limit: the full bar stands for the usage. Solid orange up to the limit, then a 2px gap, then orange hatching for the part past it. For 412 GB against 250 GB, the solid part is 250 ÷ 412 = 61% of the bar.
- Near the limit: solid orange to the percent used, on the gray track.
- "Scope" tells the reader who to talk to. `mostly <project>` names the project that uses the largest share of an organization-wide quota.

Quotas tracked: monthly active users, egress, cached egress, realtime peak connections, realtime messages, storage size, database size, edge function invocations and disk space used, plus any others on the plan.

### Table: forecast to end of period

Eyebrow `FORECAST TO END OF PERIOD`. Five rows at most: the quotas whose forecast changes the bill or causes an outage.

| Column | Width | Style | Example |
|---|---|---|---|
| Quota | 260 | Geist 10.5, ink. Add the project after a middle dot for per-project quotas | `Disk space used · aurora-prod` |
| Now | 81 | Mono 10.5, right-aligned | `412 GB` |
| Projected | 120 | Mono 10.5, right-aligned | `650 GB` |
| Runs out | 109 | Geist 10.5 / 600, right-aligned. A date in muted, or `Passed` in orange | `Dec 6` |
| Added cost | 130 | Mono 10.5 / 700 orange, right-aligned. Or the consequence when it isn't a cost | `+$36.00`, `Read-only` |

Sort by added cost, highest first, and put any row that ends in an outage last so it sits next to the fixes.

### Fixes

| Order | Pattern | Example title | Impact |
|---|---|---|---|
| 1 | The limit that causes an outage | Grow the aurora-prod disk before it fills | Red: `Avoids downtime` |
| 2 | The cheapest saving | Clean up old files in storage | Green: `Saves ~$1.35 a month` |
| 3 | A guard against surprise | Set a budget alert for the organization | Green: `Alert before $85.24` |

An outage always comes before a cost. Plan limit fixes rarely need a code block.

---

## 5. Database performance report

**Question:** is this project's database keeping up, what did users feel, and which queries cause it?

| | |
|---|---|
| Eyebrow | `FOCUS REPORT · PERFORMANCE` |
| Title | Database performance report |
| File | `Dreambase Performance Report.pdf` |
| Footer scope | `aurora-prod · Medium compute · last 14 days` |

This report is about one project. If several projects need it, make one page per project.

**Lead pattern:** how often the project ran hot, then what users experienced during those times.

> aurora-prod ran above 90% CPU on 6 of the last 14 days. During those peaks, checkout requests took up to 4.2 seconds and 12,480 realtime messages were dropped.

### KPIs

| Label | Example | Color | Note |
|---|---|---|---|
| Peak CPU | `97%` | Red | `6 days above 90%` |
| Slowest query p95 | `1,840 ms` | Orange | `was 320 ms` |
| Peak connections | `114 / 120` | Orange | `direct connections` |
| Messages dropped | `12,480` | Red | `realtime, during peaks` |

Thresholds: CPU is red at 90% and above. Connections are orange above 80% of the limit and red at the limit. A p95 that is several times its earlier value is orange. Anything dropped or failed is red.

### Chart: the metric over time

Pattern: **threshold line chart**, full width. Eyebrow `CPU, LAST 14 DAYS`. Legend: CPU (green dash), Above 90% (red dot).

- Plot: x from 92 to 758 (a 34 gutter for y labels), about 150 tall.
- Y axis: `0%`, `50%`, `100%`. X axis: five date labels across 14 days (`Nov 20`, `Nov 24`, `Nov 28`, `Dec 1`, `Dec 3`).
- Line: green `#0d9f5f`, 1.5px, with an 8% green area fill down to the baseline.
- Threshold: dashed red line at 90%, labelled `90% CPU` in red mono 8.5 at the right end, just above the line.
- Peaks: a red dot (3 radius, 1px white outline) on every point above the threshold.
- Use hourly points or finer, so daily peaks are visible. Don't smooth the line.

Chart the one metric that is hitting its limit. CPU is the default. Use memory, connections or disk IO instead when that is the constraint, and change the eyebrow, axis and threshold label to match.

### Table: slowest queries

Eyebrow `SLOWEST QUERIES`. Five rows, sorted by share of load.

| Column | Width | Style | Example |
|---|---|---|---|
| Query | 469 | Mono 10, ink. The normalized statement with `$1` placeholders, on one line | `select * from orders where customer_id = $1 order by created_at desc` |
| Calls | 52 | Mono 10.5, right-aligned | `1.2M` |
| Avg time | 73 | Mono 10.5, right-aligned | `412 ms` |
| Share of load | 106 | Mono 10.5 / 700, right-aligned | `38%` |

Share of load is the query's part of total database time. Shorten a long query with an ellipsis and keep the part that identifies it: the verb, the table and the filter.

### Fixes

| Order | Pattern | Example title | Impact |
|---|---|---|---|
| 1 | The query with the largest share. Include the SQL | Add an index for the orders lookup | Red: `Cuts ~38% of load` |
| 2 | The slowest query | Count events from a rollup table | Orange: `p95 1,840 → ~40 ms` |
| 3 | Connection or configuration pressure | Send serverless traffic through the pooler | Orange: `Peak 114 → ~40 conns` |

Descriptions give the cause and the expected result: "The query scans 210K rows on every call. An index brings it from 412 ms to about 3 ms."

```sql
create index concurrently orders_customer_created_idx
  on public.orders (customer_id, created_at desc);
```

---

## 6. Egress report

**Question:** how much data transfer has the organization used, where does it go, and where will the period end?

| | |
|---|---|
| Eyebrow | `FOCUS REPORT · EGRESS` |
| Title | Egress report |
| File | `Dreambase Egress Report.pdf` |
| Footer scope | `Aurora organization · Pro plan · uncached egress at $0.09 per GB` |

The template at `assets/report-template.html` is this report.

**Lead pattern:** usage against the included amount, then the main cause, then the forecast.

> Aurora has used 412 GB of egress so far, 162 GB over the 250 GB in the Pro plan. Most of it is full-size product images and unfiltered API reads. At this rate the period ends near 650 GB.

### KPIs

| Label | Example | Color | Note |
|---|---|---|---|
| Egress so far | `412 GB` | Orange | `of 250 GB included` |
| Over quota | `162 GB` | Orange | `passed on Nov 27` |
| Overage so far | `$14.58` | Orange | `day 19 of 30` |
| Projected overage | `$36.00` | Orange | `650 GB by Dec 14` |

When usage is still under the quota, the first value is ink, "Over quota" becomes "Left in plan", and the money KPIs show `$0.00` in ink.

### Chart: cumulative egress, with a breakdown

This section holds two blocks side by side under one eyebrow, `CUMULATIVE EGRESS, THIS PERIOD`. Legend: Used (green dash), Over quota (orange dash), Projected (orange dash).

**Left, 401 wide: cumulative line with projection.**

- Plot: a 40 gutter for y labels, then 361 wide and about 120 tall for the data, with headroom above the top gridline for the projection.
- Y axis: `0 GB`, `200 GB`, `400 GB`, `600 GB`. X axis: the first day, the midpoint and the last day of the billing period.
- Actual usage: a solid 1.5px line from the first day to today. Green until it crosses the quota, orange after. An 8% green area fill sits under the actual line only.
- Quota: a dashed orange line across the plot at the included amount, labelled `250 GB included` in orange mono 8.5 above the line near the left edge.
- Projection: a dashed orange line from today's value to the forecast on the last day. If the forecast stays under the quota, the projection is dashed green.

**Right, the remaining 267: breakdown bar with a list.**

- Heading "Where it goes" in Geist 10.5 ink, level with the top of the chart.
- One segmented 8px bar using the category series in order, with gray last.
- A list of up to five rows, 21 apart: swatch, service name, amount in muted mono, share in subtle mono.

| Service | Example | Share | Color |
|---|---|---|---|
| Storage | `239 GB` | `58%` | `#0d9f5f` |
| Database API | `99 GB` | `24%` | `#21b5c4` |
| Realtime | `45 GB` | `11%` | `#b8c93a` |
| Edge Functions | `21 GB` | `5%` | `#9c4fd1` |
| Auth and other | `8 GB` | `2%` | `#a3a39e` |

Sort services by amount. The largest takes the first series color.

### Table: biggest sources

Eyebrow `BIGGEST SOURCES`. Six rows, sorted by egress.

| Column | Width | Style | Example |
|---|---|---|---|
| Source | 276 | Mono 10, ink. Service, a middle dot, then the bucket, route, channel or function | `storage · product-images`, `rest · /orders?select=*` |
| Project | 191 | Mono 10, ink | `aurora-prod` |
| Egress | 81 | Mono 10.5 / 700, right-aligned | `186 GB` |
| Share | 71 | Mono 10.5, right-aligned | `45%` |
| Cached | 81 | Mono 10.5, right-aligned. `Yes`, `No`, or `—` where caching doesn't apply | `No` |

### Fixes

| Order | Pattern | Example title | Impact |
|---|---|---|---|
| 1 | The largest source | Resize and cache product images | Green: `Saves ~$12 a month` |
| 2 | The largest API read | Select only the columns you need from orders | Green: `Cuts ~45 GB a month` |
| 3 | The next source | Send fewer inventory updates over realtime | Green: `Cuts ~30 GB a month` |

Egress fixes are savings, so their impact labels are green. State savings in dollars when the price is known and in GB otherwise.

---

## 7. The combined report

The combined Observability report is the four focus pages in one file, `Dreambase Observability Report.pdf`.

| Page | Category | Why it is here |
|---|---|---|
| 1 | Row level security | Exposure comes first. It is the only category where waiting can't be undone |
| 2 | Plan limits | Outages and overages across every quota |
| 3 | Database performance | What users are feeling now |
| 4 | Egress | A closer look at the largest overage |

- Each page is the full focus page, unchanged. Don't merge pages or drop sections.
- The header, date and footer text style are the same on every page. The footer scope line changes per page.
- Page numbers read `1 / 4` to `4 / 4`.
- Leave out a category that has nothing to report, and renumber. Don't print an empty page.
- Order by severity when it differs from the default: a category with critical findings moves ahead of one with only warnings. Security stays first whenever it has findings.
- Values that appear on more than one page must agree. Egress on the plan limits page and on the egress page show the same usage, quota and overage.

---

## 8. Adding a category

A new Observability category (for example auth, storage, edge functions, indexing or backups) reuses the page and makes five choices.

1. **The question.** Write it as one sentence a project owner would ask. If it takes two sentences, split the category.
2. **Scope and time range.** Organization or one project. A scan of the current state, the last 14 days, or the billing period. Put both in the footer scope line.
3. **Four KPIs.** The headline count, a second count that widens it, the size of the impact, and the consequence or score. Color each by the rules in the design system.
4. **One chart pattern.** Match the question to a pattern:

| The question is about | Use |
|---|---|
| Parts of a whole across projects (protected or not, indexed or not) | Stacked bar list |
| Usage against limits | Capacity bar list |
| One metric over time against a threshold | Threshold line chart |
| A total that builds toward a quota | Cumulative line with projection |
| How one total divides | Breakdown bar with a list, beside another chart |

5. **One table and three fixes.** The table lists the specific items, worst first, with a verdict in the last column. The fixes follow the usual order: what removes risk, then what saves money or time, then what prevents a repeat.

Name the files and labels the same way as the others: eyebrow `FOCUS REPORT · <CATEGORY>`, title `<Category> report`, file `Dreambase <Category> Report.pdf`.
