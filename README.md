# tv-b
itcast-cli 测试命令行工具b

## 行政区划统计映射

`regionStatsMap.js` 提供了按行政区划编码获取用户数、电厂数、变电站数的工具。

```js
const { getRegionStats } = require('./regionStatsMap');

const stats = getRegionStats('370000');

console.log(stats);
// {
//   regionCode: '370000',
//   regionName: '山东省',
//   userNum: 0,
//   plantNum: 1228,
//   substationNum: 0
// }
```

在 Vue 组件中可以把原来的区域判断：

```js
const plantNumVal = v.regionCode === '370000' ? 1228 : this.dataHandle(plantNum).numVal;
```

替换为：

```js
const { getRegionStats } = require('./regionStatsMap');

const regionStats = getRegionStats(v.regionCode, {
  userNum: this.dataHandle(userNum).numVal,
  plantNum: this.dataHandle(plantNum).numVal,
  substationNum: this.dataHandle(substationNum).numVal,
});

const userNumVal = regionStats.userNum;
const plantNumVal = regionStats.plantNum;
const substationNumVal = regionStats.substationNum;
```

后续如果有更多区域的固定统计值，在 `REGION_STATS_MAP` 中按行政区划编码补充即可：

```js
370100: Object.freeze({
  regionCode: '370100',
  regionName: '济南市',
  userNum: 100,
  plantNum: 20,
  substationNum: 30,
}),
```
