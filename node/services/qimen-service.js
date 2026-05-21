const { x64 } = require('crypto-js');
let moment = require('moment');
let calendarService = require('./calendar-service.js');
let utils = require('./utils.js');

let qimenService = {
	getChart: getChart,
	getYear: getYear,
	getMonth: getMonth,
	getDayHour: getDayHour,
	getTenProfile: getTenProfile,
	getMonthTenProfile: getMonthTenProfile,
	getBasicFlavourable: getBasicFlavourable,
	filterFlavourable: filterFlavourable,
	arrangeElement: arrangeElement,
	getBaziLib: getBaziLib,
	getBaziPost: getBaziPost,
	getQimenChart: getQimenChart,
	getDestiny: getDestiny,
	getFormation: getFormation
};

const IMAGE_TYPE = 0;
const PARAGRAPH_TYPE = 1;

const stems = ["geng", "xin", "ren", "gui", "jia", "yi", "bing", "ding", "wus", "ji"];
const branches = ["zi", "chou","yin","mao","chen","si","wub","wei","shen","you","xu","hai"];
const terms = [
	"minor_cold", 
	"start_of_spring",
	"awakening_of_insect",
	"clear_and_bright",
	"start_of_summer",
	"grain_in_ear",
	"minor_heat",
	"start_of_autumn",
	"white_dew",
	"cold_dew",
	"start_of_winter",
	"major_snow"];

const jiazi = [
	'jia zi', 'yi chou', 'bing yin', 'ding mao', 'wus chen', 'ji si', 'geng wub', 'xin wei', 'ren shen', 'gui you', 'jia xu', 'yi hai',
	'bing zi', 'ding chou', 'wus yin', 'ji mao', 'geng chen', 'xin si', 'ren wub', 'gui wei', 'jia shen', 'yi you', 'bing xu', 'ding hai',
	'wus zi', 'ji chou', 'geng yin', 'xin mao', 'ren chen', 'gui si', 'jia wub', 'yi wei', 'bing shen', 'ding you', 'wus xu', 'ji hai',
	'geng zi', 'xin chou', 'ren yin', 'gui mao', 'jia chen', 'yi si', 'bing wub', 'ding wei', 'wus shen', 'ji you', 'geng xu', 'xin hai',
	'ren zi', 'gui chou', 'jia yin', 'yi mao', 'bing chen', 'ding si', 'wus wub', 'ji wei', 'geng shen', 'xin you', 'ren xu', 'gui hai'
];

const yang = ['jia', 'bing', 'wus', 'geng', 'ren'];
const yin = ['yi', 'ding', 'ji', 'xin', 'gui'];

const hiddenStem = {
	"zi": ['gui'],
	"chou": ['ji', 'gui', 'xin'],
	"yin": ['jia', 'bing', 'wus'],
	"mao": ['yi'],
	"chen": ['wus', 'yi', 'gui'],
	"si": ['bing', 'wus', 'geng'],
	"wub": ['ding', 'ji'],
	"wei": ['ji', 'ding', 'yi'],
	"shen": ['geng', 'ren', 'wus'],
	"you": ['xin'],
	"xu": ['wus', 'xin', 'ding'],
	"hai": ['ren', 'jia']
}

const woodElement = ['jia', 'yi', 'yin', 'mao'];
const fireElement = ['bing', 'ding', 'si', 'wub'];
const earthElement = ['wus', 'ji', 'chou', 'chen', 'wei', 'xu'];
const metalElement = ['geng', 'xin', 'shen', 'you'];
const waterElement = ['ren', 'gui', 'hai', 'zi'];

const stemYinYangElement = {
	"wood": {"yang":"jia", "yin":"yi"},
	"fire": {"yang":"bing", "yin":"ding"},
	"earth":  {"yang":"wus", "yin":"ji"},
	"metal": {"yang":"geng", "yin":"xin"},
	"water": {"yang":"ren", "yin":"gui"}
}

const fiveElement = ['wood', 'fire', 'earth', 'metal', 'water'];

const fiveElementList = {
	"wood": woodElement,
	"fire": fireElement,
	"earth": earthElement,
	"metal": metalElement,
	"water": waterElement
}

const fu = ['same', 'produce_in'];
const yi = ['counter_in', 'counter_out', 'produce_out'];

const relations = {
	"fire": {
		"fire": "same",
		"water": "counter_in",
		"wood": "produce_in",
		"metal": "counter_out",
		"earth": "produce_out",
	},
	"water": {
		"water": "same",
		"earth": "counter_in",
		"metal": "produce_in",
		"fire": "counter_out",
		"wood": "produce_out",
	},
	"wood": {
		"wood": "same",
		"metal": "counter_in",
		"water": "produce_in",
		"earth": "counter_out",
		"fire": "produce_out",
	},
	"metal": {
		"metal": "same",
		"fire": "counter_in",
		"earth": "produce_in",
		"wood": "counter_out",
		"water": "produce_out",
	},
	"earth": {
		"earth": "same",
		"wood": "counter_in",
		"fire": "produce_in",
		"water": "counter_out",
		"metal": "produce_out",
	}
};

const sixtyJiaZi = [
	['jia zi', 'yi chou', 'bing yin', 'ding mao', 'wus chen', 'ji si', 'geng wub', 'xin wei', 'ren shen', 'gui you'],
	['jia xu', 'yi hai', 'bing zi', 'ding chou', 'wus yin', 'ji mao', 'geng chen', 'xin si', 'ren wub', 'gui wei'],
	['jia shen', 'yi you', 'bing xu', 'ding hai', 'wus zi', 'ji chou', 'geng yin', 'xin mao', 'ren chen', 'gui si' ],
	['jia wub', 'yi wei', 'bing shen', 'ding you', 'wus xu', 'ji hai', 'geng zi', 'xin chou', 'ren yin', 'gui mao'],
	['jia chen', 'yi si', 'bing wub', 'ding wei', 'wus shen', 'ji you', 'geng xu', 'xin hai', 'ren zi', 'gui chou'],
	['jia yin', 'yi mao', 'bing chen', 'ding si', 'wus wub', 'ji wei', 'geng shen', 'xin you', 'ren xu', 'gui hai']
]

const upperYuan = ['jia zi', 'yi chou', 'bing yin', 'ding mao', 'wus chen', 'ji mao', 'geng chen', 'xin si', 'ren wub', 'gui wei', 'jia wub', 'yi wei', 'bing shen', 'ding you', 'wus xu', 'ji you', 'geng xu', 'xin hai', 'ren zi', 'gui chou'];
const middleYuan = ['ji si', 'geng wub', 'xin wei', 'ren shen', 'gui you', 'jia shen', 'yi you', 'bing xu', 'ding hai', 'wus zi', 'ji hai', 'geng zi', 'xin chou', 'ren yin', 'gui mao', 'jia yin', 'yi mao', 'bing chen', 'ding si', 'wus wub'];
const lowerYuan = ['jia xu', 'yi hai', 'bing zi', 'ding chou', 'wus yin', 'ji chou', 'geng yin', 'xin mao', 'ren chen', 'gui si', 'jia chen', 'yi si', 'bing wub', 'ding wei', 'wus shen', 'ji wei', 'geng shen', 'xin you', 'ren xu', 'gui hai'];

const emptiness = [
	['xu', 'hai'],
	['shen', 'you'],
	['wub', 'wei'],
	['chen', 'si'],
	['yin', 'mao'],
	['zi', 'chou'],
]

