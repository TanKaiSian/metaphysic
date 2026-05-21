let indexRouter = require('./routes/index');
let yiJingRouter = require('./routes/yijing');
let calendarRouter = require('./routes/calendar');
let baziRouter = require('./routes/bazi');
let qimenRouter = require('./routes/qimen');
let articleRouter = require('./routes/article');
let moment = require('moment');
let CryptoJS = require('crypto-js');
require('dotenv').config();

const express = require('express'); 
const cors = require("cors");
const app = express(); 
const path = require('path'); 
const utils = require('./services/utils');
const router = express.Router(); 

// middleware to check header
const checkHeader = (req, res, next) => {

	const { headers } = req;

	if (!headers['x-encrypted-header']) {
		return res.status(401).json({ error: 'Unauthorized' });
	} else {

		// For developer testing purpose
		if(headers['x-encrypted-header'] == "triql0Met4") return next();
		else {
			let now = moment();
			let code = CryptoJS.AES.decrypt(headers['x-encrypted-header'], process.env.REACT_APP_SESSION_ENCRYPT_KEY).toString(CryptoJS.enc.Utf8)
			let codeTime = moment(code, 'DD-MM-YYYY HH:mm:ss')
			let diff = now.diff(codeTime, 'minutes')
			// code only valid for 1 minutes
			if (diff >= 1) return res.status(401).json({ error: 'Unauthorized' });
		}

		
	}

	next();
};

app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

app.use('/api', indexRouter);
app.use('/api/yijing', checkHeader, yiJingRouter);
app.use('/api/calendar', checkHeader, calendarRouter);
app.use('/api/bazi', checkHeader, baziRouter);
app.use('/api/article', checkHeader, articleRouter);
app.use('/api/qimen', checkHeader, qimenRouter);

app.get("/message", (req, res) => {
	let a = "a";
	let b = "b";
  	res.json({ message: a + b });
});

app.use(function(req, res, next) {
    var err = new Error('Not Found');
    err.status = 404;
    next(err);
});

app.listen(8321, () => {
  	console.log(`Server is running on port 8321.`);
});

module.exports = app;