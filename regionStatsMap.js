const DEFAULT_REGION_STATS = Object.freeze({
  regionCode: '',
  regionName: '',
  userNum: 0,
  plantNum: 0,
  substationNum: 0,
});

const REGION_STATS_MAP = Object.freeze({
  // 山东省：保留原逻辑中 regionCode === '370000' 时电厂数为 1228 的业务特例。
  370000: Object.freeze({
    regionCode: '370000',
    regionName: '山东省',
    userNum: 0,
    plantNum: 1228,
    substationNum: 0,
  }),
});

function normalizeRegionCode(region) {
  if (region == null) {
    return '';
  }

  if (typeof region === 'object') {
    return String(region.regionCode || region.code || region.adcode || '').trim();
  }

  return String(region).trim();
}

function getRegionStats(region, fallbackStats = DEFAULT_REGION_STATS) {
  const regionCode = normalizeRegionCode(region);
  const stats = REGION_STATS_MAP[regionCode];

  return {
    ...DEFAULT_REGION_STATS,
    ...fallbackStats,
    ...stats,
    regionCode: stats && stats.regionCode ? stats.regionCode : regionCode,
  };
}

module.exports = {
  DEFAULT_REGION_STATS,
  REGION_STATS_MAP,
  getRegionStats,
  normalizeRegionCode,
};

