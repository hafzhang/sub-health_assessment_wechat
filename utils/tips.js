// utils/tips.js — 每日健康小贴士
var tips = [
  { id: 1, category: '睡眠', text: '睡前1小时放下手机，蓝光会抑制褪黑素分泌，影响入睡质量。' },
  { id: 2, category: '运动', text: '每天步行6000步，就能显著降低心血管疾病风险。' },
  { id: 3, category: '饮食', text: '早餐加上一个鸡蛋，优质蛋白让你一上午精力充沛。' },
  { id: 4, category: '情绪', text: '深呼吸5次可以快速缓解焦虑：吸气4秒，屏住4秒，呼气6秒。' },
  { id: 5, category: '体态', text: '每工作45分钟，起身活动5分钟，能有效预防颈椎和腰椎问题。' },
  { id: 6, category: '睡眠', text: '卧室温度保持在18-22°C，凉爽的环境有助于深度睡眠。' },
  { id: 7, category: '饮食', text: '每天饮水1500-2000ml，少喝含糖饮料，身体水分充足疲劳感会减轻。' },
  { id: 8, category: '运动', text: '午饭后散步15分钟，比午睡更能恢复下午的精力。' },
  { id: 9, category: '情绪', text: '写日记是最好的情绪管理工具之一，每天花3分钟记录心情。' },
  { id: 10, category: '体态', text: '屏幕上边缘与眼睛平齐，椅子要支撑腰部，正确的坐姿能减少80%的肩颈疼痛。' },
  { id: 11, category: '睡眠', text: '周末作息不要偏差超过30分钟，保持规律比补觉更重要。' },
  { id: 12, category: '饮食', text: '吃饭时细嚼慢咽，每口嚼20次，能减少胃胀和消化不良。' },
  { id: 13, category: '运动', text: '每周至少150分钟中等强度运动，快走、游泳、骑车都可以。' },
  { id: 14, category: '情绪', text: '与信任的人倾诉，不要独自扛着压力。社交支持是心理健康的重要基石。' },
  { id: 15, category: '体态', text: '每天做10分钟拉伸，重点活动颈椎、腰椎和髋关节。' },
  { id: 16, category: '睡眠', text: '睡前用热水泡脚10分钟，能促进血液循环、帮助放松入睡。' },
  { id: 17, category: '饮食', text: '增加膳食纤维的摄入：粗粮、蔬菜、水果，让肠道更健康。' },
  { id: 18, category: '运动', text: '运动从每天15分钟开始，逐步增加，不要一开始就追求高强度。' },
  { id: 19, category: '情绪', text: '当你感到压力山大时，试着列出"最坏的结果"，往往没你想象的那么糟。' },
  { id: 20, category: '体态', text: '背包不要超过体重的10%，双肩交替背负，避免单侧肌肉劳损。' },
  { id: 21, category: '睡眠', text: '午睡控制在20-30分钟，超过45分钟反而会更困。' },
  { id: 22, category: '饮食', text: '减少外卖频率，每周至少自己做3顿饭，控制油盐摄入。' },
  { id: 23, category: '运动', text: '久坐是健康的大敌，设置闹钟提醒自己每小时站起来活动一次。' },
  { id: 24, category: '情绪', text: '正念冥想5分钟：闭眼关注呼吸，走神了就温柔地把注意力拉回来。' },
  { id: 25, category: '体态', text: '选择合适高度的枕头，仰睡者枕头一拳高，侧睡者枕头一拳半高。' },
  { id: 26, category: '睡眠', text: '下午2点后避免咖啡因，咖啡因的半衰期长达5-6小时。' },
  { id: 27, category: '饮食', text: '吃饭八分饱，给胃留出消化空间，能有效防止饭后犯困。' },
  { id: 28, category: '运动', text: '爬楼梯代替坐电梯，每天多爬2层楼，一个月下来心肺功能明显改善。' },
  { id: 29, category: '情绪', text: '学会说"不"，不是所有事情都需要你来做，合理分配精力。' },
  { id: 30, category: '体态', text: '看手机时把手机举到与眼睛平齐的位置，避免长期低头。' }
];

function getDailyTip() {
  var now = new Date();
  var dateNum = now.getFullYear() * 10000 + (now.getMonth() + 1) * 100 + now.getDate();
  var index = dateNum % tips.length;
  return tips[index];
}

module.exports = {
  tips: tips,
  getDailyTip: getDailyTip
};
