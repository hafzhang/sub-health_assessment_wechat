// utils/calculator.js — 评分计算引擎
var suggestions = require('./suggestions');

var DIMENSION_NAMES = {
  A: '睡眠与精力',
  B: '情绪与心理',
  C: '消化与代谢',
  D: '免疫与体能',
  E: '疼痛与体态'
};

var LEVEL_CONFIG = {
  green:  { text: '生命力旺盛', color: '#52c41a', icon: '🟢' },
  yellow: { text: '需要关注',   color: '#faad14', icon: '🟡' },
  orange: { text: '需要行动',   color: '#fa8c16', icon: '🟠' },
  red:    { text: '需要就医',   color: '#f5222d', icon: '🔴' }
};

var RESULT_TEXT = {
  green: {
    title: '你的身体在为你点赞！',
    desc: '你目前的身体和心理状态都处于良好水平。你能保持较好的作息、稳定的情绪和充沛的精力。',
    advice: '继续保持现有良好习惯，定期体检，关注季节性健康变化。'
  },
  yellow: {
    title: '你的身体正在发出轻声提醒。',
    desc: '虽然整体还能撑得住，但某些方面已经出现亚健康信号。这些"小毛病"可能是身体在用微弱的声音说："请注意我。"',
    advice: '重点关注得分较高的维度，从最简单的一件事开始改变——比如今晚早睡30分钟。'
  },
  orange: {
    title: '你的身体已经在向你亮黄变橙了。',
    desc: '多个维度的亚健康信号同时出现，说明你的身体已经处于透支状态。如果你继续忽视，这些信号会越来越强。',
    advice: '1. 本周内制定一个具体可行的健康计划\n2. 针对短板维度，逐个击破\n3. 如果某维度达到5分以上，建议去医院相关科室检查'
  },
  red: {
    title: '你的身体正在发出强烈的求救信号。',
    desc: '你的亚健康状态已经相当严重，多个系统同时出现问题。这不是"熬一熬"就能过去的，需要你认真对待。',
    advice: '1. 尽快去医院做一次全面体检\n2. 向家人或朋友坦诚你的身体状况，寻求支持\n3. 暂停不必要的加班和应酬，把恢复健康放在首位\n4. 考虑寻求心理咨询师的帮助'
  }
};

function getLevel(totalScore) {
  if (totalScore <= 6) return 'green';
  if (totalScore <= 12) return 'yellow';
  if (totalScore <= 22) return 'orange';
  return 'red';
}

function getDimensionStatus(score) {
  if (score <= 1) return '良好';
  if (score <= 3) return '轻度预警';
  if (score <= 5) return '中度预警';
  return '重度预警';
}

function getDimensionTagClass(score) {
  if (score <= 1) return 'tag-good';
  if (score <= 3) return 'tag-warn';
  if (score <= 5) return 'tag-danger';
  return 'tag-severe';
}

function calculateResult(answers) {
  // 1. 按维度汇总得分
  var dimScores = { A: 0, B: 0, C: 0, D: 0, E: 0 };
  for (var key in answers) {
    var dim = key.charAt(0);
    if (dimScores.hasOwnProperty(dim)) {
      dimScores[dim] += answers[key];
    }
  }

  // 2. 计算总分
  var totalScore = 0;
  for (var d in dimScores) {
    totalScore += dimScores[d];
  }

  // 3. 判定等级
  var level = getLevel(totalScore);
  var levelInfo = LEVEL_CONFIG[level];
  var resultText = RESULT_TEXT[level];

  // 4. 生成维度详情
  var dimensionDetails = [];
  for (var dimKey in dimScores) {
    var score = dimScores[dimKey];
    dimensionDetails.push({
      key: dimKey,
      name: DIMENSION_NAMES[dimKey],
      score: score,
      maxScore: 6,
      status: getDimensionStatus(score),
      tagClass: getDimensionTagClass(score)
    });
  }

  // 5. 筛选需要推送的建议（得分>=3）
  var adviceList = [];
  for (var i = 0; i < dimensionDetails.length; i++) {
    if (dimensionDetails[i].score >= 3) {
      var dimSuggestion = suggestions.getByDimension(dimensionDetails[i].key);
      if (dimSuggestion) {
        adviceList.push({
          dimension: dimensionDetails[i].key,
          name: dimensionDetails[i].name,
          score: dimensionDetails[i].score,
          items: dimSuggestion.items
        });
      }
    }
  }

  return {
    totalScore: totalScore,
    maxScore: 30,
    level: level,
    levelText: levelInfo.text,
    levelColor: levelInfo.color,
    levelIcon: levelInfo.icon,
    title: resultText.title,
    desc: resultText.desc,
    advice: resultText.advice,
    dimensions: dimensionDetails,
    suggestions: adviceList,
    answers: answers
  };
}

module.exports = {
  calculateResult: calculateResult,
  LEVEL_CONFIG: LEVEL_CONFIG,
  RESULT_TEXT: RESULT_TEXT
};
