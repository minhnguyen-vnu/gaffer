// Several steps that belong together: all of them happen, or none. READ COMMITTED: what is read after a lock has to be what is there now, and not what was there when the first step began.
const again = require('./again');
module.exports = (pool, work) => again(async () => {
  const db = await pool.getConnection();
  try {
    await db.query('SET TRANSACTION ISOLATION LEVEL READ COMMITTED');
    await db.beginTransaction();
    const r = await work(db);
    await db.commit();
    return r;
  } catch (e) { await db.rollback().catch(() => {}); throw e; } finally { db.release(); }
});
