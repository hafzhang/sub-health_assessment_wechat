// pages/assessment/assessment.js
var questions = require('../../utils/questions');
var calculator = require('../../utils/calculator');
var storage = require('../../utils/storage');

Page({
  data: {
    questions: [],
    currentIndex: 0,
    answers: {},
    selectedOption: -1,
    isLast: false,
    dimensionName: ''
  },
  onLoad: function () {
    this.setData({
      questions: questions,
      currentIndex: 0,
      answers: {},
      selectedOption: -1,
      isLast: false,
      dimensionName: questions[0].dimensionName
    });
  },
  // 选择选项
  selectOption: function (e) {
    var optIndex = e.currentTarget.dataset.index;
    var qIndex = this.data.currentIndex;
    var q = this.data.questions[qIndex];
    var answers = this.data.answers;

    answers[q.id] = q.options[optIndex].score;

    var isLast = qIndex === this.data.questions.length - 1;
    this.setData({
      answers: answers,
      selectedOption: optIndex
    });

    if (!isLast) {
      // 0.5s后自动翻到下一题
      var that = this;
      setTimeout(function () {
        that.nextQuestion();
      }, 500);
    } else {
      this.setData({ isLast: true });
    }
  },
  // 下一题
  nextQuestion: function () {
    var idx = this.data.currentIndex;
    if (idx < this.data.questions.length - 1) {
      var nextIdx = idx + 1;
      var nextQ = this.data.questions[nextIdx];
      var prevAnswer = this.data.answers[nextQ.id];
      this.setData({
        currentIndex: nextIdx,
        selectedOption: prevAnswer !== undefined ? this.getOptionIndex(nextQ, prevAnswer) : -1,
        isLast: false,
        dimensionName: nextQ.dimensionName
      });
    }
  },
  // 上一题
  prevQuestion: function () {
    var idx = this.data.currentIndex;
    if (idx > 0) {
      var prevIdx = idx - 1;
      var prevQ = this.data.questions[prevIdx];
      var prevAnswer = this.data.answers[prevQ.id];
      this.setData({
        currentIndex: prevIdx,
        selectedOption: prevAnswer !== undefined ? this.getOptionIndex(prevQ, prevAnswer) : -1,
        isLast: false,
        dimensionName: prevQ.dimensionName
      });
    }
  },
  // 根据score获取选项索引
  getOptionIndex: function (question, score) {
    for (var i = 0; i < question.options.length; i++) {
      if (question.options[i].score === score) return i;
    }
    return -1;
  },
  // 查看结果
  viewResult: function () {
    // 检查是否全部作答
    var answers = this.data.answers;
    if (Object.keys(answers).length < this.data.questions.length) {
      wx.showToast({ title: '请先完成所有题目', icon: 'none' });
      return;
    }
    var result = calculator.calculateResult(answers);
    var app = getApp();
    app.globalData.lastResult = result;
    storage.saveRecord(result);
    wx.redirectTo({ url: '/pages/result/result' });
  },
  // 返回确认
  onUnload: function () {
    // 页面卸载时不需要弹窗，redirect不会触发这个
  }
});
