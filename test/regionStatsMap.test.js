const assert = require('node:assert/strict');
const test = require('node:test');

const {
  DEFAULT_REGION_STATS,
  REGION_STATS_MAP,
  getRegionStats,
  normalizeRegionCode,
} = require('../regionStatsMap');

test('normalizes region code from common inputs', () => {
  assert.equal(normalizeRegionCode('370000'), '370000');
  assert.equal(normalizeRegionCode(370000), '370000');
  assert.equal(normalizeRegionCode({ regionCode: '370000' }), '370000');
  assert.equal(normalizeRegionCode({ code: '370100' }), '370100');
  assert.equal(normalizeRegionCode({ adcode: '370102' }), '370102');
  assert.equal(normalizeRegionCode(null), '');
});

test('returns configured region stats by region code', () => {
  assert.deepEqual(getRegionStats('370000'), REGION_STATS_MAP['370000']);
});

test('falls back to caller stats when region is not configured', () => {
  assert.deepEqual(
    getRegionStats('370100', {
      userNum: 10,
      plantNum: 20,
      substationNum: 30,
    }),
    {
      ...DEFAULT_REGION_STATS,
      regionCode: '370100',
      userNum: 10,
      plantNum: 20,
      substationNum: 30,
    },
  );
});

