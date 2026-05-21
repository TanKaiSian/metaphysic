let astronomyEngine = require("astronomy-engine")
let moment = require('moment');

let calendarService = {
	getSolarTermList: getSolarTermList,
	getSolarTerm: getSolarTerm
};

async function getSolarTermList(req, searchYear = null) {

	let year = null
	if (req && req.body && req.body.searchYear) year = parseInt(req.body.searchYear)
	if (year == null && searchYear != null) year = searchYear;
	// if (year == null || year < 1900 || year > 2100) year = moment().format('Y');
	let result = {};
	let extraMin = 0
	if (parseInt(year) < 1982) extraMin = 30;
	if (parseInt(year) < 1946) extraMin = -60;
	if (parseInt(year) == 1942) extraMin = 30;
	if (parseInt(year) < 1942) extraMin = 40;
	if (parseInt(year) < 1933) extraMin = 60;
	if (parseInt(year) < 1906) extraMin = 64;

	// TODO: Double check after deployment (format default timezone = server local timezone)
	// Verify by https://jieqi.bmcx.com/2024__jieqi/
	result['minor_cold']= moment(astronomyEngine.SearchSunLongitude(285,new Date(year + '-01-01'),10).date).add(extraMin, 'm').format('Y-MM-DD HH:mm:ss');
	result['major_cold']= moment(astronomyEngine.SearchSunLongitude(300,new Date(year + '-01-15'),10).date).add(extraMin, 'm').format('Y-MM-DD HH:mm:ss');
	result['start_of_spring']= moment(astronomyEngine.SearchSunLongitude(315,new Date(year + '-02-01'),10).date).add(extraMin, 'm').format('Y-MM-DD HH:mm:ss');
	result['rain_water']= moment(astronomyEngine.SearchSunLongitude(330,new Date(year + '-02-15'),10).date).add(extraMin, 'm').format('Y-MM-DD HH:mm:ss');
	result['awakening_of_insect']= moment(astronomyEngine.SearchSunLongitude(345,new Date(year + '-03-01'),10).date).add(extraMin, 'm').format('Y-MM-DD HH:mm:ss');
	result['vernal_equinox']= moment(astronomyEngine.SearchSunLongitude(0,new Date(year + '-03-15'),10).date).add(extraMin, 'm').format('Y-MM-DD HH:mm:ss');
	result['clear_and_bright']= moment(astronomyEngine.SearchSunLongitude(15,new Date(year + '-04-01'),10).date).add(extraMin, 'm').format('Y-MM-DD HH:mm:ss');
	result['grain_rain']= moment(astronomyEngine.SearchSunLongitude(30,new Date(year + '-04-15'),10).date).add(extraMin, 'm').format('Y-MM-DD HH:mm:ss');
	result['start_of_summer']= moment(astronomyEngine.SearchSunLongitude(45,new Date(year + '-05-01'),10).date).add(extraMin, 'm').format('Y-MM-DD HH:mm:ss');
	result['grain_full']= moment(astronomyEngine.SearchSunLongitude(60,new Date(year + '-05-15'),10).date).add(extraMin, 'm').format('Y-MM-DD HH:mm:ss');
	result['grain_in_ear']= moment(astronomyEngine.SearchSunLongitude(75,new Date(year + '-06-01'),10).date).add(extraMin, 'm').format('Y-MM-DD HH:mm:ss');
	result['summer_solstice']= moment(astronomyEngine.SearchSunLongitude(90,new Date(year + '-06-15'),10).date).add(extraMin, 'm').format('Y-MM-DD HH:mm:ss');
	result['minor_heat']= moment(astronomyEngine.SearchSunLongitude(105,new Date(year + '-07-01'),10).date).add(extraMin, 'm').format('Y-MM-DD HH:mm:ss');
	result['major_heat']= moment(astronomyEngine.SearchSunLongitude(120,new Date(year + '-07-15'),10).date).add(extraMin, 'm').format('Y-MM-DD HH:mm:ss');
	result['start_of_autumn']= moment(astronomyEngine.SearchSunLongitude(135,new Date(year + '-08-01'),10).date).add(extraMin, 'm').format('Y-MM-DD HH:mm:ss');
	result['limit_of_heat']= moment(astronomyEngine.SearchSunLongitude(150,new Date(year + '-08-15'),10).date).add(extraMin, 'm').format('Y-MM-DD HH:mm:ss');
	result['white_dew']= moment(astronomyEngine.SearchSunLongitude(165,new Date(year + '-09-01'),10).date).add(extraMin, 'm').format('Y-MM-DD HH:mm:ss');
	result['autumnal_equinox']= moment(astronomyEngine.SearchSunLongitude(180,new Date(year + '-09-15'),10).date).add(extraMin, 'm').format('Y-MM-DD HH:mm:ss');
	result['cold_dew']= moment(astronomyEngine.SearchSunLongitude(195,new Date(year + '-10-01'),10).date).add(extraMin, 'm').format('Y-MM-DD HH:mm:ss');
	result['frost_descent']= moment(astronomyEngine.SearchSunLongitude(210,new Date(year + '-10-15'),10).date).add(extraMin, 'm').format('Y-MM-DD HH:mm:ss');
	result['start_of_winter']= moment(astronomyEngine.SearchSunLongitude(225,new Date(year + '-11-01'),10).date).add(extraMin, 'm').format('Y-MM-DD HH:mm:ss');
	result['minor_snow']= moment(astronomyEngine.SearchSunLongitude(240,new Date(year + '-11-15'),10).date).add(extraMin, 'm').format('Y-MM-DD HH:mm:ss');
	result['major_snow']= moment(astronomyEngine.SearchSunLongitude(255,new Date(year + '-12-01'),10).date).add(extraMin, 'm').format('Y-MM-DD HH:mm:ss');
	result['winter_solstice']= moment(astronomyEngine.SearchSunLongitude(270,new Date(year + '-12-15'),10).date).add(extraMin, 'm').format('Y-MM-DD HH:mm:ss');
	
	return result;
}