const yang1 = [{"num":9, "earth":"xin"}, {"num":5, "earth":"yi"}, {"num":7, "earth":"ji"}, {"num":8, "earth":"geng"}, {"num":1, "earth":"ren"}, {"num":3, "earth":"ding"}, {"num":4, "earth":"bing"}, {"num":6, "earth":"wus"}, {"num":2, "earth":"gui"}];
const yang2 = [{"num":1, "earth":"geng"}, {"num":6, "earth":"bing"}, {"num":8, "earth":"wus"}, {"num":9, "earth":"ji"}, {"num":2, "earth":"xin"}, {"num":4, "earth":"gui"}, {"num":5, "earth":"ding"}, {"num":7, "earth":"yi"}, {"num":3, "earth":"ren"}];
const yang3 = [{"num":2, "earth":"ji"}, {"num":7, "earth":"ding"}, {"num":9, "earth":"yi"}, {"num":1, "earth":"wus"}, {"num":3, "earth":"geng"}, {"num":5, "earth":"ren"}, {"num":6, "earth":"gui"}, {"num":8, "earth":"bing"}, {"num":4, "earth":"xin"}];
const yang4 = [{"num":3, "earth":"wus"}, {"num":8, "earth":"gui"}, {"num":1, "earth":"bing"}, {"num":2, "earth":"yi"}, {"num":4, "earth":"ji"}, {"num":6, "earth":"xin"}, {"num":7, "earth":"ren"}, {"num":9, "earth":"ding"}, {"num":5, "earth":"geng"}];
const yang5 = [{"num":4, "earth":"yi"}, {"num":9, "earth":"ren"}, {"num":2, "earth":"ding"}, {"num":3, "earth":"bing"}, {"num":5, "earth":"wus"}, {"num":7, "earth":"geng"}, {"num":8, "earth":"xin"}, {"num":1, "earth":"gui"}, {"num":6, "earth":"ji"}];
const yang6 = [{"num":5, "earth":"bing"}, {"num":1, "earth":"xin"}, {"num":3, "earth":"gui"}, {"num":4, "earth":"ding"}, {"num":6, "earth":"yi"}, {"num":8, "earth":"ji"}, {"num":9, "earth":"geng"}, {"num":2, "earth":"ren"}, {"num":7, "earth":"wus"}];
const yang7 = [{"num":6, "earth":"ding"}, {"num":2, "earth":"geng"}, {"num":4, "earth":"ren"}, {"num":5, "earth":"gui"}, {"num":7, "earth":"bing"}, {"num":9, "earth":"wus"}, {"num":1, "earth":"ji"}, {"num":3, "earth":"xin"}, {"num":8, "earth":"yi"}];
const yang8 = [{"num":7, "earth":"gui"}, {"num":3, "earth":"ji"}, {"num":5, "earth":"xin"}, {"num":6, "earth":"ren"}, {"num":8, "earth":"ding"}, {"num":1, "earth":"yi"}, {"num":2, "earth":"wus"}, {"num":4, "earth":"geng"}, {"num":9, "earth":"bing"}];
const yang9 = [{"num":8, "earth":"ren"}, {"num":4, "earth":"wus"}, {"num":6, "earth":"geng"}, {"num":7, "earth":"xin"}, {"num":9, "earth":"gui"}, {"num":2, "earth":"bing"}, {"num":3, "earth":"yi"}, {"num":5, "earth":"ji"}, {"num":1, "earth":"ding"}];

const yin1 = [{"num":9, "earth":"ding"}, {"num":5, "earth":"ji"}, {"num":7, "earth":"yi"}, {"num":8, "earth":"bing"}, {"num":1, "earth":"gui"}, {"num":3, "earth":"xin"}, {"num":4, "earth":"geng"}, {"num":6, "earth":"wus"}, {"num":2, "earth":"ren"}];
const yin2 = [{"num":1, "earth":"bing"}, {"num":6, "earth":"geng"}, {"num":8, "earth":"wus"}, {"num":9, "earth":"yi"}, {"num":2, "earth":"ding"}, {"num":4, "earth":"ren"}, {"num":5, "earth":"xin"}, {"num":7, "earth":"ji"}, {"num":3, "earth":"gui"}];
const yin3 = [{"num":2, "earth":"yi"}, {"num":7, "earth":"xin"}, {"num":9, "earth":"ji"}, {"num":1, "earth":"wus"}, {"num":3, "earth":"bing"}, {"num":5, "earth":"gui"}, {"num":6, "earth":"ren"}, {"num":8, "earth":"geng"}, {"num":4, "earth":"ding"}];
const yin4 = [{"num":3, "earth":"wus"}, {"num":8, "earth":"ren"}, {"num":1, "earth":"geng"}, {"num":2, "earth":"ji"}, {"num":4, "earth":"yi"}, {"num":6, "earth":"ding"}, {"num":7, "earth":"gui"}, {"num":9, "earth":"xin"}, {"num":5, "earth":"bing"}];
const yin5 = [{"num":4, "earth":"ji"}, {"num":9, "earth":"gui"}, {"num":2, "earth":"xin"}, {"num":3, "earth":"geng"}, {"num":5, "earth":"wus"}, {"num":7, "earth":"bing"}, {"num":8, "earth":"ding"}, {"num":1, "earth":"ren"}, {"num":6, "earth":"yi"}];
const yin6 = [{"num":5, "earth":"geng"}, {"num":1, "earth":"ding"}, {"num":3, "earth":"ren"}, {"num":4, "earth":"xin"}, {"num":6, "earth":"ji"}, {"num":8, "earth":"yi"}, {"num":9, "earth":"bing"}, {"num":2, "earth":"gui"}, {"num":7, "earth":"wus"}];
const yin7 = [{"num":6, "earth":"xin"}, {"num":2, "earth":"bing"}, {"num":4, "earth":"gui"}, {"num":5, "earth":"ren"}, {"num":7, "earth":"geng"}, {"num":9, "earth":"wus"}, {"num":1, "earth":"yi"}, {"num":3, "earth":"ding"}, {"num":8, "earth":"ji"}];
const yin8 = [{"num":7, "earth":"ren"}, {"num":3, "earth":"yi"}, {"num":5, "earth":"ding"}, {"num":6, "earth":"gui"}, {"num":8, "earth":"xin"}, {"num":1, "earth":"ji"}, {"num":2, "earth":"wus"}, {"num":4, "earth":"bing"}, {"num":9, "earth":"geng"}];
const yin9 = [{"num":8, "earth":"gui"}, {"num":4, "earth":"wus"}, {"num":6, "earth":"bing"}, {"num":7, "earth":"ding"}, {"num":9, "earth":"ren"}, {"num":2, "earth":"geng"}, {"num":3, "earth":"ji"}, {"num":5, "earth":"yi"}, {"num":1, "earth":"xin"}];

const qimenBase = {
	"winter_solstice": [yang1, yang7, yang4],
	"minor_cold": [yang2, yang8, yang5],
	"major_cold": [yang3, yang9, yang6],
	"start_of_spring": [yang8, yang5, yang2],
	"rain_water": [yang9, yang6, yang3],
	"awakening_of_insect": [yang1, yang7, yang4],
	"vernal_equinox": [yang3, yang9, yang6],
	"clear_and_bright": [yang4, yang1, yang7],
	"grain_rain": [yang5, yang2, yang8],
	"start_of_summer": [yang4, yang1, yang7],
	"grain_full": [yang5, yang2, yang8],
	"grain_in_ear": [yang6, yang3, yang9],
	"summer_solstice": [yin9, yin3, yin6],
	"minor_heat": [yin8, yin2, yin5],
	"major_heat": [yin7, yin1, yin4],
	"start_of_autumn": [yin2, yin5, yin8],
	"limit_of_heat": [yin1, yin4, yin7],
	"white_dew": [yin9, yin3, yin6],
	"autumnal_equinox": [yin7, yin1, yin4],
	"cold_dew": [yin6, yin9, yin3],
	"frost_descent": [yin5, yin8, yin2],
	"start_of_winter": [yin6, yin9, yin3],
	"minor_snow": [yin5, yin8, yin2],
	"major_snow": [yin4, yin7, yin1]
}

