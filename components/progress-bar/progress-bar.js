// components/progress-bar/progress-bar.js
Component({
  properties: {
    current: { type: Number, value: 1 },
    total: { type: Number, value: 15 }
  },
  data: {
    percent: 0,
    percentText: ''
  },
  observers: {
    'current, total': function (current, total) {
      var percent = Math.round((current / total) * 100);
      this.setData({
        percent: percent,
        percentText: current + '/' + total
      });
    }
  }
});
