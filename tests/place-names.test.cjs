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

for (const place of PLACE_NAMES) {
  const match = tokenizePlaceNames(place.japanese).find(token => token.romaji);
  assert.ok(match, `missing tooltip token for ${place.japanese}`);
  assert.equal(match.text, place.japanese, `incorrect token boundary for ${place.japanese}`);
  assert.equal(match.romaji, place.romaji, `incorrect romaji for ${place.japanese}`);
}

const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const payload = html.match(/PLAN_GZIP_BASE64\s*=\s*'([^']+)'/)[1];
const markdown = zlib.gunzipSync(Buffer.from(payload, 'base64')).toString('utf8');
for (const stale of ['Radio Observatory', 'sông Azusa', 'Azusa River', 'Bridges →', '+ Shrine', 'Alpico ']) {
  assert.ok(!markdown.includes(stale), `stale mixed-language place label remains: ${stale}`);
}

console.log(`place-name tests passed (${PLACE_NAMES.length} canonical names)`);