const heavenPlateFlow = [0,1,2,5,8,7,6,3];
const luoshuFlow = [4,9,2,3,5,7,8,1,6];
const eightDoors = ['delusion_door', 'scenery_door', 'death_door', 'fear_door', 'open_door', 'rest_door', 'life_door', 'harm_door'];
const eightDoorsSequence = ['rest_door', 'death_door', 'harm_door', 'delusion_door', 'open_door', 'fear_door', 'life_door', 'scenery_door'];

const nineStar = ['assistant_star', 'hero_star', 'grain_star', 'destructor_star', 'bird_star', 'pillar_star', 'ambassador_star', 'grass_star', 'heart_star'];
const nineStarSequence = ['grass_star', 'ambassador_star', 'destructor_star', 'assistant_star', 'hero_star', 'grain_star', 'pillar_star', 'heart_star'];

const deityForwardFlow = ['chief_deity', 'snake_deity', 'moon_deity', 'harmony_deity', 'hook_deity', 'phoenix_deity', 'earth_deity', 'heaven_deity'];
const deityReverseFlow = ['chief_deity', 'heaven_deity', 'earth_deity', 'tortoise_deity', 'tiger_deity', 'harmony_deity', 'moon_deity', 'snake_deity'];

const constellationSequence = [
	'constellation_jiao_1', 'constellation_kang_2',  'constellation_di_3',  'constellation_fang_4',  'constellation_xin_5',  'constellation_wei_6',  'constellation_ji_7',
	'constellation_dou_8', 'constellation_niu_9',  'constellation_nv_10',  'constellation_xu_11',  'constellation_wei_12',  'constellation_shi_13',  'constellation_bi_14',
	'constellation_kui_15', 'constellation_lou_16',  'constellation_wei_17',  'constellation_mao_18',  'constellation_bi_19',  'constellation_zui_20',  'constellation_can_21',
	'constellation_jing_22', 'constellation_gui_23',  'constellation_liu_24',  'constellation_xing_25',  'constellation_zhang_26',  'constellation_yi_27',  'constellation_zhen_28'
]

async function getChart(year, month, day, hour, name, gender = M, timezone = 8, isDestiny) {

	let result = {};
	result['name'] = name;
	result['gender'] = gender ===  "M" ? "male": "female";
	let actualYear = year
	let tzDiff = (parseFloat(timezone) - 8) * 60;

	// check is after li chun	
	let lichun = await calendarService.getSolarTerm(terms[1], year);
	lichun = moment(lichun).add(tzDiff, 'm').format('Y-MM-DD HH:mm:ss');

	let dobStr = year + '-' + month + '-' + day + " " + ( hour == null? "00:00" : hour);

	year = moment(dobStr, 'YYYY-MM-DD HH:mm').format('YYYY')
	month = moment(dobStr, 'YYYY-MM-DD HH:mm').format('MM')
	day = moment(dobStr, 'YYYY-MM-DD HH:mm').format('DD')
	hour = moment(dobStr, 'YYYY-MM-DD HH:mm').format('HH:mm')
	dobStr = moment(dobStr, 'YYYY-MM-DD HH:mm').format('YYYY-MM-DD HH:mm');
	
	let isAfter = moment(dobStr).isSameOrAfter(moment(lichun))
	if (!isAfter) actualYear = parseInt(year) - 1 + ''; 
	else actualYear = actualYear + ''; //convert to string
	result['year'] = await this.getYear(actualYear);
	result['month'] = await this.getMonth(year, actualYear, month, dobStr);
	result = await this.getDayHour(result, dobStr, true, hour);
	result = await this.getQimenChart(result, actualYear, dobStr)
	if (isDestiny) result = await this.getDestiny(result)
	else result = await this.getFormation(result)

	result['term'] = lichun;
	result['after'] = isAfter;
	result['dob'] = dobStr;
	
	return result;
}

async function getYear(year) {

	let result = {}
	year = year + ''; //convert to string
	let standard = "1900";
	let standardHeader = standard.slice(0, 2);
	let yearHeader = year.slice(0, 2);
	let yearLastDigit = year.slice(3, 4);
	let yearLastTwoDigit = year.slice(2, 4);

	result['stem'] = stems[parseInt(yearLastDigit)];

	let diff = parseInt(yearHeader) - parseInt(standardHeader);
	let deduct = diff * 100;
	let sum = parseInt(yearLastTwoDigit) + deduct;
	if (sum >= 0) {
		result['branch'] = branches[sum % 12];
	} else {
		result['branch'] = branches[(sum % 12) + 12];
	}
	result['hidden'] = hiddenStem[result['branch']];

	return result;
}

async function getMonth(year, actualYear, month, dobStr, tzDiff) {

	let yearLastDigit = actualYear.slice(3, 4);
	let yearStem = stems[parseInt(yearLastDigit)];
	let termDate = await calendarService.getSolarTerm(terms[parseInt(month) - 1], year);
	termDate = moment(termDate).add(tzDiff, 'm').format('Y-MM-DD HH:mm:ss');

	let isAfter = moment(dobStr).isSameOrAfter(moment(termDate));
	let monthWuhu = parseInt(month) > 0 ? parseInt(month) - 1 : 11;
	if (!isAfter) monthWuhu = monthWuhu > 0 ? monthWuhu - 1 : 11;

	let wuhuList = [
		['ding chou', 'bing yin', 'ding mao', 'wus chen', 'ji si', 'geng wub', 'xin wei', 'ren shen', 'gui you', 'jia xu', 'yi hai', 'bing zi'],
		['ji chou', 'wus yin', 'ji mao', 'geng chen', 'xin si', 'ren wub', 'gui wei', 'jia shen', 'yi you', 'bing xu', 'ding hai', 'wus zi'],
		['xin chou', 'geng yin', 'xin mao', 'ren chen', 'gui si', 'jia wub', 'yi wei', 'bing shen', 'ding you', 'wus xu', 'ji hai', 'geng zi'],
		['gui chou', 'ren yin', 'gui mao', 'jia chen', 'yi si', 'bing wub', 'ding wei', 'wus shen', 'ji you', 'geng xu', 'xin hai', 'ren zi'],
		['yi chou', 'jia yin', 'yi mao', 'bing chen', 'ding si', 'wus wub', 'ji wei', 'geng shen', 'xin you', 'ren xu', 'gui hai', 'jia zi']
	];

	let wuhuPos = null;
	switch (yearStem) {
		case "jia":
		case "ji":
			wuhuPos = 0;
			break;
		case "yi":
		case "geng":
			wuhuPos = 1;
			break;
		case "bing":
		case "xin":
			wuhuPos = 2;
			break;
		case "ding":
		case "ren":
			wuhuPos = 3;
			break;
		case "wus":
		case "gui":
			wuhuPos = 4;
			break;
	}

	let wuhu = wuhuList[wuhuPos][monthWuhu];
	let wuhuArr = wuhu.split(" ");

	let result = {}
	result['stem'] = wuhuArr[0];
	result['branch'] = wuhuArr[1];
	result['hidden'] = hiddenStem[result['branch']];


	return result;
}

