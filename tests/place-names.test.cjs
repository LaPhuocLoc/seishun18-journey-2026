const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const zlib = require('node:zlib');

const modulePath = path.join(__dirname, '..', 'place-names.js');
assert.ok(fs.existsSync(modulePath), 'place-names.js should exist');

const { PLACE_NAMES, localizePlaceText, tokenizePlaceNames } = require(modulePath);

assert.ok(PLACE_NAMES.length >= 40, 'the canonical dictionary should cover the full itinerary');

assert.equal(
  localizePlaceText('Tokyo → Kiyosato → Nobeyama → Matsumoto'),
  '東京 → 清里 → 野辺山 → 松本',
  'legacy romaji route labels should migrate to Japanese'
);

assert.equal(
  localizePlaceText('Katsunuma-Budokyo Station → Katsunuma'),
  '勝沼ぶどう郷駅 → 勝沼',
  'long aliases should be replaced before shorter aliases'
);

assert.equal(localizePlaceText('Azusa River'), '梓川', 'river names should also use Japanese');

const tokens = tokenizePlaceNames('勝沼ぶどう郷駅 → 勝沼');
assert.deepEqual(
  tokens.filter(token => token.romaji).map(token => [token.text, token.romaji]),
  [
    ['勝沼ぶどう郷駅', 'Katsunuma-budokyo-eki'],
    ['勝沼', 'Katsunuma'],
  ],
  'long Japanese names should be annotated before contained short names'
);

const newRouteTokens = tokenizePlaceNames('竜王駅 → 昇仙峡滝上 → 仙娥滝');
assert.deepEqual(
  newRouteTokens.filter(token => token.romaji).map(token => token.text),
  ['竜王駅', '昇仙峡滝上', '仙娥滝'],
  'the new Yamanashi route should have complete tooltip coverage'
);

for (const place of PLACE_NAMES) {
  const match = tokenizePlaceNames(place.japanese).find(token => token.romaji);
  assert.ok(match, `missing tooltip token for ${place.japanese}`);
  assert.equal(match.text, place.japanese, `incorrect token boundary for ${place.japanese}`);
  assert.equal(match.romaji, place.romaji, `incorrect romaji for ${place.japanese}`);
}

const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const payload = html.match(/PLAN_GZIP_BASE64\s*=\s*'([^']+)'/)[1];
const markdown = zlib.gunzipSync(Buffer.from(payload, 'base64')).toString('utf8');
const planPath = path.join(__dirname, '..', 'plan.md');
assert.ok(fs.existsSync(planPath), 'plan.md should be the canonical itinerary source');
const sourcePlan = fs.readFileSync(planPath, 'utf8');
assert.equal(markdown, sourcePlan, 'the HTML payload should exactly match plan.md');

for (const required of [
  '2026/08/09',
  '2026/08/10',
  '2026/08/11',
  '2026/08/12',
  '17:55',
  '19:54',
  'あずさ60号',
  '20:10',
  'https://aprecio.co.jp/shop/kai/',
  'https://maps.app.goo.gl/4XNfZHW6SN4nD1io8',
  'https://maps.app.goo.gl/XmRwBM3mUhkfhsPg7',
]) {
  assert.ok(markdown.includes(required), `required itinerary detail is missing: ${required}`);
}

for (const stale of ['青春18きっぷ', '横尾', '奈良井', '勝沼']) {
  assert.ok(!markdown.includes(stale), `stale itinerary content remains: ${stale}`);
}

assert.ok(!html.includes('Seishun Journey'), 'the visible site brand should no longer say Seishun Journey');

console.log(`place-name tests passed (${PLACE_NAMES.length} canonical names)`);
