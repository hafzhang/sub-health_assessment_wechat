// pages/result/result.js
var calculator = require('../../utils/calculator');
var suggestions = require('../../utils/suggestions');

Page({
  data: {
    result: null,
    hasSuggestions: false
  },
  onLoad: function (options) {
    var app = getApp();
    var result = app.globalData.lastResult;
    if (!result) {
      wx.redirectTo({ url: '/pages/index/index' });
      return;
    }
    // 补充建议数据
    if (result.suggestions && result.suggestions.length > 0) {
      // 已有建议数据
    } else {
      result.suggestions = [];
      for (var i = 0; i < result.dimensions.length; i++) {
        var dim = result.dimensions[i];
        if (dim.score >= 3) {
          var sug = suggestions.getByDimension(dim.key);
          if (sug) {
            result.suggestions.push({
              dimension: dim.key,
              name: dim.name,
              score: dim.score,
              items: sug.items
            });
          }
        }
      }
    }

    // 计算最高/最低分用于高亮
    var scores = result.dimensions.map(function (d) { return d.score; });
    var maxScore = Math.max.apply(null, scores);
    var minScore = Math.min.apply(null, scores);

    this.setData({
      result: result,
      hasSuggestions: result.suggestions.length > 0,
      maxScore: maxScore,
      minScore: minScore
    });
  },
  // 分享
  onShareAppMessage: function () {
    var result = this.data.result;
    return {
      title: '我的亚健康测评结果是【' + result.levelText + '】，快来测测你的！',
      path: '/pages/index/index'
    };
  },
  // 分享按钮
  shareToFriend: function () {
    // 触发 onShareAppMessage（button open-type="share" 处理）
  },
  // 再测一次
  retest: function () {
    wx.redirectTo({ url: '/pages/assessment/assessment' });
  },
  // 查看历史
  goToHistory: function () {
    wx.navigateTo({ url: '/pages/history/history' });
  },
  // 返回首页
  goToIndex: function () {
    wx.redirectTo({ url: '/pages/index/index' });
  }
});
