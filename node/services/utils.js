
let solarLunar = require('solarlunar');
let moment = require('moment');

var utils = {
	env: process.env,
    getDate: getDate,
	getObjectKey, getObjectKey

};

async function getDate(date = null) {
	const refer = moment("2023-04-06", 'YYYY-MM-DD');
	const input = moment('2023-04-08', 'YYYY-MM-DD');
	const time = "21:52";
	var timeArr = time.split(":");
	let hour = parseInt(timeArr[0]);

	let diff = refer.diff(input, 'days')
	diff = Math.abs(diff) % 6
	
	var timeArrPos = 0	
	switch (true) {
		case hour >= 23:
			timeArrPos = 0;
			diff = diff == 0? 5: diff-1;
			break;
		case hour >= 21:
			timeArrPos = 11;
			break;
		case hour >= 19:
			timeArrPos = 10;
			break;
		case hour >= 17:
			timeArrPos = 9;
			break;
		case hour >= 15:
			timeArrPos = 8;
			break;
		case hour >= 13:
			timeArrPos = 7;
			break;
		case hour >= 11:
			timeArrPos = 6;
			break;
		case hour >= 9:
			timeArrPos = 5;
			break;
		case hour >= 7:
			timeArrPos = 4;
			break;
		case hour >= 5:
			timeArrPos = 3;
			break;
		case hour >= 3:
			timeArrPos = 2;
			break;
		case hour >= 1:
			timeArrPos = 1;
			break;	
		default:
			timeArrPos = 0;
			break;
	}
	

	const stems = [
		['甲子', '乙丑', '丙寅', '丁卯', '戊辰', '己巳', '庚午', '辛未', '壬申', '癸酉', '甲戌', '乙亥'],
		['丙子', '丁丑', '戊寅', '己卯', '庚辰', '辛巳', '壬午', '癸未', '甲申', '乙酉', '丙戌', '丁亥'],
		['戊子', '己丑', '庚寅', '辛卯', '壬辰', '癸巳', '甲午', '乙未', '丙申', '丁酉', '戊戌', '己亥'],
		['庚子', '辛丑', '壬寅', '癸卯', '甲辰', '乙巳', '丙午', '丁未', '戊申', '己酉', '庚戌', '辛亥'],
		['壬子', '癸丑', '甲寅', '乙卯', '丙辰', '丁巳', '戊午', '己未', '庚申', '辛酉', '壬戌', '癸亥']];

	let lunarInfo = solarLunar.solar2lunar(2023, 04, 08)
	lunarInfo['hour'] = stems[diff][timeArrPos]
	return lunarInfo;
}

async function getObjectKey(obj, value) {
  return Object.keys(obj).find(key => obj[key] === value);
}

module.exports = utils;