async function getDayHour(result, dobStr, doubleZi, hour) {

	// let jiaziDay = '2023-03-06 23:00'
	// if (doubleZi) 
	let jiaziDay = '2023-03-07'

	let dobStrArr = dobStr.split(" ");
	let dobHour = hour == null ? dobStrArr[1] : hour;

	let refer = moment(jiaziDay, 'YYYY-MM-DD');
	let input = moment(dobStr, 'YYYY-MM-DD');

	var dobHourArr = dobHour.split(":");
	let actualHour = parseInt(dobHourArr[0]);

	let isSameOrAfter = moment(dobStr).isSameOrAfter(moment(jiaziDay))

	let diff = refer.diff(input, 'days');
	let hourDiff = refer.diff(input, 'hours');
	let dayDiff = Math.abs(diff) % 60;
	if (!isSameOrAfter) {
		dayDiff = 60 - dayDiff;
		// if (!doubleZi) dayDiff + 1;
		if (dayDiff == 60) dayDiff = 0;
		
	}

	let wuhuDiff = diff;
	if (!isSameOrAfter) {
		wuhuDiff = 5 - Math.abs(wuhuDiff) % 5;
		if (wuhuDiff == 5) wuhuDiff = 0;
	} else{
		wuhuDiff = Math.abs(wuhuDiff) % 5;
	}
	

	var timeArrPos = 0	
	switch (true) {
		case actualHour >= 23:
			timeArrPos = 0;
			if (!doubleZi) {
				dayDiff += 1;
				if (dayDiff == 60) dayDiff = 0
			} 
			wuhuDiff = wuhuDiff == 4? 0: wuhuDiff + 1;
			break;
		case actualHour >= 21:
			timeArrPos = 11;
			break;
		case actualHour >= 19:
			timeArrPos = 10;
			break;
		case actualHour >= 17:
			timeArrPos = 9;
			break;
		case actualHour >= 15:
			timeArrPos = 8;
			break;
		case actualHour >= 13:
			timeArrPos = 7;
			break;
		case actualHour >= 11:
			timeArrPos = 6;
			break;
		case actualHour >= 9:
			timeArrPos = 5;
			break;
		case actualHour >= 7:
			timeArrPos = 4;
			break;
		case actualHour >= 5:
			timeArrPos = 3;
			break;
		case actualHour >= 3:
			timeArrPos = 2;
			break;
		case actualHour >= 1:
			timeArrPos = 1;
			break;	
		default:
			timeArrPos = 0;
			break;
	}

	result['day'] = {};
	result['hour'] = {};

	let jiaziArr = jiazi[dayDiff].split(" ");
	result['day']['stem'] = jiaziArr[0];
	result['day']['branch'] = jiaziArr[1];
	result['day']['hidden'] = hiddenStem[result['day']['branch']];
	result['day']['jiaziArr'] = jiaziArr;
	result['day']['dayDiff'] = dayDiff;
	result['day']['refer'] = refer;
	result['day']['input'] = dobStr;

	sixtyJiaZi.forEach((sixXun, index) => {
		if (sixXun.includes(jiazi[dayDiff])) result['emptiness'] = emptiness[index];
	});

	let wushuList = [
		['jia zi', 'yi chou', 'bing yin', 'ding mao', 'wus chen', 'ji si', 'geng wub', 'xin wei', 'ren shen', 'gui you', 'jia xu', 'yi hai'],
		['bing zi', 'ding chou', 'wus yin', 'ji mao', 'geng chen', 'xin si', 'ren wub', 'gui wei', 'jia shen', 'yi you', 'bing xu', 'ding hai'],
		['wus zi', 'ji chou', 'geng yin', 'xin mao', 'ren chen', 'gui si', 'jia wub', 'yi wei', 'bing shen', 'ding you', 'wus xu', 'ji hai'],
		['geng zi', 'xin chou', 'ren yin', 'gui mao', 'jia chen', 'yi si', 'bing wub', 'ding wei', 'wus shen', 'ji you', 'geng xu', 'xin hai'],
		['ren zi', 'gui chou', 'jia yin', 'yi mao', 'bing chen', 'ding si', 'wus wub', 'ji wei', 'geng shen', 'xin you', 'ren xu', 'gui hai']];	

	let wushuArr = wushuList[wuhuDiff][timeArrPos].split(" ");
	result['hour']['stem'] = wushuArr[0];
	result['hour']['branch'] = wushuArr[1];
	result['hour']['hidden'] = hiddenStem[result['hour']['branch']];

	return result;
}

