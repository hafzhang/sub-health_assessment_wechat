// utils/suggestions.js — 各维度改善建议数据
var suggestions = [
  {
    dimension: 'A',
    name: '睡眠与精力',
    items: [
      '固定上下床时间，周末偏差不超过30分钟',
      '睡前1小时放下手机，用阅读或冥想替代',
      '卧室保持凉爽、黑暗、安静',
      '如果持续失眠超过2周，建议到睡眠医学科就诊'
    ]
  },
  {
    dimension: 'B',
    name: '情绪与心理',
    items: [
      '每天留出15分钟"与自己相处"的时间',
      '尝试正念冥想（推荐小程序：冥想星球、潮汐）',
      '与信任的人倾诉，不要独自扛着',
      '如果持续低落或焦虑超过2周，建议寻求心理咨询'
    ]
  },
  {
    dimension: 'C',
    name: '消化与代谢',
    items: [
      '早餐必吃，且包含蛋白质和碳水',
      '每天饮水1500-2000ml，少喝含糖饮料',
      '增加膳食纤维：粗粮、蔬菜、水果',
      '如果反复胃痛或排便异常，建议消化内科检查'
    ]
  },
  {
    dimension: 'D',
    name: '免疫与体能',
    items: [
      '每周至少150分钟中等强度运动（快走、游泳、骑车）',
      '运动从每天15分钟开始，逐步增加',
      '注意补充优质蛋白和维生素C/D',
      '频繁感冒建议查免疫指标和微量元素'
    ]
  },
  {
    dimension: 'E',
    name: '疼痛与体态',
    items: [
      '每工作45分钟，起身活动5分钟',
      '调整工位：屏幕与眼睛平齐，椅子支撑腰部',
      '每天做10分钟拉伸（重点：颈椎、腰椎、髋关节）',
      '持续疼痛建议骨科/康复科就诊，不要拖'
    ]
  }
];

function getByDimension(dimension) {
  for (var i = 0; i < suggestions.length; i++) {
    if (suggestions[i].dimension === dimension) {
      return suggestions[i];
    }
  }
  return null;
}

module.exports = {
  suggestions: suggestions,
  getByDimension: getByDimension
};
