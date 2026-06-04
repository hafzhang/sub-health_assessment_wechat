// utils/storage.js — 本地存储工具
var STORAGE_KEY = 'assessment_history';
var MAX_RECORDS = 12;

function getRecords() {
  return wx.getStorageSync(STORAGE_KEY) || [];
}

function saveRecord(result) {
  var records = getRecords();
  var now = new Date();
  var dateStr = now.getFullYear() + '-' +
    String(now.getMonth() + 1).padStart(2, '0') + '-' +
    String(now.getDate()).padStart(2, '0');

  var record = {
    id: 'record_' + now.getTime(),
    timestamp: now.getTime(),
    date: dateStr,
    totalScore: result.totalScore,
    level: result.level,
    levelText: result.levelText,
    levelColor: result.levelColor,
    levelIcon: result.levelIcon,
    dimensions: {},
    answers: result.answers || {}
  };

  // 只存维度得分，不存完整对象
  for (var i = 0; i < result.dimensions.length; i++) {
    var dim = result.dimensions[i];
    record.dimensions[dim.key] = dim.score;
  }

  records.unshift(record);
  if (records.length > MAX_RECORDS) {
    records = records.slice(0, MAX_RECORDS);
  }

  wx.setStorageSync(STORAGE_KEY, records);
  return record;
}

function getLastRecord() {
  var records = getRecords();
  return records.length > 0 ? records[0] : null;
}

function clearRecords() {
  wx.removeStorageSync(STORAGE_KEY);
}

module.exports = {
  getRecords: getRecords,
  saveRecord: saveRecord,
  getLastRecord: getLastRecord,
  clearRecords: clearRecords
};
