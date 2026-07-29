# Yamanashi–Kamikochi 4-day itinerary redesign

## Goal

Replace the obsolete Seishun 18 five-day itinerary with the confirmed 9–12 August 2026 trip:

1. 9 August: 一之江 → 新宿 → 高尾 → 甲府 → 竜王 → 昇仙峡.
2. 10 August: 竜王 → 清里.
3. 11 August: 清里 → 野辺山 → 松本.
4. 12 August: 松本 → 新島々 → 上高地 → 松本 → 新宿/Tokyo.

The finished page must not present 青春18きっぷ as a ticket, budget, brand, or travel assumption.

## Content structure

The page keeps its existing static single-page architecture and interactive features:

- overview cards;
- four itinerary tabs;
- booking checklist;
- transport/logistics reference;
- editable personal notes;
- Japanese place-name tooltips.

The itinerary source will live in `plan.md`. A small build script will gzip that Markdown into the existing `PLAN_GZIP_BASE64` constant in `index.html`, preserving the current no-server runtime.

## Critical transport facts

- On 9 August, use the user-provided route from 一之江 at 05:08 to 甲府 at 08:17, continue to 竜王, then board the direct 山梨交通 bus at 08:44. It passes 甲府 at 09:15 and reaches 昇仙峡滝上 at 10:03.
- The recommended 昇仙峡 order is the upper area first: 昇仙峡ロープウェイ, 弥三郎岳/viewpoints, 仙娥滝, 石門, 覚円峰. 金櫻神社 and 荒川ダム are optional only if transport and weather allow.
- On 12 August, the non-negotiable outbound connection is 松本 06:31 → 新島々 07:01, followed by the 07:10 bus. Arrival is 大正池 08:04 or 上高地 08:15.
- The confirmed return is the last bus: 上高地 17:55 → 新島々 19:00, then 新島々 19:25 → 松本 19:54.
- The practical Tokyo connection is あずさ60号 at 20:10 from 松本 to 新宿. The 16-minute transfer is tight, so the page must call out advance purchase, direct movement to the platform, and a fallback if the bus is delayed.
- Both 上高地 bus directions and the return train remain unbooked unless marked complete by the user.

## Lodging

- 9 August 20:30–10 August 05:30: アプレシオ 甲斐竜王店.
- Night of 10 August: Pension Half Time.
- Night of 11 August: the supplied Matsumoto Google Maps lodging link.
- No lodging on 12 August; return to Tokyo by train.

## Visual changes

- Rename the site and browser title around the Yamanashi–Yatsugatake–Kamikochi route.
- Show four days and the fixed dates 9–12 August 2026.
- Replace the old seven-stop route with the new route.
- Remove the outdated Seishun infographic teaser and modal.
- Change the itinerary tab grid from five to four columns.
- Keep the current colors, responsive layout, editing, checklist, export/import, and print behavior.

## Verification

- Automated tests must confirm the embedded Markdown matches `plan.md`.
- Tests must reject stale 青春18, 横尾, 奈良井, and 勝沼 itinerary content.
- Tests must confirm the 17:55 last bus, 19:54 Matsumoto arrival, 20:10 あずさ connection, all three lodging links, and the four itinerary dates.
- Run the page locally and verify that all four tabs render without JavaScript errors.

