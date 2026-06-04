// pages/history/history.js
var storage = require('../../utils/storage');
var calculator = require('../../utils/calculator');

Page({
  data: {
    records: [],
    hasRecords: false,
    canvasWidth: 320,
    canvasHeight: 200
  },
  onLoad: function () {
    this.loadData();
  },
  onShow: function () {
    this.loadData();
  },
  loadData: function () {
    var records = storage.getRecords();
    this.setData({
      records: records,
      hasRecords: records.length > 0
    });
    if (records.length > 0) {
      this.drawChart(records);
    }
  },
  drawChart: function (records) {
    var that = this;
    var query = this.createSelectorQuery();
    query.select('#chartCanvas').fields({ node: true, size: true }).exec(function (res) {
      if (!res || !res[0]) return;
      var canvas = res[0].node;
      var ctx = canvas.getContext('2d');
      var dpr = wx.getWindowInfo().pixelRatio;
      var width = that.data.canvasWidth;
      var height = that.data.canvasHeight;

      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.scale(dpr, dpr);

      var padding = { top: 24, right: 24, bottom: 40, left: 44 };
      var chartW = width - padding.left - padding.right;
      var chartH = height - padding.top - padding.bottom;
      var maxScore = 30;

      ctx.clearRect(0, 0, width, height);

      // 绘制Y轴网格
      for (var y = 0; y <= 3; y++) {
        var yPos = padding.top + chartH - (chartH * (y * 10) / maxScore);
        ctx.beginPath();
        ctx.moveTo(padding.left, yPos);
        ctx.lineTo(width - padding.right, yPos);
        ctx.strokeStyle = '#f0f0f0';
        ctx.lineWidth = 1;
        ctx.stroke();

        ctx.fillStyle = '#999999';
        ctx.font = '10px sans-serif';
        ctx.textAlign = 'right';
        ctx.textBaseline = 'middle';
        ctx.fillText(String(y * 10), padding.left - 8, yPos);
      }

      // 取最近最多8条记录画图
      var data = records.slice(0, 8).reverse();
      if (data.length === 0) return;

      var step = data.length > 1 ? chartW / (data.length - 1) : chartW / 2;

      // 绘制折线
      ctx.beginPath();
      for (var i = 0; i < data.length; i++) {
        var x = data.length > 1 ? padding.left + step * i : padding.left + chartW / 2;
        var y = padding.top + chartH - (chartH * data[i].totalScore / maxScore);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = '#52c41a';
      ctx.lineWidth = 2;
      ctx.stroke();

      // 绘制数据点和标注
      for (var i = 0; i < data.length; i++) {
        var x = data.length > 1 ? padding.left + step * i : padding.left + chartW / 2;
        var y = padding.top + chartH - (chartH * data[i].totalScore / maxScore);

        ctx.beginPath();
        ctx.arc(x, y, 4, 0, Math.PI * 2);
        ctx.fillStyle = '#52c41a';
        ctx.fill();

        // 日期标注
        ctx.fillStyle = '#999999';
        ctx.font = '9px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'top';
        var dateLabel = data[i].date.substring(5);
        ctx.fillText(dateLabel, x, padding.top + chartH + 8);

        // 分数标注
        ctx.fillStyle = '#1a1a1a';
        ctx.font = 'bold 10px sans-serif';
        ctx.textBaseline = 'bottom';
        ctx.fillText(String(data[i].totalScore), x, y - 8);
      }
    });
  },
  viewRecord: function (e) {
    var index = e.currentTarget.dataset.index;
    var record = this.data.records[index];
    if (!record) return;

    var app = getApp();
    app.globalData.lastResult = this.rebuildResult(record);
    wx.navigateTo({ url: '/pages/result/result?from=history' });
  },
  rebuildResult: function (record) {
    var dimensions = [];
    var dimNames = { A: '睡眠与精力', B: '情绪与心理', C: '消化与代谢', D: '免疫与体能', E: '疼痛与体态' };
    for (var key in record.dimensions) {
      var score = record.dimensions[key];
      var status = score <= 1 ? '良好' : score <= 3 ? '轻度预警' : score <= 5 ? '中度预警' : '重度预警';
      var tagClass = score <= 1 ? 'tag-good' : score <= 3 ? 'tag-warn' : score <= 5 ? 'tag-danger' : 'tag-severe';
      dimensions.push({ key: key, name: dimNames[key], score: score, maxScore: 6, status: status, tagClass: tagClass });
    }
    return {
      totalScore: record.totalScore,
      maxScore: 30,
      level: record.level,
      levelText: record.levelText,
      levelColor: record.levelColor,
      levelIcon: record.levelIcon,
      title: calculator.RESULT_TEXT[record.level].title,
      desc: calculator.RESULT_TEXT[record.level].desc,
      advice: calculator.RESULT_TEXT[record.level].advice,
      dimensions: dimensions,
      suggestions: [],
      answers: record.answers || {}
    };
  },
  goToIndex: function () {
    wx.navigateBack({
      fail: function () {
        wx.redirectTo({ url: '/pages/index/index' });
      }
    });
  },
  goAssessment: function () {
    wx.redirectTo({ url: '/pages/assessment/assessment' });
  }
});
