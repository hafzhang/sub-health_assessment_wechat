// pages/index/index.js
var storage = require('../../utils/storage');
var tipsUtil = require('../../utils/tips');
var calculator = require('../../utils/calculator');

Page({
  data: {
    hasLastResult: false,
    lastResult: null,
    dailyTip: null
  },
  onLoad: function () {
    this.refreshData();
  },
  onShow: function () {
    this.refreshData();
  },
  refreshData: function () {
    var lastRecord = storage.getLastRecord();
    var dailyTip = tipsUtil.getDailyTip();
    this.setData({
      hasLastResult: !!lastRecord,
      lastResult: lastRecord,
      dailyTip: dailyTip
    });
  },
  startAssessment: function () {
    wx.navigateTo({ url: '/pages/assessment/assessment' });
  },
  viewLastResult: function () {
    var lastRecord = storage.getLastRecord();
    if (!lastRecord) return;
    // 从存储记录重建结果对象
    var app = getApp();
    app.globalData.lastResult = this.rebuildResult(lastRecord);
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
  goToHistory: function () {
    wx.navigateTo({ url: '/pages/history/history' });
  }
});
