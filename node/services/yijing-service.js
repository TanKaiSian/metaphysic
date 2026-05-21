let yiJingService = {
	verify: verify,
	search: search
};

async function verify(searchValue) {

	let qian = Array(1,1,1);
	let dui = Array(0,1,1);
	let li = Array(1,0,1);
	let zhen = Array(0,0,1);
	let xun = Array(1,1,0);
	let kan = Array(0,1,0);
	let gen = Array(1,0,0);
	let kun = Array(0,0,0,);
	
	const gua = ["kun_earth", "qian_metal", "dui_metal", "li_fire", "zhen_wood", "xun_wood", "kan_water", "gen_earth"];
	const guaEn = [kun, qian, dui, li, zhen, xun, kan, gen];
	
	const relations = {
		"fire": {
			"fire": "same_good",
			"water": "counter_in_bad",
			"wood": "produce_in_good",
			"metal": "counter_out_good",
			"earth": "produce_out_bad",
		},
		"water": {
			"water": "same_good",
			"earth": "counter_in_bad",
			"metal": "produce_in_good",
			"fire": "counter_out_good",
			"wood": "produce_out_bad",
		},
		"wood": {
			"wood": "same_good",
			"metal": "counter_in_bad",
			"water": "produce_in_good",
			"earth": "counter_out_good",
			"fire": "produce_out_bad",
		},
		"metal": {
			"metal": "same_good",
			"fire": "counter_in_bad",
			"earth": "produce_in_good",
			"wood": "counter_out_good",
			"water": "produce_out_bad",
		},
		"earth": {
			"earth": "same_good",
			"wood": "counter_in_bad",
			"fire": "produce_in_good",
			"water": "counter_out_good",
			"metal": "produce_out_bad",
		}
	};
	// for (let index = 0; index < numberList.length; index++) {
	var number = searchValue;
	number = number.replace("-", "");
	number= number.replace(" ", "");
	var numberLength = 	number.length;
	var upperAmount = Math.floor(numberLength / 2);

	var upperStr = number.slice(0, upperAmount);
	var lowerStr = number.slice(upperAmount, numberLength);
	
	var upperArr = upperStr.split("");
	var lowerArr = lowerStr.split("");
	

	var upperTotal = 0;
	var lowerTotal = 0;
	upperArr.forEach(x => {
		if (x == 0) x = 8;
		upperTotal += parseInt(x);
	});
	
	lowerArr.forEach(x => {
		if (x == 0) x = 8;
		lowerTotal += parseInt(x);
	});
	
	var mainUpperNum = upperTotal % 8;
	var mainLowerNum = lowerTotal % 8;
	

	var total = parseInt(upperTotal) + parseInt(lowerTotal);
	var yaoMove = total % 6;	
	
	
	var tempMain = Array();
	var mainResults = Array();
	
	mainResults.push(gua[mainUpperNum], guaEn[mainUpperNum], gua[mainLowerNum], guaEn[mainLowerNum]);
	var mainGua = mainResults[1].concat(mainResults[3]);

	var mainHost = yaoMove == 0 || yaoMove > 3? mainResults[2].split("_")[1] : mainResults[0].split("_")[1]
	var mainGuest = yaoMove == 0 || yaoMove > 3? mainResults[0].split("_")[1] : mainResults[2].split("_")[1]			

	mainResults.push(relations[mainHost][mainGuest]);
	

	var secondGuaTop = Array(mainGua[1],mainGua[2],mainGua[3]);
	var secondGuaBottom = Array(mainGua[2],mainGua[3],mainGua[4]);
	var secondResults = Array();
	
	if (JSON.stringify(secondGuaTop)===JSON.stringify(qian)) secondResults.push(gua[1], qian);
	else if((JSON.stringify(secondGuaTop)===JSON.stringify(dui))) secondResults.push(gua[2], dui);
	else if((JSON.stringify(secondGuaTop)===JSON.stringify(li))) secondResults.push(gua[3], li);
	else if((JSON.stringify(secondGuaTop)===JSON.stringify(zhen))) secondResults.push(gua[4], zhen);
	else if((JSON.stringify(secondGuaTop)===JSON.stringify(xun))) secondResults.push(gua[5], xun);
	else if((JSON.stringify(secondGuaTop)===JSON.stringify(kan))) secondResults.push(gua[6], kan);
	else if((JSON.stringify(secondGuaTop)===JSON.stringify(gen))) secondResults.push(gua[7], gen);
	else if((JSON.stringify(secondGuaTop)===JSON.stringify(kun))) secondResults.push(gua[0], kun);
	
	
	if (JSON.stringify(secondGuaBottom)===JSON.stringify(qian)) secondResults.push(gua[1], qian);
	else if((JSON.stringify(secondGuaBottom)===JSON.stringify(dui))) secondResults.push(gua[2], dui);
	else if((JSON.stringify(secondGuaBottom)===JSON.stringify(li))) secondResults.push(gua[3], li);
	else if((JSON.stringify(secondGuaBottom)===JSON.stringify(zhen))) secondResults.push(gua[4], zhen);
	else if((JSON.stringify(secondGuaBottom)===JSON.stringify(xun))) secondResults.push(gua[5], xun);
	else if((JSON.stringify(secondGuaBottom)===JSON.stringify(kan))) secondResults.push(gua[6], kan);
	else if((JSON.stringify(secondGuaBottom)===JSON.stringify(gen))) secondResults.push(gua[7], gen);
	else if((JSON.stringify(secondGuaBottom)===JSON.stringify(kun))) secondResults.push(gua[0], kun);
	
	var secondHost = yaoMove == 0 || yaoMove > 3? secondResults[2].split("_")[1] : secondResults[0].split("_")[1]
	var secondGuest = yaoMove == 0 || yaoMove > 3? secondResults[0].split("_")[1] : secondResults[2].split("_")[1]

	secondResults.push(relations[secondHost][secondGuest]);

	var thirdGua = mainGua;
	if (parseInt(yaoMove) == 0) thirdGua[0] = thirdGua[0] === 1 ? 0 : 1;
	else thirdGua[6 - parseInt(yaoMove)] =  thirdGua[6 - parseInt(yaoMove)] === 1 ? 0 : 1;

	var thirdGuaTop = Array(mainGua[0],mainGua[1],mainGua[2]);
	var thirdGuaBottom = Array(mainGua[3],mainGua[4],mainGua[5]);
	var thirdResults = Array();
	
	if (JSON.stringify(thirdGuaTop)===JSON.stringify(qian)) thirdResults.push(gua[1], qian);
	else if((JSON.stringify(thirdGuaTop)===JSON.stringify(dui))) thirdResults.push(gua[2], dui);
	else if((JSON.stringify(thirdGuaTop)===JSON.stringify(li))) thirdResults.push(gua[3], li);
	else if((JSON.stringify(thirdGuaTop)===JSON.stringify(zhen))) thirdResults.push(gua[4], zhen);
	else if((JSON.stringify(thirdGuaTop)===JSON.stringify(xun))) thirdResults.push(gua[5], xun);
	else if((JSON.stringify(thirdGuaTop)===JSON.stringify(kan))) thirdResults.push(gua[6], kan);
	else if((JSON.stringify(thirdGuaTop)===JSON.stringify(gen))) thirdResults.push(gua[7], gen);
	else if((JSON.stringify(thirdGuaTop)===JSON.stringify(kun))) thirdResults.push(gua[0], kun);
	
	if (JSON.stringify(thirdGuaBottom)===JSON.stringify(qian)) thirdResults.push(gua[1], qian);
	else if((JSON.stringify(thirdGuaBottom)===JSON.stringify(dui))) thirdResults.push(gua[2], dui);
	else if((JSON.stringify(thirdGuaBottom)===JSON.stringify(li))) thirdResults.push(gua[3], li);
	else if((JSON.stringify(thirdGuaBottom)===JSON.stringify(zhen))) thirdResults.push(gua[4], zhen);
	else if((JSON.stringify(thirdGuaBottom)===JSON.stringify(xun))) thirdResults.push(gua[5], xun);
	else if((JSON.stringify(thirdGuaBottom)===JSON.stringify(kan))) thirdResults.push(gua[6], kan);
	else if((JSON.stringify(thirdGuaBottom)===JSON.stringify(gen))) thirdResults.push(gua[7], gen);
	else if((JSON.stringify(thirdGuaBottom)===JSON.stringify(kun))) thirdResults.push(gua[0], kun);

	var thirdHost = yaoMove == 0 || yaoMove > 3? thirdResults[2].split("_")[1] : thirdResults[0].split("_")[1]
	var thirdGuest = yaoMove == 0 || yaoMove > 3? thirdResults[0].split("_")[1] : thirdResults[2].split("_")[1]

	thirdResults.push(relations[thirdHost][thirdGuest]);

	// if (
	// 	(mainResults[2] === t('produce_in') + " ( "+ t('good')  + " )") &&
	// 	(secondResults[2] === "比旺 ( 吉 )" || secondResults[2] === t('produce_in') + " ( "+ t('good')  + " )" || secondResults[2] === t('counter_out') + " ( "+ t('good')  + " )") &&
	// 	(thirdResults[2] === "比旺 ( 吉 )" || thirdResults[2] === t('produce_in') + " ( "+ t('good')  + " )" || thirdResults[2] === t('counter_out') + " ( "+ t('good')  + " )")
	// ) final[numberList[index]] = {"主卦":mainResults, "互卦":secondResults, "之卦":thirdResults, "动爻": yaoMove}
	
// }

	const result = Array({"主卦":mainResults, "互卦":secondResults, "之卦":thirdResults, "动爻": yaoMove});
	return result;
}