async function getQimenChart(result, actualYear, dobStr) {

	let seasonList = await calendarService.getSolarTermList(null, actualYear);
	let dayPillar = result['day']['stem'] + " " + result['day']['branch'];
	let hoursPillar = result['hour']['stem'] + " " + result['hour']['branch'];

	const yuan_type_upper = 0;
	const yuan_type_middle = 1;
	const yuan_type_lower = 2;
	result['qimen'] = {};

	let referenceDate = '1901-01-01';
	let constellationDate = '1994-11-24';
	let counter = 1;

	let found = false;
	let findDate = moment(dobStr).format('YYYY-MM-DD');
	let firstTime = true;
	let inCounter = 0;
	let Counter23 = 0;
		
	do {
		inCounter++;
		found = true;
		referenceDate = moment(referenceDate).add(15, 'd').format('YYYY-MM-DD');			
		
		if (moment(findDate).isSameOrAfter(moment(referenceDate))) {
			found = false;
			if (counter == 11) {
				let point = await calendarService.getSolarTerm('summer_solstice', moment(referenceDate).format('YYYY'));
				if (moment(referenceDate).isBefore(moment(point))) {
						let refer = moment(referenceDate, 'YYYY-MM-DD');
						let input = moment(point, 'YYYY-MM-DD');
						let diff = refer.diff(input, 'days');
						let dayDiff = Math.abs(diff);
						dayDiff += 1; //JY day count include the start and end date
						if (parseInt(dayDiff) < 10) counter ++;
				} else counter++;	
				
			} else if (counter == 23) {
				Counter23++
				let point = await calendarService.getSolarTerm('winter_solstice', moment(referenceDate).format('YYYY'));
				if (moment(referenceDate).isBefore(moment(point))) {
						let refer = moment(referenceDate, 'YYYY-MM-DD');
						let input = moment(point, 'YYYY-MM-DD');
						let diff = refer.diff(input, 'days');
						let dayDiff = Math.abs(diff);
						dayDiff += 1; //JY day count include the start and end date
						if (parseInt(dayDiff) < 10) counter ++;
				} else counter++;
				
			} else {
				counter++;
			}
			
		}
		if (counter == 24) counter = 0;
	} while (found == false);

	let constellationDiff = moment(constellationDate, 'YYYY-MM-DD')
	constellationDiff = constellationDiff.diff(findDate, 'days');
	if (moment(findDate).isSameOrAfter(moment(constellationDate))) {

		result['day_constellation'] = constellationSequence[Math.abs(constellationDiff)%28];
	} else {
		let tempDiff = Math.abs(constellationDiff)%28;
		if (tempDiff > 0) result['day_constellation'] = constellationSequence[28-tempDiff];
		else result['day_constellation'] = constellationSequence[tempDiff];
	}

	let yuan_type = null;	
	if (upperYuan.includes(dayPillar)) yuan_type = yuan_type_upper;
	if (middleYuan.includes(dayPillar)) yuan_type = yuan_type_middle;
	if (lowerYuan.includes(dayPillar)) yuan_type = yuan_type_lower;

	let baseKey = Object.keys(qimenBase);

	// get earth plate
	const actualKey = baseKey[counter];
	result['yuan_type'] = yuan_type;
	result['referenceDate'] = referenceDate;
	result['counter'] = counter;
	result['actualKey'] = actualKey;
	result['qimen'] =  JSON.parse(JSON.stringify(qimenBase[actualKey][yuan_type]));
	result['dayPillar'] = dayPillar;
	result['hoursPillar'] = hoursPillar;
	result['qimen'][2].earthHidden = result['qimen'][4].earth;
	result['qimen'][4].heaven = result['qimen'][4].earth;

	switch (result['day']['branch']) {
		case "yin":
		case "wub":
		case "xu":
			result['qimen_sky_horse'] = ['shen'];
			break;
		case "si":
		case "you":
		case "chou":
			result['qimen_sky_horse'] = ['hai'];
			break;
		case "shen":
		case "zi":
		case "chen":
			result['qimen_sky_horse'] = ['yin'];
			break;
		case "hai":
		case "mao":
		case "wei":
			result['qimen_sky_horse'] = ['si'];
			break;
	}

	// get basic info
	const direction = ['south_east', 'south', 'south_west', 'east', 'west', 'north_eart', 'north', 'north_west'];
	const gua = ['xun_gua', 'li_gua', 'kun_gua', 'zhen_gua', 'dui_gua', 'gen_gua', 'kan_gua', 'qian_gua'];

	let qimenCount = 0
	result['qimen'].forEach((qimen, index) => {
		if (index != 5) {
			qimen.direction = direction[qimenCount];
			qimen.gua = gua[qimenCount];
			qimenCount++;
		}
	});


	// get heaven plate
	let isYangStructure = counter < 12 ? true : false;
	let leadStem = null;
	let leadStemIndex = null;
	let heavenStartPoint = null;
	let earthStartPoint = null;
	let indexOfHourinSixtyXun = null
	let qimenEmptiness = null;
	let dayRef = null;
	sixtyJiaZi.forEach((sixXun, index) => {
		if (sixXun.includes(hoursPillar)) {
			switch (index) {
				case 0:
					leadStem = 'wus';
					break;
				case 1:
					leadStem = 'ji';
					break;
				case 2:
					leadStem = 'geng';
					break;
				case 3:
					leadStem = 'xin';
					break;
				case 4:
					leadStem = 'ren';
					break;
				case 5:
					leadStem = 'gui';
					break;
			}
			
			indexOfHourinSixtyXun = sixXun.indexOf(hoursPillar);
		}

		if (sixXun.includes(dayPillar)) {
			switch (index) {
				case 0:
					dayRef = 'wus';
					break;
				case 1:
					dayRef = 'ji';
					break;
				case 2:
					dayRef = 'geng';
					break;
				case 3:
					dayRef = 'xin';
					break;
				case 4:
					dayRef = 'ren';
					break;
				case 5:
					dayRef = 'gui';
					break;
			}
		}
	});	

	result['dayRef'] = dayRef;

	sixtyJiaZi.forEach((sixXun, index) => {
		if (sixXun.includes(dayPillar)) {
			qimenEmptiness = emptiness[index];
		}
	});	

	let eightDoorSixtyXunStartPoint = null;
	let eightDoorLuoShuPos = null;
	result['qimenEmptiness'] = qimenEmptiness;

	for (let index = 0; index < result['qimen'].length; index++) {
		
		if (result['qimen'][index].earth == leadStem) {
			leadStemIndex = index;
			eightDoorSixtyXunStartPoint = luoshuFlow[index];
			if (leadStemIndex == 4) leadStemIndex = 2;
			earthStartPoint = heavenPlateFlow.indexOf(leadStemIndex);
		}
		// result['qimen'][index].heavenHidden = null;
		
		if ((result['hour']['stem'] != "jia" && result['qimen'][index].earth == result['hour']['stem']) || (result['hour']['stem'] == "jia" && result['qimen'][index].earth == leadStem)) {
			result['index'] = index;
			let tempLeadStemIndex = null;
			// find lead stem position
			for (let index2 = 0; index2 < result['qimen'].length; index2++) {
				if ( result['qimen'][index2].earth == leadStem) {
					tempLeadStemIndex = index2;
				}
			}

			if (index == 4 ) {
				result['qimen'][2].heaven = leadStem;
				heavenStartPoint = heavenPlateFlow.indexOf(2);
			} else {
				if (tempLeadStemIndex == 4) result['qimen'][index].heaven = result['qimen'][2].earth;
				else result['qimen'][index].heaven = leadStem;

				if (result['qimen'][index].heaven === result['qimen'][2].earth) {
					result['qimen'][index].heavenHidden = result['qimen'][2].earthHidden;	
				} 
				heavenStartPoint = heavenPlateFlow.indexOf(index);
			}
			
		}
		
	}

	result['heavenStartPoint'] = heavenStartPoint;
	
	let nextEarthPoint = heavenStartPoint;
	let nextHeavenPoint = earthStartPoint;
	let target = null;
	for (let index = 1; index < 8; index++) {
		nextEarthPoint = nextEarthPoint + 1 > 7 ? 0 : nextEarthPoint + 1;
		nextHeavenPoint = nextHeavenPoint + 1 > 7 ? 0 : nextHeavenPoint + 1;
		result['qimen'][heavenPlateFlow[nextEarthPoint]].heaven = result['qimen'][heavenPlateFlow[nextHeavenPoint]].earth;
		result['qimen'][heavenPlateFlow[nextEarthPoint]].nextEarthPoint = nextEarthPoint;
		result['qimen'][heavenPlateFlow[nextEarthPoint]].nextHeavenPoint = nextHeavenPoint;
		result['qimen'][heavenPlateFlow[nextEarthPoint]].pos = heavenPlateFlow[nextEarthPoint];
		if (result['qimen'][heavenPlateFlow[nextHeavenPoint]].earth == result['qimen'][2].earth) result['qimen'][heavenPlateFlow[nextEarthPoint]].heavenHidden = result['qimen'][2].earthHidden;
	}

	// get doors
	let envoyDoor = eightDoors[earthStartPoint];

	if (isYangStructure) {
		eightDoorLuoShuPos = eightDoorSixtyXunStartPoint + indexOfHourinSixtyXun;
		if (eightDoorLuoShuPos > 9) eightDoorLuoShuPos = eightDoorLuoShuPos % 9;
	} else {
		eightDoorLuoShuPos = eightDoorSixtyXunStartPoint - indexOfHourinSixtyXun;
		if (eightDoorLuoShuPos < 0) eightDoorLuoShuPos = 9 + eightDoorLuoShuPos;
	}

	if (eightDoorLuoShuPos == 5) eightDoorLuoShuPos = 2;
	if (eightDoorLuoShuPos == 0) eightDoorLuoShuPos = 9;
	let eightDoorStartPoint = luoshuFlow.indexOf(eightDoorLuoShuPos)
	eightDoorStartPoint = heavenPlateFlow.indexOf(eightDoorStartPoint);

	result['qimen'][heavenPlateFlow[eightDoorStartPoint]].door = envoyDoor;
	result['qimen'][heavenPlateFlow[eightDoorStartPoint]].envoy = true;
	for (let index = 1; index < 8; index++) {
		eightDoorStartPoint = eightDoorStartPoint + 1 > 7 ? 0 : eightDoorStartPoint + 1;
		earthStartPoint = earthStartPoint + 1 > 7 ? 0 : earthStartPoint + 1;
		result['qimen'][heavenPlateFlow[eightDoorStartPoint]].door = eightDoors[earthStartPoint];	
	}

	result['envoyDoor'] = envoyDoor;

	// get star
	let leadStar = nineStar[leadStemIndex];
	let nineStarStartPoint = heavenStartPoint;
	let nineStarIndex = nineStarSequence.indexOf(leadStar);

	// handle bird
	if (nineStarIndex < 0) {
		nineStarIndex = 5;
	} 
	
	result['qimen'][heavenPlateFlow[nineStarStartPoint]].star = nineStarSequence[nineStarIndex];
	if (nineStarIndex == 5) result['qimen'][heavenPlateFlow[nineStarStartPoint]].hiddenStar = nineStar[4];
	

	for (let index = 1; index < 8; index++) {
		nineStarStartPoint = nineStarStartPoint + 1 > 7 ? 0 : nineStarStartPoint + 1;
		nineStarIndex = nineStarIndex + 1 > 7 ? 0 : nineStarIndex + 1;
		
		result['qimen'][heavenPlateFlow[nineStarStartPoint]].star = nineStarSequence[nineStarIndex];	
		if (nineStarIndex == 5) result['qimen'][heavenPlateFlow[nineStarStartPoint]].hiddenStar = nineStar[4];
	}

	// get deity
	let deityStartPoint = heavenStartPoint;
	result['qimen'][heavenPlateFlow[deityStartPoint]].deity = deityForwardFlow[0];

	if (isYangStructure) {
		for (let index = 1; index < 8; index++) {
			deityStartPoint = deityStartPoint + 1 > 7 ? 0 : deityStartPoint + 1;
			
			result['qimen'][heavenPlateFlow[deityStartPoint]].deity = deityForwardFlow[index];	
		}
	} else {
		for (let index = 1; index < 8; index++) {
			deityStartPoint = deityStartPoint + 1 > 7 ? 0 : deityStartPoint + 1;
			
			result['qimen'][heavenPlateFlow[deityStartPoint]].deity = deityReverseFlow[index];	
		}
	}


	result['leadStem'] = leadStem;
	result['leadStar'] = leadStar;
	result['isYangStructure'] = isYangStructure;

	return result;

}

