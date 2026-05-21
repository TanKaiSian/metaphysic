let express = require('express');
let router = express.Router();
let baziService = require('../services/bazi-service.js');
let utils = require('../services/utils.js');

router.post('/chart', function(req, res) {
	
	// TODO: Validation => Max year digits = 4
	if (req && req.body && req.body.year && req.body.month && req.body.day && req.body.gender) {

		let year = req.body.year;
		let month = req.body.month;
		let day = req.body.day;
		let hour = req.body.hour? req.body.hour : null;
		let name = req.body.name? req.body.name: null;
		let doubleZi = req.body.doubleZi? req.body.doubleZi : false; // DoubleZi true = JY, false = HYY
		let followCountry = req.body.followCountry? req.body.followCountry : false;
		let gender = req.body.gender; // M: Male, F: Female
		let timezone = req.body.timezone? req.body.timezone : 8;

		baziService.getChart(year, month, day, hour, name, gender, doubleZi, followCountry, timezone)
			.then(content => {
			
				res.json(content);

			})
			.catch(
				err => {
					//logService.createLog(req, null, logConfig.LOG_ACTION.LOGIN, err.message, false); no need to log as the user no data yet
					if (err && (err.response && err.response.status == 403) || err.message == 403) res.status(403).send(JSON.stringify(err));
					else {
						console.error(err);
						let errMsg = 'There is an error occurred, please try again later.';
						if (err.message) errMsg = err.message;
						res.status(500).send({ error: errMsg});
					}
				}
			);
	} else {
		let errMsg = 'There is an error occurred, please try again later.';
		res.status(500).send({ error: errMsg});
	}	
	
});

router.get('/lib', function(req, res) {
	
	baziService.getBaziLib()
	.then(content => {
	
		res.json(content);

	})
	.catch(
		err => {
			//logService.createLog(req, null, logConfig.LOG_ACTION.LOGIN, err.message, false); no need to log as the user no data yet
			if (err && (err.response && err.response.status == 403) || err.message == 403) res.status(403).send(JSON.stringify(err));
			else {
				console.error(err);
				let errMsg = 'There is an error occurred, please try again later.';
				if (err.message) errMsg = err.message;
				res.status(500).send({ error: errMsg});
			}
		}
	);
	
});

router.get('/post/:slug', function(req, res) {
	
	let slug = req.params.slug;
	baziService.getBaziPost(slug)
	.then(content => {
	
		res.json(content);

	})
	.catch(
		err => {
			//logService.createLog(req, null, logConfig.LOG_ACTION.LOGIN, err.message, false); no need to log as the user no data yet
			if (err && (err.response && err.response.status == 403) || err.message == 	403) res.status(403).send(JSON.stringify(err));
			else {
				console.error(err);
				let errMsg = 'There is an error occurred, please try again later.';
				if (err.message) errMsg = err.message;
				res.status(500).send({ error: errMsg});
			}
		}
	);
	
});


module.exports = router;
