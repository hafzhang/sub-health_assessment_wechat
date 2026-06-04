// components/radar-chart/radar-chart.js
Component({
  properties: {
    dimensions: { type: Array, value: [] },
    levelColor: { type: String, value: '#52c41a' }
  },
  data: {
    canvasWidth: 300,
    canvasHeight: 300
  },
  lifetimes: {
    attached: function () {
      this.setData({ canvasWidth: 300, canvasHeight: 300 });
    }
  },
  observers: {
    'dimensions, levelColor': function (dimensions, levelColor) {
      if (dimensions && dimensions.length === 5) {
        this.drawRadar(dimensions, levelColor);
      }
    }
  },
  methods: {
    drawRadar: function (dimensions, levelColor) {
      var that = this;
      var query = this.createSelectorQuery();
      query.select('#radarCanvas').fields({ node: true, size: true }).exec(function (res) {
        if (!res || !res[0]) return;
        var canvas = res[0].node;
        var ctx = canvas.getContext('2d');
        var dpr = wx.getWindowInfo().pixelRatio;
        var width = that.data.canvasWidth;
        var height = that.data.canvasHeight;

        canvas.width = width * dpr;
        canvas.height = height * dpr;
        ctx.scale(dpr, dpr);

        var centerX = width / 2;
        var centerY = height / 2;
        var maxRadius = Math.min(centerX, centerY) - 40;
        var sides = 5;
        var maxValue = 6;
        var levels = 3;

        ctx.clearRect(0, 0, width, height);

        // 绘制网格
        for (var lv = 1; lv <= levels; lv++) {
          var r = (maxRadius / levels) * lv;
          ctx.beginPath();
          for (var i = 0; i < sides; i++) {
            var angle = (Math.PI * 2 / sides) * i - Math.PI / 2;
            var x = centerX + r * Math.cos(angle);
            var y = centerY + r * Math.sin(angle);
            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.closePath();
          ctx.strokeStyle = '#e8e8e8';
          ctx.lineWidth = 1;
          ctx.stroke();
        }

        // 绘制轴线
        for (var i = 0; i < sides; i++) {
          var angle = (Math.PI * 2 / sides) * i - Math.PI / 2;
          ctx.beginPath();
          ctx.moveTo(centerX, centerY);
          ctx.lineTo(centerX + maxRadius * Math.cos(angle), centerY + maxRadius * Math.sin(angle));
          ctx.strokeStyle = '#e8e8e8';
          ctx.lineWidth = 1;
          ctx.stroke();
        }

        // 绘制数据区域
        ctx.beginPath();
        for (var i = 0; i < sides; i++) {
          var angle = (Math.PI * 2 / sides) * i - Math.PI / 2;
          var val = Math.max(0.05, dimensions[i].score / maxValue);
          var r = maxRadius * val;
          var x = centerX + r * Math.cos(angle);
          var y = centerY + r * Math.sin(angle);
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.closePath();
        ctx.fillStyle = that.hexToRgba(levelColor, 0.25);
        ctx.fill();
        ctx.strokeStyle = levelColor;
        ctx.lineWidth = 2;
        ctx.stroke();

        // 绘制维度名称和分数
        for (var i = 0; i < sides; i++) {
          var angle = (Math.PI * 2 / sides) * i - Math.PI / 2;
          var labelR = maxRadius + 24;
          var lx = centerX + labelR * Math.cos(angle);
          var ly = centerY + labelR * Math.sin(angle);

          ctx.fillStyle = '#1a1a1a';
          ctx.font = '11px sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(dimensions[i].name, lx, ly - 8);

          ctx.fillStyle = levelColor;
          ctx.font = 'bold 11px sans-serif';
          ctx.fillText(String(dimensions[i].score), lx, ly + 8);
        }
      });
    },
    hexToRgba: function (hex, alpha) {
      var r = parseInt(hex.slice(1, 3), 16);
      var g = parseInt(hex.slice(3, 5), 16);
      var b = parseInt(hex.slice(5, 7), 16);
      return 'rgba(' + r + ',' + g + ',' + b + ',' + alpha + ')';
    }
  }
});
