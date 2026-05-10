require('dotenv').config();

const express = require('express');
const bodyParser = require('body-parser');
const expect = require('chai');
const socket = require('socket.io');
const cors = require('cors');
const helmet = require('helmet');
const http = require('http');

const fccTestingRoutes = require('./routes/fcctesting.js');
const runner = require('./test-runner.js');

const app = express();

app.use(helmet.noSniff());
app.use(helmet.xssFilter());
app.use(helmet.noCache());

app.use(
	helmet.hidePoweredBy({
		setTo: 'PHP 7.4.3'
	})
);

app.use('/public', express.static(process.cwd() + '/public'));
app.use('/assets', express.static(process.cwd() + '/assets'));

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

app.use(cors({ origin: '*' }));

app.route('/')
	.get(function (req, res) {
		res.sendFile(process.cwd() + '/views/index.html');
	});

fccTestingRoutes(app);

app.use(function(req, res, next) {
	res.status(404)
		.type('text')
		.send('Not Found');
});

const portNum = process.env.PORT || 3000;

const server = http.createServer(app);

const io = socket(server);

const players = {};

io.on('connection', socket => {

	players[socket.id] = {
		id: socket.id,
		x: 50,
		y: 50,
		score: 0
	};

	io.emit('players', players);

	socket.on('move', data => {

		const player = players[socket.id];

		if (!player) return;

		if (data.direction === 'up') player.y -= 10;
		if (data.direction === 'down') player.y += 10;
		if (data.direction === 'left') player.x -= 10;
		if (data.direction === 'right') player.x += 10;

		io.emit('players', players);

	});

	socket.on('disconnect', () => {

		delete players[socket.id];

		io.emit('players', players);

	});

});

server.listen(portNum, () => {

	console.log(`Listening on port ${portNum}`);

	if (process.env.NODE_ENV === 'test') {

		console.log('Running Tests...');

		setTimeout(function () {

			try {
				runner.run();
			} catch (error) {
				console.log('Tests are not valid:');
				console.error(error);
			}

		}, 1500);

	}

});

module.exports = app;
