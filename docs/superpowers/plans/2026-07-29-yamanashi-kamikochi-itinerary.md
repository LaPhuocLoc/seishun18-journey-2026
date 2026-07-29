# Yamanashi–Kamikochi Itinerary Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the obsolete Seishun 18 website with the confirmed four-day 9–12 August 2026 Yamanashi–Kamikochi itinerary.

**Architecture:** Keep the existing static HTML application and its compressed Markdown runtime. Add `plan.md` as the canonical itinerary source and a deterministic Node script that embeds it into `index.html`; retain the tooltip dictionary and browser-local checklist/notes state.

**Tech Stack:** HTML, CSS, vanilla JavaScript, Node.js built-ins (`fs`, `zlib`), Node test runner via the existing CommonJS test.

## Global Constraints

- Do not present 青春18きっぷ as part of the trip.
- Preserve existing editing, checklist, notes, import/export, search, print, and responsive behavior.
- Use exactly four itinerary days: 9, 10, 11, and 12 August 2026.
- Use the confirmed last 上高地 bus at 17:55 and 松本 arrival at 19:54.
- Mark 上高地 bus tickets and the 20:10 松本 return train as not booked.
- Do not modify or remove unrelated untracked assets.

---

### Task 1: Lock the new itinerary contract in tests

**Files:**
- Modify: `tests/place-names.test.cjs`

**Interfaces:**
- Consumes: `place-names.js`, `plan.md`, and the `PLAN_GZIP_BASE64` constant in `index.html`.
- Produces: assertions for the new itinerary, source/embed equality, and Japanese place-name coverage.

- [ ] **Step 1: Add failing assertions**

Add assertions that:

```js
assert.equal(markdown, sourcePlan);
for (const required of [
  '2026/08/09', '2026/08/10', '2026/08/11', '2026/08/12',
  '17:55', '19:54', 'あずさ60号', '20:10',
  'https://aprecio.co.jp/shop/kai/',
  'https://maps.app.goo.gl/4XNfZHW6SN4nD1io8',
  'https://maps.app.goo.gl/XmRwBM3mUhkfhsPg7',
]) assert.ok(markdown.includes(required));

for (const stale of ['青春18きっぷ', '横尾', '奈良井', '勝沼']) {
  assert.ok(!markdown.includes(stale));
}
```

Also assert that `tokenizePlaceNames('竜王駅 → 昇仙峡滝上 → 仙娥滝')` recognizes all three names.

- [ ] **Step 2: Run the test and confirm failure**

Run: `node tests/place-names.test.cjs`

Expected: FAIL because `plan.md` and the new place names do not exist yet.

- [ ] **Step 3: Commit the test contract**

```bash
git add tests/place-names.test.cjs
git commit -m "test: define four-day itinerary contract"
```

### Task 2: Add the canonical itinerary and embed utility

**Files:**
- Create: `plan.md`
- Create: `scripts/embed-plan.cjs`
- Modify: `index.html`

**Interfaces:**
- Consumes: UTF-8 Markdown from `plan.md`.
- Produces: a gzip Base64 payload assigned to `PLAN_GZIP_BASE64` in `index.html`.

- [ ] **Step 1: Write `plan.md`**

Include numbered overview, booking, logistics, four day sections keyed as 9–12, and final safety/source sections. Include exact lodging links and all critical times from the global constraints.

- [ ] **Step 2: Add the embed script**

Implement:

```js
const fs = require('node:fs');
const zlib = require('node:zlib');

const plan = fs.readFileSync('plan.md', 'utf8');
const html = fs.readFileSync('index.html', 'utf8');
const payload = zlib.gzipSync(Buffer.from(plan)).toString('base64');
const next = html.replace(
  /const PLAN_GZIP_BASE64 = '[^']+';/,
  `const PLAN_GZIP_BASE64 = '${payload}';`
);
if (next === html) throw new Error('PLAN_GZIP_BASE64 assignment was not found');
fs.writeFileSync('index.html', next);
```

- [ ] **Step 3: Run the embed script**

Run: `node scripts/embed-plan.cjs`

Expected: `index.html` contains the gzip payload for the exact current `plan.md`.

### Task 3: Refresh the four-day website shell

**Files:**
- Modify: `index.html`
- Modify: `place-names.js`

**Interfaces:**
- Consumes: numbered sections 9–12 from the embedded Markdown.
- Produces: four itinerary tabs, new overview mappings, four note cards, and tooltips for the new place names.

- [ ] **Step 1: Update visible shell copy**

Replace the old title, brand, date range, stats, route stations, side navigation, and footer. Remove the infographic trigger and dialog markup.

- [ ] **Step 2: Update runtime mappings**

Use itinerary IDs `[9, 10, 11, 12]`, `currentItineraryDay = 9`, four `dayMeta` entries, a new local-storage key, and four notes labels.

- [ ] **Step 3: Update styling and event bindings**

Change `.day-switcher` to four columns and remove infographic-only event bindings so initialization cannot reference deleted elements.

- [ ] **Step 4: Extend place-name coverage**

Add canonical entries for 一之江駅, 新宿駅, 高尾駅, 甲府駅, 竜王駅, 昇仙峡滝上, グリーンライン昇仙峡, 昇仙峡ロープウェイ, 仙娥滝, 石門, 覚円峰, 弥三郎岳, 金櫻神社, 荒川ダム, 松本駅, and アプレシオ 甲斐竜王店.

- [ ] **Step 5: Run the automated test**

Run: `node tests/place-names.test.cjs`

Expected: PASS.

### Task 4: Verify the finished page

**Files:**
- Verify: `index.html`
- Verify: `plan.md`

**Interfaces:**
- Consumes: the finished static site.
- Produces: evidence that content and runtime behavior are complete.

- [ ] **Step 1: Run static checks**

Run:

```bash
node tests/place-names.test.cjs
rg -n "Seishun|青春18|横尾|奈良井|勝沼" index.html plan.md
```

Expected: tests pass and the stale-content search returns no itinerary/visible UI matches.

- [ ] **Step 2: Start a local static server**

Run: `python -m http.server 8765`

Expected: the site is available at `http://127.0.0.1:8765/`.

- [ ] **Step 3: Browser smoke test**

Open the page, select each of the four itinerary tabs, and verify the corresponding date, lodging, deadlines, and last-bus section render without console errors.

- [ ] **Step 4: Review the diff**

Run: `git diff --check` and `git status --short`.

Expected: no whitespace errors; only the itinerary source, HTML, dictionary, tests, scripts, and planning documents are modified.

