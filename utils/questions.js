// utils/questions.js — 15道题数据
const questions = [
  {
    id: 'A1', dimension: 'A', dimensionName: '睡眠与精力',
    title: '入睡困难或睡眠浅',
    options: [
      { label: '躺下15分钟内能入睡，一觉到天亮', score: 0 },
      { label: '偶尔需要30分钟以上才能入睡，或半夜醒来1次', score: 1 },
      { label: '经常辗转难眠，半夜醒来2次以上，或早醒无法再睡', score: 2 }
    ]
  },
  {
    id: 'A2', dimension: 'A', dimensionName: '睡眠与精力',
    title: '早晨醒来后的状态',
    options: [
      { label: '精神饱满，感觉充分休息', score: 0 },
      { label: '偶尔觉得没睡够，但洗漱后能恢复', score: 1 },
      { label: '经常感觉整晚没睡，昏昏沉沉持续到中午', score: 2 }
    ]
  },
  {
    id: 'A3', dimension: 'A', dimensionName: '睡眠与精力',
    title: '白天精力水平',
    options: [
      { label: '全天精力充沛，注意力集中', score: 0 },
      { label: '午后容易犯困，需要咖啡或午休续命', score: 1 },
      { label: '整天疲劳感明显，即使没做什么也觉得累', score: 2 }
    ]
  },
  {
    id: 'B1', dimension: 'B', dimensionName: '情绪与心理',
    title: '情绪波动',
    options: [
      { label: '情绪稳定，偶有起伏属正常范围', score: 0 },
      { label: '每周有1-2天莫名烦躁或低落', score: 1 },
      { label: '情绪像过山车，身边的人也注意到你的变化', score: 2 }
    ]
  },
  {
    id: 'B2', dimension: 'B', dimensionName: '情绪与心理',
    title: '压力感受',
    options: [
      { label: '能从容应对日常事务，有放松的时间', score: 0 },
      { label: '感觉事情做不完，偶尔喘不过气', score: 1 },
      { label: '长期处于紧绷状态，觉得肩上担子很重', score: 2 }
    ]
  },
  {
    id: 'B3', dimension: 'B', dimensionName: '情绪与心理',
    title: '注意力与记忆力',
    options: [
      { label: '思维清晰，记忆力正常', score: 0 },
      { label: '偶尔忘事（如忘带钥匙），需要列清单提醒自己', score: 1 },
      { label: '经常丢三落四，开会/对话时走神，脑雾感明显', score: 2 }
    ]
  },
  {
    id: 'C1', dimension: 'C', dimensionName: '消化与代谢',
    title: '饮食规律性',
    options: [
      { label: '三餐规律，荤素搭配合理', score: 0 },
      { label: '偶尔不吃早餐或暴饮暴食', score: 1 },
      { label: '饮食长期不规律，常靠外卖和零食凑合', score: 2 }
    ]
  },
  {
    id: 'C2', dimension: 'C', dimensionName: '消化与代谢',
    title: '肠胃状况',
    options: [
      { label: '消化良好，排便规律', score: 0 },
      { label: '偶尔腹胀、便秘或腹泻', score: 1 },
      { label: '经常胃胀、反酸、便秘腹泻交替', score: 2 }
    ]
  },
  {
    id: 'C3', dimension: 'C', dimensionName: '消化与代谢',
    title: '体重变化',
    options: [
      { label: '体重稳定，波动在正常范围内', score: 0 },
      { label: '近半年体重变化超过3kg，没有刻意控制', score: 1 },
      { label: '体重持续上升或下降，衣服尺寸明显改变', score: 2 }
    ]
  },
  {
    id: 'D1', dimension: 'D', dimensionName: '免疫与体能',
    title: '感冒/生病频率',
    options: [
      { label: '一年感冒不超过2次，恢复快', score: 0 },
      { label: '一个季度感冒1次，需要一周左右恢复', score: 1 },
      { label: '几乎每月都在感冒或嗓子疼，反反复复', score: 2 }
    ]
  },
  {
    id: 'D2', dimension: 'D', dimensionName: '免疫与体能',
    title: '伤口愈合与恢复',
    options: [
      { label: '小伤口几天就愈合，运动后肌肉酸痛1-2天恢复', score: 0 },
      { label: '伤口愈合偏慢，运动后酸痛持续3-4天', score: 1 },
      { label: '很小的伤口也要很久才好，运动后的疲劳感持续一周以上', score: 2 }
    ]
  },
  {
    id: 'D3', dimension: 'D', dimensionName: '免疫与体能',
    title: '运动习惯',
    options: [
      { label: '每周运动3次以上，有出汗的锻炼', score: 0 },
      { label: '偶尔散步或做家务，很少专门锻炼', score: 1 },
      { label: '几乎不运动，爬三层楼就气喘吁吁', score: 2 }
    ]
  },
  {
    id: 'E1', dimension: 'E', dimensionName: '疼痛与体态',
    title: '肩颈状况',
    options: [
      { label: '肩颈轻松，没有不适', score: 0 },
      { label: '久坐后偶尔僵硬酸痛，活动后缓解', score: 1 },
      { label: '肩颈持续僵硬疼痛，影响转头和睡眠', score: 2 }
    ]
  },
  {
    id: 'E2', dimension: 'E', dimensionName: '疼痛与体态',
    title: '腰背状况',
    options: [
      { label: '腰背无不适，体态端正', score: 0 },
      { label: '弯腰久坐后腰部酸痛，站立活动后减轻', score: 1 },
      { label: '腰背疼痛明显，有时需要止痛贴或按摩才能缓解', score: 2 }
    ]
  },
  {
    id: 'E3', dimension: 'E', dimensionName: '疼痛与体态',
    title: '头痛情况',
    options: [
      { label: '几乎不头痛', score: 0 },
      { label: '每月1-2次轻微头痛，休息后缓解', score: 1 },
      { label: '每周头痛2次以上，有时伴恶心或眼前发黑', score: 2 }
    ]
  }
];

module.exports = questions;
