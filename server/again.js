// When two requests wait for each other, MySQL gives up one of them. That is nobody's mistake: it is simply done again.
const TIMES = 4, REST = 15; // tries; milliseconds before the next one, a little more each time
module.exports = async function again(work) {
  for (let i = 1; ; i++) try { return await work(); } catch (e) {
    if (e.code !== 'ER_LOCK_DEADLOCK' || i === TIMES) throw e;
    await new Promise(ok => setTimeout(ok, REST * i * (1 + Math.random())));
  }
};