async function getDestiny(result) {
	
	result['qimen'].forEach((qimen, index) => {
		qimen.destiny = [];

		if (qimen.heaven == result['day']['stem']) {
			qimen.destiny.push('destiny_destiny');
		}

		switch (qimen.deity) {
			case 'harmony_deity':
				qimen.destiny.push('destiny_relationship');
				break;		
			default:
				break;
		}

		switch (qimen.star) {
			case 'grain_star':
				qimen.destiny.push('destiny_health');
				break;		
			default:
				break;
		}

		switch (qimen.door) {
			case 'open_door':
				qimen.destiny.push('destiny_career');
				break;	
			case 'life_door':
				qimen.destiny.push('destiny_wealth');
				break;		
			case 'delusion_door':
				qimen.destiny.push('destiny_knowledge');
				break;	
			default:
				break;
		}



		switch (qimen.heaven) {
			case result['dayRef']:
				qimen.destiny.push('destiny_soul');
				break;
			default:
				break;
		}
	});

	return result;
}

async function getFormation(result) {
	
	result['qimen'].forEach((qimen, index) => {
		qimen.formation = [];

		if ((qimen.heaven == 'yi' || qimen.heavenHidden  == 'yi')) {
			
			if (
				(index == 2 && (qimen.door == 'rest_door' || qimen.door == 'open_door')) || 
				((qimen.earth == 'xin' || qimen.earthHidden  == 'xin') && (qimen.door == 'life_door' || qimen.door == 'rest_door' || qimen.door == 'open_door'))
			) qimen.formation.push('formation_cloud_d');

			if (
				(index == 7 && (qimen.door == 'life_door' || qimen.door == 'rest_door' || qimen.door == 'open_door')) ||
				(index == 8 && qimen.door == qimen.door == 'open_door')
			) qimen.formation.push('formation_dragon_d');

			if ((qimen.earth == 'ji' || qimen.earthHidden  == 'ji') && qimen.door == 'open_door') qimen.formation.push('formation_earthly_d');

		}

		if ((qimen.heaven == 'bing' || qimen.heavenHidden  == 'bing')) {
			
			let temp = null;
			result['qimen'].forEach((qimen2) => {
				if (qimen2.deity == 'chief_deity') temp = qimen2;
			});
			if (temp.heaven == qimen.earth || qimen.earth == 'wus' || qimen.earthHidden == 'wus')  qimen.formation.push('formation_fbfic');

			if (
				((qimen.earth == 'ding' || qimen.earthHidden  == 'ding' || qimen.earth == 'wus' || qimen.earthHidden  == 'wus') && qimen.door == 'life_door') ||
				qimen.door == 'open_door'
			) qimen.formation.push('formation_heavenly_d');
		}

		if ((qimen.heaven == 'ding' || qimen.heavenHidden  == 'ding')) {
			if (qimen.door == 'rest_door' && qimen.deity == 'moon_deity') qimen.formation.push('formation_man_d');
		}
		
		if ((qimen.earth == 'bing' || qimen.earthHidden == 'bing') && (qimen.heaven == 'wus' ||qimen.heavenHidden == 'wus' || qimen.deity == 'chief_deity')) {
			qimen.formation.push('formation_gdr');
		}

		if (result['envoyDoor'] == qimen.door && (qimen.heaven == 'ding' || qimen.heavenHidden  == 'ding' || qimen.earth == 'ding' || qimen.earthHidden  == 'ding')) qimen.formation.push('formation_jmwtd');

		

// 		const eightDoors = ['delusion_door', 'scenery_door', 'death_door', 'fear_door', 'open_door', 'rest_door', 'life_door', 'harm_door'];
// const eightDoorsSequence = ['rest_door', 'death_door', 'harm_door', 'delusion_door', 'open_door', 'fear_door', 'life_door', 'scenery_door'];

// const nineStar = ['assistant_star', 'hero_star', 'grain_star', 'destructor_star', 'bird_star', 'pillar_star', 'ambassador_star', 'grass_star', 'heart_star'];
// const nineStarSequence = ['grass_star', 'ambassador_star', 'destructor_star', 'assistant_star', 'hero_star', 'grain_star', 'pillar_star', 'heart_star'];

// const deityForwardFlow = ['chief_deity', 'snake_deity', 'moon_deity', 'harmony_deity', 'hook_deity', 'phoenix_deity', 'earth_deity', 'heaven_deity'];
// const deityReverseFlow = ['chief_deity', 'heaven_deity', 'earth_deity', 'tortoise_deity', 'tiger_deity', 'harmony_deity', 'moon_deity', 'snake_deity'];

	});

	return result;
}