async function search(body) {

	let inputYaoMove = body.inputYaoMove;
	let topGua = body.topGua;
	let bottomGua = body.bottomGua;
	let totalChar = body.totalChar;
	let prefix = body.prefix;
	let response = {};

	let yaoMove = parseInt(inputYaoMove) == 6 ? 0 : parseInt(inputYaoMove);
	let qian = Array(1,1,1);
	let dui = Array(0,1,1);
	let li = Array(1,0,1);
	let zhen = Array(0,0,1);
	let xun = Array(1,1,0);
	let kan = Array(0,1,0);
	let gen = Array(1,0,0);
	let kun = Array(0,0,0,);

	let numberLength = prefix.length + parseInt(totalChar);
	var upperAmount = Math.floor(numberLength / 2);
	var bottomAmount = Math.ceil(numberLength / 2);

	const x = '1';
	let maxTopIndex = parseInt(x.padEnd((parseInt(upperAmount) - prefix.length + 1), '0'));
	let maxBtmIndex = parseInt(x.padEnd((parseInt(bottomAmount) + 1), '0'));
	const gua = ["kun_earth", "qian_metal", "dui_metal", "li_fire", "zhen_wood", "xun_wood", "kan_water", "gen_earth"];
	const guaEn = [kun, qian, dui, li, zhen, xun, kan, gen];
	
	const relations = {
		"fire": {
			"fire": "same_good",
			"water": "counter_in_bad",
			"wood": "produce_in_good",
			"metal": "counter_out_good",
			"earth": "produce_out_bad",
		},
		"water": {
			"water": "same_good",
			"earth": "counter_in_bad",
			"metal": "produce_in_good",
			"fire": "counter_out_good",
			"wood": "produce_out_bad",
		},
		"wood": {
			"wood": "same_good",
			"metal": "counter_in_bad",
			"water": "produce_in_good",
			"earth": "counter_out_good",
			"fire": "produce_out_bad",
		},
		"metal": {
			"metal": "same_good",
			"fire": "counter_in_bad",
			"earth": "produce_in_good",
			"wood": "counter_out_good",
			"water": "produce_out_bad",
		},
		"earth": {
			"earth": "same_good",
			"wood": "counter_in_bad",
			"fire": "produce_in_good",
			"water": "counter_out_good",
			"metal": "produce_out_bad",
		}
	};

	const guaRemainder = {
		"坤": 0, 
		"乾": 1, 
		"兑": 2, 
		"离": 3,
		"震": 4,
		"巽": 5,
		"坎": 6,
		"艮": 7,
	}


	// 上卦
	let Top = Array();
	for (let index = 0; index < maxTopIndex; index++) {
		let tempNum = index.toString();
		let padLeng = maxTopIndex.toString().length - 1;
		if (parseInt(padLeng) != 0) {
			tempNum = tempNum.padStart(padLeng, '0');
			tempNum = prefix + tempNum;
		} else tempNum = prefix;
		
		let upperArr = tempNum.split("");

		let upperTotal = 0;
		
		upperArr.forEach(x => {
			if (x == 0) x = 8;
			upperTotal += parseInt(x);
		});

		if(upperTotal % 8 == parseInt(guaRemainder[topGua])) Top.push(tempNum);	

	}

	// 下卦
	let Btm = Array();
	for (let index = 0; index < maxBtmIndex; index++) {
		let tempNum = index.toString();
		let padLeng = maxBtmIndex.toString().length - 1;
		tempNum = tempNum.padStart(padLeng, '0')
		
		let bottomArr = tempNum.split("");

		let bottomTotal = 0;
		
		bottomArr.forEach(x => {
			if (x == 0) x = 8;
			bottomTotal += parseInt(x);
		});

		if(bottomTotal % 8 == parseInt(guaRemainder[bottomGua])) Btm.push(tempNum);	

	}
	let combo = Array()
	for (let i = 0; i < Top.length; i++) {

		let upperArr = Top[i].split("");
		let upperTotal = 0;
		let total = 0;
		
		upperArr.forEach(x => {
			if (x == 0) x = 8;
			upperTotal += parseInt(x);
		});

		for (let j = 0; j < Btm.length; j++) {
			let bottomArr = Btm[j].split("");
			total = upperTotal;
			
			bottomArr.forEach(x => {
				if (x == 0) x = 8;
				total += parseInt(x);
			});
			if (total % 6 == yaoMove) combo.push({"number":Top[i] + Btm[j]});
			
		}
		
	}
	
	if (combo.length > 0) {
		response['NumResult'] = combo;
	}
	else response['error'] = 'error_result_not_found';
	
	
	var mainResults = Array();

	mainResults.push(gua[guaRemainder[topGua]], guaEn[guaRemainder[topGua]], gua[guaRemainder[bottomGua]], guaEn[guaRemainder[bottomGua]]);

	var mainHost = yaoMove == 0 || yaoMove > 3? mainResults[2].split("_")[1] : mainResults[0].split("_")[1]
	var mainGuest = yaoMove == 0 || yaoMove > 3? mainResults[0].split("_")[1] : mainResults[2].split("_")[1]	

	mainResults.push(relations[mainHost][mainGuest]);
	var mainGua = mainResults[1].concat(mainResults[3]);		
	

	var secondGuaTop = Array(mainGua[1],mainGua[2],mainGua[3]);
	var secondGuaBottom = Array(mainGua[2],mainGua[3],mainGua[4]);
	var secondResults = Array();
	
	if (JSON.stringify(secondGuaTop)===JSON.stringify(qian)) secondResults.push(gua[1], qian);
	else if((JSON.stringify(secondGuaTop)===JSON.stringify(dui))) secondResults.push(gua[2], dui);
	else if((JSON.stringify(secondGuaTop)===JSON.stringify(li))) secondResults.push(gua[3], li);
	else if((JSON.stringify(secondGuaTop)===JSON.stringify(zhen))) secondResults.push(gua[4], zhen);
	else if((JSON.stringify(secondGuaTop)===JSON.stringify(xun))) secondResults.push(gua[5], xun);
	else if((JSON.stringify(secondGuaTop)===JSON.stringify(kan))) secondResults.push(gua[6], kan);
	else if((JSON.stringify(secondGuaTop)===JSON.stringify(gen))) secondResults.push(gua[7], gen);
	else if((JSON.stringify(secondGuaTop)===JSON.stringify(kun))) secondResults.push(gua[0], kun);
	
	
	if (JSON.stringify(secondGuaBottom)===JSON.stringify(qian)) secondResults.push(gua[1], qian);
	else if((JSON.stringify(secondGuaBottom)===JSON.stringify(dui))) secondResults.push(gua[2], dui);
	else if((JSON.stringify(secondGuaBottom)===JSON.stringify(li))) secondResults.push(gua[3], li);
	else if((JSON.stringify(secondGuaBottom)===JSON.stringify(zhen))) secondResults.push(gua[4], zhen);
	else if((JSON.stringify(secondGuaBottom)===JSON.stringify(xun))) secondResults.push(gua[5], xun);
	else if((JSON.stringify(secondGuaBottom)===JSON.stringify(kan))) secondResults.push(gua[6], kan);
	else if((JSON.stringify(secondGuaBottom)===JSON.stringify(gen))) secondResults.push(gua[7], gen);
	else if((JSON.stringify(secondGuaBottom)===JSON.stringify(kun))) secondResults.push(gua[0], kun);
	
	var secondHost = yaoMove == 0 || yaoMove > 3? secondResults[2].split("_")[1] : secondResults[0].split("_")[1]
	var secondGuest = yaoMove == 0 || yaoMove > 3? secondResults[0].split("_")[1] : secondResults[2].split("_")[1]

	secondResults.push(relations[secondHost][secondGuest]);

	var thirdGua = mainGua;
	if (parseInt(yaoMove) == 0) thirdGua[0] = thirdGua[0] === 1 ? 0 : 1;
	else thirdGua[6 - parseInt(yaoMove)] =  thirdGua[6 - parseInt(yaoMove)] === 1 ? 0 : 1;

	var thirdGuaTop = Array(mainGua[0],mainGua[1],mainGua[2]);
	var thirdGuaBottom = Array(mainGua[3],mainGua[4],mainGua[5]);
	var thirdResults = Array();
	
	if (JSON.stringify(thirdGuaTop)===JSON.stringify(qian)) thirdResults.push(gua[1], qian);
	else if((JSON.stringify(thirdGuaTop)===JSON.stringify(dui))) thirdResults.push(gua[2], dui);
	else if((JSON.stringify(thirdGuaTop)===JSON.stringify(li))) thirdResults.push(gua[3], li);
	else if((JSON.stringify(thirdGuaTop)===JSON.stringify(zhen))) thirdResults.push(gua[4], zhen);
	else if((JSON.stringify(thirdGuaTop)===JSON.stringify(xun))) thirdResults.push(gua[5], xun);
	else if((JSON.stringify(thirdGuaTop)===JSON.stringify(kan))) thirdResults.push(gua[6], kan);
	else if((JSON.stringify(thirdGuaTop)===JSON.stringify(gen))) thirdResults.push(gua[7], gen);
	else if((JSON.stringify(thirdGuaTop)===JSON.stringify(kun))) thirdResults.push(gua[0], kun);
	
	if (JSON.stringify(thirdGuaBottom)===JSON.stringify(qian)) thirdResults.push(gua[1], qian);
	else if((JSON.stringify(thirdGuaBottom)===JSON.stringify(dui))) thirdResults.push(gua[2], dui);
	else if((JSON.stringify(thirdGuaBottom)===JSON.stringify(li))) thirdResults.push(gua[3], li);
	else if((JSON.stringify(thirdGuaBottom)===JSON.stringify(zhen))) thirdResults.push(gua[4], zhen);
	else if((JSON.stringify(thirdGuaBottom)===JSON.stringify(xun))) thirdResults.push(gua[5], xun);
	else if((JSON.stringify(thirdGuaBottom)===JSON.stringify(kan))) thirdResults.push(gua[6], kan);
	else if((JSON.stringify(thirdGuaBottom)===JSON.stringify(gen))) thirdResults.push(gua[7], gen);
	else if((JSON.stringify(thirdGuaBottom)===JSON.stringify(kun))) thirdResults.push(gua[0], kun);

	var thirdHost = yaoMove == 0 || yaoMove > 3? thirdResults[2].split("_")[1] : thirdResults[0].split("_")[1]
	var thirdGuest = yaoMove == 0 || yaoMove > 3? thirdResults[0].split("_")[1] : thirdResults[2].split("_")[1]

	thirdResults.push(relations[thirdHost][thirdGuest]);

	// if (
	// 	(mainResults[2] === t('produce_in') + "("+ t('good')  + ")") &&
	// 	(secondResults[2] === "比旺 ( 吉 )" || secondResults[2] === t('produce_in') + "("+ t('good')  + ")" || secondResults[2] === t('counter_out') + "("+ t('good')  + ")") &&
	// 	(thirdResults[2] === "比旺 ( 吉 )" || thirdResults[2] === t('produce_in') + "("+ t('good')  + ")" || thirdResults[2] === t('counter_out') + "("+ t('good')  + ")")
	// ) final[numberList[index]] = {"主卦":mainResults, "互卦":secondResults, "之卦":thirdResults, "动爻": yaoMove}
	
// }

	const result = Array({"主卦":mainResults, "互卦":secondResults, "之卦":thirdResults, "动爻": yaoMove});
	response['SearchResult'] = result;
	return response;
}

module.exports = yiJingService;