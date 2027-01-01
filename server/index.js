// npm start: the game and its accounts on one address. The settings are explained in .env.example.
const mysql = require('mysql2/promise'), { createApp } = require('./app'), { settings } = require('./db');
const { host, port, secure, proxy, database } = settings(), HOUR = 36e5, SOON = 6e5;
const server = createApp(mysql.createPool(database), { secure, proxy, remember: 3e4, gather: 6e4 }), complain = (what, e) => process.stderr.write(`${new Date().toISOString()} ${what}: ${e.code || ''} ${e.message}\n`);
/** Clears away the sessions that are over. When the database is down, the next hour is early enough. */
const sweep = () => server.sweep().catch(e => complain('Old sessions were not cleared', e));
/** Plays the evening of every table of friends, as soon as it has come. */
const play = () => server.tonight().catch(e => complain('The matches of the evening were not played', e));

server.on('error', e => { complain('The server cannot start', e); process.exit(1); });
server.listen(port, host, () => {
  process.stdout.write(`Gaffer is on http://localhost:${server.address().port}\n`);
  sweep();
  setInterval(sweep, HOUR);
  play();
  setInterval(play, SOON);
});