async function getTenProfile(result, dayStemElement) {

	let dayRef = result['day']['stem'];
	let dayRelation = relations[dayStemElement];
	let isYang = yang.includes(dayRef)? true : false;

	let resources = await utils.getObjectKey(dayRelation, 'produce_in');
	let companion = await utils.getObjectKey(dayRelation, 'same');
	let wealth = await utils.getObjectKey(dayRelation, 'counter_out');
	let output = await utils.getObjectKey(dayRelation, 'produce_out');
	let influence = await utils.getObjectKey(dayRelation, 'counter_in');

	result['element'][resources]['relation'] = "resources";
	result['element'][companion]['relation'] = "companion";
	result['element'][wealth]['relation'] = "wealth";
	result['element'][output]['relation'] = "output";
	result['element'][influence]['relation'] = "influence";

	let yangStem = isYang? "yang" : "yin";
	let yinStem = isYang? "yin" : "yang";

	result['ten_profile'] = {
		[dayRef]: "ten_f",
		[stemYinYangElement[companion][isYang? "yin" : "yang"]]: "ten_rw",
		[stemYinYangElement[resources][isYang? "yang" : "yin"]]: "ten_ir",
		[stemYinYangElement[resources][isYang? "yin" : "yang"]]: "ten_dr",
		[stemYinYangElement[wealth][isYang? "yang" : "yin"]]: "ten_iw",
		[stemYinYangElement[wealth][isYang? "yin" : "yang"]]: "ten_dw",
		[stemYinYangElement[output][isYang? "yang" : "yin"]]: "ten_eg",
		[stemYinYangElement[output][isYang? "yin" : "yang"]]: "ten_ho",
		[stemYinYangElement[influence][isYang? "yang" : "yin"]]: "ten_7k",
		[stemYinYangElement[influence][isYang? "yin" : "yang"]]: "ten_do"

	}

	return result;
}

async function getMonthTenProfile(result, dayStemElement, currentYear) {

	// let dayRef = currentYear['stem'];
	let dayRef = result['day']['stem'];
	let dayRelation = relations[dayStemElement];
	let isYang = yang.includes(dayRef)? true : false;

	let resources = await utils.getObjectKey(dayRelation, 'produce_in');
	let companion = await utils.getObjectKey(dayRelation, 'same');
	let wealth = await utils.getObjectKey(dayRelation, 'counter_out');
	let output = await utils.getObjectKey(dayRelation, 'produce_out');
	let influence = await utils.getObjectKey(dayRelation, 'counter_in');

	let yangStem = isYang? "yang" : "yin";
	let yinStem = isYang? "yin" : "yang";

	result['month_ten_profile'] = {
		[dayRef]: "ten_f",
		[stemYinYangElement[companion][isYang? "yin" : "yang"]]: "ten_rw",
		[stemYinYangElement[resources][isYang? "yang" : "yin"]]: "ten_ir",
		[stemYinYangElement[resources][isYang? "yin" : "yang"]]: "ten_dr",
		[stemYinYangElement[wealth][isYang? "yang" : "yin"]]: "ten_iw",
		[stemYinYangElement[wealth][isYang? "yin" : "yang"]]: "ten_dw",
		[stemYinYangElement[output][isYang? "yang" : "yin"]]: "ten_eg",
		[stemYinYangElement[output][isYang? "yin" : "yang"]]: "ten_ho",
		[stemYinYangElement[influence][isYang? "yang" : "yin"]]: "ten_7k",
		[stemYinYangElement[influence][isYang? "yin" : "yang"]]: "ten_do"

	}

	return result;
}

async function getBasicFlavourable(result, dayElementRelation) {
	
	if (result['self_strong']) {		
		fiveElement.forEach(async element => {
			if (yi.includes(dayElementRelation[element])) result['element'][element]['favourable'] = true;
			else result['element'][element]['favourable'] = false;					
		});
	} else {
		fiveElement.forEach(async element => {
			if (fu.includes(dayElementRelation[element])) result['element'][element]['favourable'] = true;
			else result['element'][element]['favourable'] = false;					
		});	
	}

	return result;
}

async function filterFlavourable(result) {	

	for (let index = 0; index < fiveElement.length; index++) {

		if (result['element'][fiveElement[index]]['point'] >= 3) {

			result['element'][fiveElement[index]]['favourable'] = false;
			let elementList = relations[fiveElement[index]];
			let counterElement = await utils.getObjectKey(elementList, 'counter_in');

			if (result['element'][counterElement]['point'] >= 3) {
				result['element'][counterElement]['favourable'] = false;
				let elementList2 = relations[counterElement];
				let counterElement2 = await utils.getObjectKey(elementList2, 'counter_in');
				result['element'][counterElement2]['favourable'] = true;
			} else {
				result['element'][counterElement]['favourable'] = true;
			}
		}
		
	}

	return result;
}

async function arrangeElement(result) {

	let tempElement = result['element'];
	result['element'] = {};
	let sequences = ["companion","output","wealth","influence","resources"];

	for (let i = 0; i < sequences.length; i++) {
		for (let index in tempElement) {
			if (tempElement[index].relation == sequences[i]) result['element'][index]	= tempElement[index];
		}
		
	}

	return result;
}

async function getBaziLib() {

	let ten_stem = [
		{
			'slug' : 'jia_wood',
			'img' : '/images/JIA.png',
			'title' : 'jia_wood_title',
			'short_description' : ""
		},
		{
			'slug' : 'yi_wood',
			'img' : '/images/YI.png',
			'title' : 'yi_wood_title',
			'short_description' : ""
		},
		{
			'slug' : 'bing_fire',
			'img' : '/images/BING.png',
			'title' : 'bing_fire_title',
			'short_description' : ""
		},
		{
			'slug' : 'ding_fire',
			'img' : '/images/DING.png',
			'title' : 'ding_fire_title',
			'short_description' : ""
		},
		{
			'slug' : 'wus_earth',
			'img' : '/images/WUS.png',
			'title' : 'wus_earth_title',
			'short_description' : ""
		},
		{
			'slug' : 'ji_earth',
			'img' : '/images/JI.png',
			'title' : 'ji_earth_title',
			'short_description' : ""
		},
		{
			'slug' : 'geng_metal',
			'img' : '/images/GENG.png',
			'title' : 'geng_metal_title',
			'short_description' : ""
		},
		{
			'slug' : 'xin_metal',
			'img' : '/images/XIN.png',
			'title' : 'xin_metal_title',
			'short_description' : ""
		},
		{
			'slug' : 'ren_water',
			'img' : '/images/REN.png',
			'title' : 'ren_water_title',
			'short_description' : ""
		},
		{
			'slug' : 'gui_water',
			'img' : '/images/GUI.png',
			'title' : 'gui_water_title',
			'short_description' : ""
		}
	]

	let six_relation = [
		{
			'slug' : 'resources',
			'img' : '/images/RESOURCES.png',
			'title' : 'five_resources_title',
			'short_description' : ""
		},
		{
			'slug' : 'companion',
			'img' : '/images/COMPANION.png',
			'title' : 'five_companion_title',
			'short_description' : ""
		},
		{
			'slug' : 'output',
			'img' : '/images/OUTPUT.png',
			'title' : 'five_output_title',
			'short_description' : ""
		},
		{
			'slug' : 'wealth',
			'img' : '/images/WEALTH.png',
			'title' : 'five_wealth_title',
			'short_description' : ""
		},
		{
			'slug' : 'influence',
			'img' : '/images/INFLUENCE.png',
			'title' : 'five_influence_title',
			'short_description' : ""
		}
	];

	let ten_god = [
		{
			'slug' : 'dr',
			'img' : '/images/DR.png',
			'title' : 'ten_dr_title',
			'short_description' : ""
		},
		{
			'slug' : 'ir',
			'img' : '/images/IR.png',
			'title' : 'ten_ir_title',
			'short_description' : ""
		},
		{
			'slug' : 'f',
			'img' : '/images/F.png',
			'title' : 'ten_f_title',
			'short_description' : ""
		},
		{
			'slug' : 'rw',
			'img' : '/images/RW.png',
			'title' : 'ten_rw_title',
			'short_description' : ""
		},
		{
			'slug' : 'eg',
			'img' : '/images/EG.png',
			'title' : 'ten_eg_title',
			'short_description' : ""
		},
		{
			'slug' : 'ho',
			'img' : '/images/HO.png',
			'title' : 'ten_ho_title',
			'short_description' : ""
		},
		{
			'slug' : 'dw',
			'img' : '/images/DW.png',
			'title' : 'ten_dw_title',
			'short_description' : ""
		},
		{
			'slug' : 'iw',
			'img' : '/images/IW.png',
			'title' : 'ten_iw_title',
			'short_description' : ""
		},
		{
			'slug' : 'do',
			'img' : '/images/DO.png',
			'title' : 'ten_do_title',
			'short_description' : ""
		},
		{
			'slug' : '7k',
			'img' : '/images/7K.png',
			'title' : 'ten_7k_title',
			'short_description' : ""
		}
	];
	return [
		{
			'slug' : 'ten_stem',
			'img' : '/images/TenStem.png',
			'title' : 'ten_stem',
			'short_description' : 'ten_stem_short_desc',
			'articles' : ten_stem
		},
		{
			'slug' : 'six_relation_five_structure',
			'img' : '/images/SixRelation.png',
			'title' : 'six_relation_five_structure',
			'short_description' : 'six_relation_five_structure_short_desc',
			'articles' : six_relation
		},
		{
			'slug' : 'ten_god',
			'img' : '/images/TenGod.png',
			'title' : 'ten_god',
			'short_description' : 'ten_god_short_desc',
			'articles' : ten_god
		},
		
	]
}