async function getSolarTerm(key, year) {
	
	let extraMin = 0
	if (parseInt(year) < 1982) extraMin = 30;
	if (parseInt(year) < 1946) extraMin = -60;
	if (parseInt(year) == 1942) extraMin = 30;
	if (parseInt(year) < 1942) extraMin = 40;
	if (parseInt(year) < 1933) extraMin = 60;
	if (parseInt(year) < 1906) extraMin = 64;

	switch (key) {
		case "minor_cold":
			return moment(astronomyEngine.SearchSunLongitude(285,new Date(year + '-01-01'),10).date).add(extraMin, 'm').format('Y-MM-DD HH:mm:ss');
			break;
		case "major_cold":
			return moment(astronomyEngine.SearchSunLongitude(300,new Date(year + '-01-15'),10).date).add(extraMin, 'm').format('Y-MM-DD HH:mm:ss');
			break;
		case "start_of_spring":
			return moment(astronomyEngine.SearchSunLongitude(315,new Date(year + '-02-01'),10).date).add(extraMin, 'm').format('Y-MM-DD HH:mm:ss');
			break;
		case "rain_water":
			return moment(astronomyEngine.SearchSunLongitude(330,new Date(year + '-02-15'),10).date).add(extraMin, 'm').format('Y-MM-DD HH:mm:ss');
			break;
		case "awakening_of_insect":
			return moment(astronomyEngine.SearchSunLongitude(345,new Date(year + '-03-01'),10).date).add(extraMin, 'm').format('Y-MM-DD HH:mm:ss');
			break;
		case "vernal_equinox":
			return moment(astronomyEngine.SearchSunLongitude(0,new Date(year + '-03-15'),10).date).add(extraMin, 'm').format('Y-MM-DD HH:mm:ss');
			break;
		case "clear_and_bright":
			return moment(astronomyEngine.SearchSunLongitude(15,new Date(year + '-04-01'),10).date).add(extraMin, 'm').format('Y-MM-DD HH:mm:ss');
			break;
		case "grain_rain":
			return moment(astronomyEngine.SearchSunLongitude(30,new Date(year + '-04-15'),10).date).add(extraMin, 'm').format('Y-MM-DD HH:mm:ss');
			break;
		case "start_of_summer":
			return moment(astronomyEngine.SearchSunLongitude(45,new Date(year + '-05-01'),10).date).add(extraMin, 'm').format('Y-MM-DD HH:mm:ss');
			break;
		case "grain_full":
			return moment(astronomyEngine.SearchSunLongitude(60,new Date(year + '-05-15'),10).date).add(extraMin, 'm').format('Y-MM-DD HH:mm:ss');
			break;
		case "grain_in_ear":
			return moment(astronomyEngine.SearchSunLongitude(75,new Date(year + '-06-01'),10).date).add(extraMin, 'm').format('Y-MM-DD HH:mm:ss');
			break;
		case "summer_solstice":
			return moment(astronomyEngine.SearchSunLongitude(90,new Date(year + '-06-15'),10).date).add(extraMin, 'm').format('Y-MM-DD HH:mm:ss');
			break;
		case "minor_heat":
			return moment(astronomyEngine.SearchSunLongitude(105,new Date(year + '-07-01'),10).date).add(extraMin, 'm').format('Y-MM-DD HH:mm:ss');
			break;
		case "major_heat":
			return moment(astronomyEngine.SearchSunLongitude(120,new Date(year + '-07-15'),10).date).add(extraMin, 'm').format('Y-MM-DD HH:mm:ss');
			break;
		case "start_of_autumn":
			return moment(astronomyEngine.SearchSunLongitude(135,new Date(year + '-08-01'),10).date).add(extraMin, 'm').format('Y-MM-DD HH:mm:ss');
			break;
		case "limit_of_heat":
			return moment(astronomyEngine.SearchSunLongitude(150,new Date(year + '-08-15'),10).date).add(extraMin, 'm').format('Y-MM-DD HH:mm:ss');
			break;
		case "white_dew":
			return moment(astronomyEngine.SearchSunLongitude(165,new Date(year + '-09-01'),10).date).add(extraMin, 'm').format('Y-MM-DD HH:mm:ss');
			break;
		case "autumnal_equinox":
			return moment(astronomyEngine.SearchSunLongitude(180,new Date(year + '-09-15'),10).date).add(extraMin, 'm').format('Y-MM-DD HH:mm:ss');
			break;
		case "cold_dew":
			return moment(astronomyEngine.SearchSunLongitude(195,new Date(year + '-10-01'),10).date).add(extraMin, 'm').format('Y-MM-DD HH:mm:ss');
			break;
		case "frost_descent":
			return moment(astronomyEngine.SearchSunLongitude(210,new Date(year + '-10-15'),10).date).add(extraMin, 'm').format('Y-MM-DD HH:mm:ss');
			break;
		case "start_of_winter":
			return moment(astronomyEngine.SearchSunLongitude(225,new Date(year + '-11-01'),10).date).add(extraMin, 'm').format('Y-MM-DD HH:mm:ss');
			break;
		case "minor_snow":
			return moment(astronomyEngine.SearchSunLongitude(240,new Date(year + '-11-15'),10).date).add(extraMin, 'm').format('Y-MM-DD HH:mm:ss');
			break;
		case "major_snow":
			return moment(astronomyEngine.SearchSunLongitude(255,new Date(year + '-12-01'),10).date).add(extraMin, 'm').format('Y-MM-DD HH:mm:ss');
			break;
		case "winter_solstice":
			return moment(astronomyEngine.SearchSunLongitude(270,new Date(year + '-12-15'),10).date).add(extraMin, 'm').format('Y-MM-DD HH:mm:ss');
			break;
	}

}

module.exports = calendarService;