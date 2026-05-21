const { x64 } = require('crypto-js');
let moment = require('moment');
let calendarService = require('./calendar-service.js');
let utils = require('./utils.js');

let baziService = {
	getChart: getChart,
	getYear: getYear,
	getMonth: getMonth,
	getMonthList: getMonthList,
	getDayHour: getDayHour,
	getOtherInfo: getOtherInfo,
	getLuck: getLuck,
	getQuality: getQuality,
	getTenProfile: getTenProfile,
	getMonthTenProfile: getMonthTenProfile,
	getBasicScore: getBasicScore,
	getBasicFlavourable: getBasicFlavourable,
	filterFlavourable: filterFlavourable,
	arrangeElement: arrangeElement,
	getBaziLib: getBaziLib,
	getBaziPost: getBaziPost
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

const emptiness = [
	['xu', 'hai'],
	['shen', 'you'],
	['wub', 'wei'],
	['chen', 'si'],
	['yin', 'mao'],
	['zi', 'chou'],
]

const twelvesChangSheng = ["chang_sheng", "mu_yu", "guan_dai", "lin_guan", "di_wang", "shuai", "bing_cs", "si_cs", "mu", "jue", "tai", "yang_cs"];

const twelvesChangShengList = {
	"jia" : ["hai", "zi", "chou","yin","mao","chen","si","wub","wei","shen","you","xu"],
	"yi" : ["wub", "si", "chen","mao","yin","chou","zi","hai","xu","you","shen","wei"],
	"bing" : ["yin","mao","chen","si","wub","wei","shen","you","xu","hai", "zi", "chou"],
	"ding" : ["you","shen","wei", "wub", "si", "chen","mao","yin","chou","zi","hai","xu"],
	"wus" : ["yin","mao","chen","si","wub","wei","shen","you","xu","hai", "zi", "chou"],
	"ji" : ["you","shen","wei", "wub", "si", "chen","mao","yin","chou","zi","hai","xu"],
	"geng" : ["si","wub","wei","shen","you","xu","hai", "zi", "chou", "yin","mao","chen"],
	"xin" : ["zi","hai","xu","you","shen","wei", "wub", "si", "chen","mao","yin","chou"],
	"ren" : ["shen","you","xu","hai", "zi", "chou", "yin","mao","chen","si","wub","wei"],
	"gui" : ["mao","yin","chou","zi","hai","xu","you","shen","wei", "wub", "si", "chen"],
}

async function getChart(year, month, day, hour, name, gender, doubleZi, followCountry, timezone = 8) {

	let result = {};
	result['name'] = name;
	result['gender'] = gender ===  "M" ? "male": "female";
	let actualYear = year
	let tzDiff = (parseFloat(timezone) - 8) * 60;

	// check is after li chun	
	let lichun = await calendarService.getSolarTerm(terms[1], year);
	lichun = moment(lichun).add(tzDiff, 'm').format('Y-MM-DD HH:mm:ss');

	let dobStr = year + '-' + month + '-' + day + " " + ( hour == null? "00:00" : hour);

	if (!followCountry) {
		let minChange = 0;
		if (moment(dobStr).isSameOrAfter(moment('1981-01-01'))) minChange = -64;
		else if ((moment(dobStr).isSameOrAfter(moment('1945-09-13')))) minChange = -34;
		else if ((moment(dobStr).isSameOrAfter(moment('1942-02-16')))) minChange = -124;
		else if ((moment(dobStr).isSameOrAfter(moment('1941-09-01')))) minChange = -34;
		else if ((moment(dobStr).isSameOrAfter(moment('1933-01-01')))) minChange = -24;
		else if ((moment(dobStr).isSameOrAfter(moment('1905-06-01')))) minChange = 0;
		else if ((moment(dobStr).isSameOrAfter(moment('1901-01-01')))) minChange = 9;

		dobStr = moment(dobStr).add(minChange, 'm');
	}

	year = moment(dobStr).format('YYYY')
	month = moment(dobStr).format('MM')
	day = moment(dobStr).format('DD')
	hour = moment(dobStr).format('HH:mm')
	dobStr = moment(dobStr).format('YYYY-MM-DD HH:mm');
	
	let isAfter = moment(dobStr).isSameOrAfter(moment(lichun))
	if (!isAfter) actualYear = parseInt(year) - 1 + ''; 
	else actualYear = actualYear + ''; //convert to string
	result['year'] = await this.getYear(actualYear);
	result['month'] = await this.getMonth(year, actualYear, month, dobStr);
	result = await this.getDayHour(result, dobStr, doubleZi, hour);
	result = await this.getOtherInfo(result);
	result = await this.getLuck(result, gender, year, month, dobStr);
	result = await this.getQuality(result);
	result = await this.getMonthList(result, year, actualYear, month, dobStr);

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

async function getLuck(result, gender, year, month, dobStr, tzDiff) {

	result['luck'] = {};
	let changSheng = twelvesChangShengList[result['day']['stem']]
	let yearStemYang = yang.includes(result['year']['stem']);
	let forward = yearStemYang && gender.toUpperCase() == "M" || !yearStemYang && gender.toUpperCase() == "F" ? true : false;

	let termDate = await calendarService.getSolarTerm(terms[parseInt(month) - 1], year);
	termDate = moment(termDate).add(tzDiff, 'm').format('Y-MM-DD HH:mm:ss');

	let isAfter = moment(dobStr).isSameOrAfter(moment(termDate));
	let now = moment();

	let referenceMonth = parseInt(month);
	let referenceTerm = termDate;
	let indexCounter = 1;
	if (forward) {
		if (isAfter) {
			if (referenceMonth == 12) {
				referenceMonth = 0;
				year = parseInt(year) + 1;
			}
			referenceTerm = await calendarService.getSolarTerm(terms[referenceMonth], year);
			referenceTerm = moment(referenceTerm).add(tzDiff, 'm').format('Y-MM-DD HH:mm:ss');
		}
	} else {
		indexCounter = -1;
		if (!isAfter) {
			if (referenceMonth == 1) {
				referenceMonth = 11;
				year = parseInt(year) - 1;
			} else {
				referenceMonth -= 2;
			}
			referenceTerm = await calendarService.getSolarTerm(terms[referenceMonth], year);
			referenceTerm = moment(referenceTerm).add(tzDiff, 'm').format('Y-MM-DD HH:mm:ss');
		}
	}

	let dayDiff = Math.abs(moment(dobStr).diff(referenceTerm, 'days'));
	let yearDiff = Math.abs(moment(year).diff(now.format('YYYY'), 'years')) + 1;
	let age = parseInt(Math.ceil(dayDiff / 3));
	if (age == 0) age = 10;

	let monthIndex = jiazi.indexOf(result['month']['stem'] + " " + result['month']['branch']);

	let cycleCounter = 0;
	let luckJiaZi = null;
	let luckJiaZiArr = [];
	let luckAge = 0;
	let currentLuck = false;
	
	while (cycleCounter < 9) {
		currentLuck = false;
		monthIndex += indexCounter;
		if (monthIndex > 59) monthIndex = 0;
		if (monthIndex < 0) monthIndex = 59;
		luckAge = age + (cycleCounter * 10);
		if (yearDiff >= luckAge && yearDiff < luckAge + 10) currentLuck = true;

		luckJiaZi = jiazi[monthIndex];
		luckJiaZiArr = luckJiaZi.split(" ");
		result['luck'][luckAge] = {};
		result['luck'][luckAge]['stem'] = luckJiaZiArr[0];
		result['luck'][luckAge]['branch'] = luckJiaZiArr[1];
		result['luck'][luckAge]['hidden'] = hiddenStem[luckJiaZiArr[1]];
		// result['luck'][luckAge]['changsheng'] = twelvesChangSheng[changSheng.indexOf(luckJiaZiArr[1])];
		result['luck'][luckAge]['current'] = currentLuck;

		cycleCounter++;
	}

	return result;
}

async function getQuality(result) {

	result['element'] = {};
	result['element']['wood'] = {};
	result['element']['fire'] = {};
	result['element']['earth'] = {};
	result['element']['metal'] = {};
	result['element']['water'] = {};
	result['element']['wood']['point'] = 0;
	result['element']['fire']['point'] = 0;
	result['element']['earth']['point'] = 0;
	result['element']['metal']['point'] = 0;
	result['element']['water']['point'] = 0;

	result = await this.getBasicScore(result);
	
	let dayStemElement = null;
	let selfStrong = false;
	if (woodElement.includes(result['day']['stem'])) dayStemElement = "wood";
	else if(fireElement.includes(result['day']['stem'])) dayStemElement = "fire";
	else if(earthElement.includes(result['day']['stem'])) dayStemElement = "earth";
	else if(metalElement.includes(result['day']['stem'])) dayStemElement = "metal";
	else if(waterElement.includes(result['day']['stem'])) dayStemElement = "water";

	result = await this.getTenProfile(result, dayStemElement);
	
	let monthBranchElement = null;
	if (woodElement.includes(result['month']['branch'])) monthBranchElement = "wood";
	else if(fireElement.includes(result['month']['branch'])) monthBranchElement = "fire";
	else if(earthElement.includes(result['month']['branch'])) monthBranchElement = "earth";
	else if(metalElement.includes(result['month']['branch'])) monthBranchElement = "metal";
	else if(waterElement.includes(result['month']['branch'])) monthBranchElement = "water";

	let dayMonthRelation = relations[dayStemElement][monthBranchElement];

	if(dayMonthRelation == 'same') selfStrong = true;
	if (dayMonthRelation == 'produce_in') {
		let otherStem = [result['year']['stem'], result['month']['stem'], result['hour']['stem']];
		let monthElements = fiveElementList[monthBranchElement];
		let isFounded = otherStem.some( x => monthElements.includes(x) );
		if (isFounded) selfStrong = true;
	}

	let dayElementRelation = relations[dayStemElement];
	result['self_strong'] = selfStrong;

	result = await this.getBasicFlavourable(result, dayElementRelation);
	result = await this.filterFlavourable(result);
	result = await this.arrangeElement(result);

	// convert to translation
	result['self_strong'] = result['self_strong']? 'self_strong' : 'self_weak';

	return result;
}

async function getBasicScore(result) {
	
	let stemsElements = [result['year']['stem'], result['month']['stem'], result['day']['stem'], result['hour']['stem']]

	stemsElements.forEach(element => {
		if (woodElement.includes(element)) result['element']['wood']['point'] += 1;
		else if(fireElement.includes(element)) result['element']['fire']['point'] += 1;
		else if(earthElement.includes(element)) result['element']['earth']['point'] += 1;
		else if(metalElement.includes(element)) result['element']['metal']['point'] += 1;
		else if(waterElement.includes(element)) result['element']['water']['point'] += 1;
	});

	let hiddenStems = [result['year']['hidden'], result['month']['hidden'], result['day']['hidden'], result['hour']['hidden']]
	hiddenStems.forEach(hiddenStem => {

		hiddenStem.forEach((hidden, index) => {

			let score = 1;
			if (hiddenStem.length == 2) {
				if (index == 0) score = 0.75
				else if (index == 1) score = 0.25
			}
			if (hiddenStem.length == 3) {
				if (index == 0) score = 0.5
				else score = 0.25
			}
		
			if (woodElement.includes(hidden)) result['element']['wood']['point'] += score;
			else if(fireElement.includes(hidden)) result['element']['fire']['point'] += score;
			else if(earthElement.includes(hidden)) result['element']['earth']['point'] += score;
			else if(metalElement.includes(hidden)) result['element']['metal']['point'] += score;
			else if(waterElement.includes(hidden)) result['element']['water']['point'] += score;
			return result;
		});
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

async function getOtherInfo(result) {

	switch (result['day']['stem']) {
		case "jia":
			result['nobleman'] = ['chou', 'wei'];
			result['intelligence_star'] = ['si'];
			break;
		case "yi":
			result['nobleman'] = ['zi', 'shen'];
			result['intelligence_star'] = ['wub'];
			break;
		case "bing":
			result['nobleman'] = ['hai', 'you'];
			result['intelligence_star'] = ['shen'];
			break;
		case "ding":
			result['nobleman'] = ['hai', 'you'];
			result['intelligence_star'] = ['you'];
			break;
		case "wus":
			result['nobleman'] = ['chou', 'wei'];
			result['intelligence_star'] = ['shen'];
			break;
		case "ji":
			result['nobleman'] = ['zi', 'shen'];
			result['intelligence_star'] = ['you'];
			break;
		case "geng":
			result['nobleman'] = ['chou', 'wei'];
			result['intelligence_star'] = ['hai'];
			break;
		case "xin":
			result['nobleman'] = ['wub', 'yin'];
			result['intelligence_star'] = ['zi'];
			break;
		case "ren":
			result['nobleman'] = ['mao', 'si'];
			result['intelligence_star'] = ['yin'];
			break;
		case "gui":
			result['nobleman'] = ['mao', 'si'];
			result['intelligence_star'] = ['mao'];
			break;
	}

	switch (result['day']['branch']) {
		case "yin":
		case "wub":
		case "xu":
			result['peach_blossom'] = ['mao'];
			result['sky_horse'] = ['shen'];
			break;
		case "si":
		case "you":
		case "chou":
			result['peach_blossom'] = ['wub'];
			result['sky_horse'] = ['hai'];
			break;
		case "shen":
		case "zi":
		case "chen":
			result['peach_blossom'] = ['you'];
			result['sky_horse'] = ['yin'];
			break;
		case "hai":
		case "mao":
		case "wei":
			result['peach_blossom'] = ['zi'];
			result['sky_horse'] = ['si'];
			break;
	}

	switch (result['day']['branch']) {
		case "yin":
		case "mao":
		case "chen":
			result['solitary'] = ['si'];
			result['loneliness'] = ['chou'];
			break;
		case "si":
		case "wub":
		case "wei":
			result['solitary'] = ['shen'];
			result['loneliness'] = ['chen'];
			break;
		case "shen":
		case "you":
		case "xu":
			result['solitary'] = ['hai'];
			result['loneliness'] = ['wei'];
			break;
		case "hai":
		case "zi":
		case "chou":
			result['solitary'] = ['yin'];
			result['loneliness'] = ['xu'];
			break;
	}

	// Tai Yuan
	let stemIndex = stems.indexOf(result['month']['stem']);
	let branchIndex = branches.indexOf(result['month']['branch']);

	stemIndex = (parseInt(stemIndex) + 1) % 10;
	branchIndex = (parseInt(branchIndex) + 3) % 12;

	result['taiyuan'] = [stems[stemIndex],branches[branchIndex]];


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

async function getMonthList(result, year, actualYear, month, dobStr, tzDiff) {

	result['calendar']  = {}
	let now = moment();
	let thisYear = now.format('YYYY');
	let minorColdYear = (parseInt(thisYear) + 1) + '';
	let changSheng = twelvesChangShengList[result['day']['stem']]

	// this year li chun
	let termDate = await calendarService.getSolarTerm(terms[1], thisYear);
	termDate = moment(termDate).add(tzDiff, 'm').format('Y-MM-DD HH:mm:ss');
	let isAfter = moment(now.format('Y-MM-DD HH:mm:ss')).isSameOrAfter(moment(termDate));
	if (!isAfter) {
		minorColdYear = thisYear;
		thisYear = (parseInt(thisYear) - 1) + '';
	}
	let yearStemElement = null;
	let currentYear = await this.getYear(1992);
	// if (woodElement.includes(currentYear['stem'])) yearStemElement = "wood";
	// else if(fireElement.includes(currentYear['stem'])) yearStemElement = "fire";
	// else if(earthElement.includes(currentYear['stem'])) yearStemElement = "earth";
	// else if(metalElement.includes(currentYear['stem'])) yearStemElement = "metal";
	// else if(waterElement.includes(currentYear['stem'])) yearStemElement = "water";

	if (woodElement.includes(result['day']['stem'])) yearStemElement = "wood";
	else if(fireElement.includes(result['day']['stem'])) yearStemElement = "fire";
	else if(earthElement.includes(result['day']['stem'])) yearStemElement = "earth";
	else if(metalElement.includes(result['day']['stem'])) yearStemElement = "metal";
	else if(waterElement.includes(result['day']['stem'])) yearStemElement = "water";

	result = await getMonthTenProfile(result, yearStemElement, currentYear);
	result['annual'] = {};
	result['annual']['year'] = thisYear;
	result['annual']['stem'] = currentYear['stem'];
	result['annual']['branch'] = currentYear['branch'];
	result['annual']['hidden'] = currentYear['hidden'];

	let currentMonth = now.format('MM');
	let previousIndex = null;
	for (let index = 1; index <= 12; index++) {
		if (index < 12) {
			let date = await calendarService.getSolarTerm(terms[index], thisYear);
			let month = moment(date).format('MM');
			let monthInfo = await this.getMonth(thisYear, thisYear, month, moment(date).format('YYYY-MM-DD HH:mm:ss'));
			result['calendar'][moment(date).format('MM-DD')] = monthInfo;
			result['calendar'][moment(date).format('MM-DD')]['changsheng'] = twelvesChangSheng[changSheng.indexOf(monthInfo['branch'])];
			if (currentMonth == month) {
				let tempDate = moment(date).add(tzDiff, 'm').format('Y-MM-DD HH:mm:ss');
				if (moment(now.format('Y-MM-DD HH:mm:ss')).isSameOrAfter(moment(tempDate))) result['calendar'][moment(date).format('MM-DD')]['current'] = true;
				else result['calendar'][previousIndex]['current'] = true;
			}
			previousIndex = moment(date).format('MM-DD');
			
		} else {
			let minorCold = await calendarService.getSolarTerm(terms[0], minorColdYear);
			let minorColdMonth  = moment(minorCold).format('MM');
			let minorColdStr = moment(minorCold).format('MM-DD') + ' ('+ minorColdYear + ')'
			let monthInfo = await this.getMonth(minorColdYear, thisYear, minorColdMonth, moment(minorCold).format('YYYY-MM-DD HH:mm:ss'));
			result['calendar'][minorColdStr] = monthInfo;
			result['calendar'][minorColdStr]['changsheng'] = twelvesChangSheng[changSheng.indexOf(monthInfo['branch'])];
			if (currentMonth == minorColdMonth) {
				let tempDate = moment(minorCold).add(tzDiff, 'm').format('Y-MM-DD HH:mm:ss');
				if (moment(now.format('Y-MM-DD HH:mm:ss')).isSameOrAfter(moment(tempDate))) result['calendar'][moment(minorCold).format('MM-DD')]['current'] = true;
				else result['calendar'][previousIndex]['current'] = true;
			}
		}
		
		// result[moment(date).format('MM-DD')] = month;
	}


	return result;
}

module.exports = baziService;