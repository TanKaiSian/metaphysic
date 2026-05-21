let express = require('express');
let router = express.Router();
let yiJingService = require('../services/yijing-service.js');
let utils = require('../services/utils.js');

router.post('/verify', function(req, res) {
	
	if (req.body && req.body.searchValue) {
		yiJingService.verify(req.body.searchValue)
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

router.post('/search', function(req, res, next) {

	
	if (req.body && req.body.inputYaoMove && req.body.topGua && req.body.bottomGua && req.body.totalChar) {

		yiJingService.search(req.body)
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



router.get('/date', function(req, res) {

	utils.getDate()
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

module.exports = router;
