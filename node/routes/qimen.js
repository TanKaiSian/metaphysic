let express = require('express');
let router = express.Router();
let qimenService = require('../services/qimen-service.js');
let utils = require('../services/utils.js');
let moment = require('moment');

router.post('/chart', function(req, res) {
	
	// TODO: Validation => Max year digits = 4
	if (req && req.body) {

		let now = moment();

		let year = req.body.year? req.body.year: now.format('YYYY');
		let month = req.body.month? req.body.month: now.format('MM');
		let day = req.body.day? req.body.day: now.format('DD');
		let hour = req.body.hour? req.body.hour :  now.format('HH:mm');
		let name = req.body.name? req.body.name: null;
		let gender = req.body.gender? req.body.gender: "M"; // M: Male, F: Female
		let timezone = req.body.timezone? req.body.timezone : 8;
		let isDestiny = req.body.isDestiny? req.body.isDestiny : false;

		qimenService.getChart(year, month, day, hour, name, gender, timezone, isDestiny)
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


module.exports = router;
