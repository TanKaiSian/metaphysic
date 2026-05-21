let express = require('express');
let router = express.Router();
let calendarService = require('../services/calendar-service.js');
let utils = require('../services/utils.js');

router.post('/term', function(req, res) {
	
	calendarService.getSolarTermList(req)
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