async function getBaziPost(slug) {

	let ten_stem_p = {
		"jia_wood": 9,
		"yi_wood": 10,
		"bing_fire": 6,
		"ding_fire": 6,
		"wus_earth": 6,
		"ji_earth": 6,
		"geng_metal": 5,
		"xin_metal": 5,
		"ren_water": 5,
		"gui_water": 4
	}

	let ten_stem_style = {
		"jia_wood": {},
		"yi_wood": {},
		"bing_fire": {},
		"ding_fire": {},
		"wus_earth": {},
		"ji_earth": {},
		"geng_metal": {},
		"xin_metal": {},
		"ren_water": {},
		"gui_water": {}
	}

	let six_relation_p = {
		"resources": 19,
		"influence": 22,
		"companion": 21,
		"wealth": 21,
		"output": 21
	}

	let six_relation_style = {
		"resources": {
			"3": [
                {
                    'type' : PARAGRAPH_TYPE,
                    'style' : 'center',
                    'content' : 'resources_p4'
                }
			],
			"9": [
                {
                    'type' : PARAGRAPH_TYPE,
                    'style' : 'center',
                    'content' : 'resources_p10'
                }
			]
		},
		"influence": {
			"2": [
                {
                    'type' : PARAGRAPH_TYPE,
                    'style' : 'center',
                    'content' : 'resources_p4'
                }
			],
			"12": [
                {
                    'type' : PARAGRAPH_TYPE,
                    'style' : 'center',
                    'content' : 'resources_p10'
                }
			]
		},
		"companion": {
			"3": [
                {
                    'type' : PARAGRAPH_TYPE,
                    'style' : 'center',
                    'content' : 'resources_p4'
                }
			],
			"11": [
                {
                    'type' : PARAGRAPH_TYPE,
                    'style' : 'center',
                    'content' : 'resources_p10'
                }
			]
		},
		"wealth": {
			"3": [
                {
                    'type' : PARAGRAPH_TYPE,
                    'style' : 'center',
                    'content' : 'resources_p4'
                }
			],
			"11": [
                {
                    'type' : PARAGRAPH_TYPE,
                    'style' : 'center',
                    'content' : 'resources_p10'
                }
			]
		},
		"output": {
			"3": [
                {
                    'type' : PARAGRAPH_TYPE,
                    'style' : 'center',
                    'content' : 'resources_p4'
                }
			],
			"12": [
                {
                    'type' : PARAGRAPH_TYPE,
                    'style' : 'center',
                    'content' : 'resources_p10'
                }
			]
		}
	}

	let ten_god_p = {
		"ho": 6,
		"dw": 7,
		"ir": 9,
		"f": 10,
		"7k": 10,
		"dr": 7,
		"do": 6,
		"iw": 7,
		"rw": 9,
		"eg": 9,
	}

	let ten_god_style = {
		"ho": {},
		"dw": {},
		"ir": {},
		"f": {},
		"7k": {
			// Testing
			// "2": [
			// 	{
            //         'type' : IMAGE_TYPE,
            //         'style' : 'center',
            //         'content' : 'https://api.triqlo.com/storage/17/website/2022/07/actual/62c1c3ddb016a.png'
            //     },
            //     {
            //         'type' : PARAGRAPH_TYPE,
            //         'style' : 'left',
            //         'content' : '7k_p2'
            //     }
			// ]
		},
		"dr": {},
		"do": {},
		"iw": {},
		"rw": {},
		"eg": {},
	}

	let title = null;
	let result = {};

	if (ten_stem_p[slug] && parseInt(ten_stem_p[slug]) > 0) {
		title = `${slug}_title`;
		result['title'] = title;
		let slugArr = slug.split("_");
		let upperSlug = slugArr[0].toUpperCase();
		let image = `/images/${upperSlug}.png`

		result['content'] = [];
		result['content'].push([
			{'type' : IMAGE_TYPE,
			'style' : 'center',
			'content' : image}
		]);

		for (let index = 0; index < parseInt(ten_stem_p[slug]); index++) {
			if (!ten_stem_style[slug][index]) {
				result['content'].push([
					{'type' : PARAGRAPH_TYPE,
					'style' : 'justify',
					'content' : `${slugArr[0]}_p${index+1}`}
				]);
			} else {
				result['content'].push(ten_stem_style[slugArr[0]][index]);
			}			
		}

		return result;
	} 

	if (ten_god_p[slug] && parseInt(ten_god_p[slug]) > 0) {
		title = `ten_${slug}_title`;
		result['title'] = title;
		let upperSlug = slug.toUpperCase();
		let image = `/images/${upperSlug}.png`

		result['content'] = [];
		result['content'].push([
			{'type' : IMAGE_TYPE,
			'style' : 'center',
			'content' : image}
		]);

		for (let index = 0; index < parseInt(ten_god_p[slug]); index++) {
			if (!ten_god_style[slug][index]) {
				result['content'].push([
					{'type' : PARAGRAPH_TYPE,
					'style' : 'justify',
					'content' : `${slug}_p${index+1}`}
				]);
			} else {
				result['content'].push(ten_god_style[slug][index]);
			}			
		}

		return result;
	} 

	if (six_relation_p[slug] && parseInt(six_relation_p[slug]) > 0) {
		title = `five_${slug}_title`;
		result['title'] = title;
		let upperSlug = slug.toUpperCase();
		let image = `/images/${upperSlug}.png`

		result['content'] = [];
		result['content'].push([
			{'type' : IMAGE_TYPE,
			'style' : 'center',
			'content' : image}
		]);

		for (let index = 0; index < parseInt(six_relation_p[slug]); index++) {
			if (!six_relation_style[slug][index]) {
				result['content'].push([
					{'type' : PARAGRAPH_TYPE,
					'style' : 'justify',
					'content' : `${slug}_p${index+1}`}
				]);
			} else {
				result['content'].push(six_relation_style[slug][index]);
			}			
		}

		return result;
	} 

	return {
		'title' : 'coming_soon',
		'content' : [ ]
	}
}

module.exports = qimenService;