(function() {
  var style = getComputedStyle(document.documentElement);
  var accent = style.getPropertyValue('--accent').trim();
  var accent2 = style.getPropertyValue('--accent2').trim();
  var ink = style.getPropertyValue('--ink').trim();
  var muted = style.getPropertyValue('--muted').trim();
  var rule = style.getPropertyValue('--rule').trim();
  var bg2 = style.getPropertyValue('--bg2').trim();

  var categoryNames = ["早期CFD与谱元/DNS", "随机流体与不确定性", "微纳流与复杂流体", "生物流体与血流", "流固耦合与两相流", "机器学习与数据驱动流体", "其他相关流体论文"];
  var categoryValues = [291, 66, 81, 97, 32, 59, 49];
  var decadeNames = ["1980s", "1990s", "2000s", "2010s", "2020s"];
  var decadeValues = [9, 83, 196, 243, 144];

  var chart1 = echarts.init(document.getElementById('chart-category'), null, { renderer: 'svg' });
  chart1.setOption({
    animation: false,
    tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' }, appendToBody: true },
    grid: { left: 120, right: 20, top: 20, bottom: 20 },
    xAxis: { type: 'value', axisLine: { lineStyle: { color: rule } }, splitLine: { lineStyle: { color: rule } }, axisLabel: { color: muted } },
    yAxis: { type: 'category', data: categoryNames, axisTick: { show: false }, axisLine: { lineStyle: { color: rule } }, axisLabel: { color: ink } },
    series: [{
      type: 'bar',
      data: categoryValues,
      itemStyle: { color: accent, borderRadius: [0, 6, 6, 0] },
      label: { show: true, position: 'right', color: ink }
    }]
  });
  window.addEventListener('resize', function() { chart1.resize(); });

  var chart2 = echarts.init(document.getElementById('chart-decade'), null, { renderer: 'svg' });
  chart2.setOption({
    animation: false,
    tooltip: { trigger: 'axis', appendToBody: true },
    grid: { left: 50, right: 20, top: 20, bottom: 35 },
    xAxis: { type: 'category', data: decadeNames, axisLine: { lineStyle: { color: rule } }, axisLabel: { color: ink } },
    yAxis: { type: 'value', axisLine: { lineStyle: { color: rule } }, splitLine: { lineStyle: { color: rule } }, axisLabel: { color: muted } },
    series: [{
      type: 'bar',
      data: decadeValues,
      itemStyle: { color: accent2, borderColor: accent, borderWidth: 1, borderRadius: [6, 6, 0, 0] },
      label: { show: true, position: 'top', color: ink }
    }]
  });
  window.addEventListener('resize', function() { chart2.resize(); });
})();
