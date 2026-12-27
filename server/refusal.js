// An answer that says no: an http status and a short code. The game turns the code into words.
class Refusal extends Error {
  constructor(status, code, more = {}) { super(code); Object.assign(this, { status, code, more }); }
}
module.exports = Refusal;
