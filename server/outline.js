// Checks JSON without building anything from it. JSON.parse holds up everybody, for seconds and with gigabytes, when a small parcel unpacks to millions of brackets or names.
const DEEPEST = 100, MOST_PARTS = 750000; // a real career after ten seasons is 8 deep and has 59,000 arrays and objects in 2.9 MB
const QUOTE = 0x22, PLUS = 0x2b, COMMA = 0x2c, MINUS = 0x2d, DOT = 0x2e, ZERO = 0x30, NINE = 0x39, COLON = 0x3a, LIST = 0x5b, SLASH = 0x5c, OBJECT = 0x7b, CLOSES = 2; // ] and } come two after [ and {
const E = 0x65, U = 0x75, SMALL = 0x20, ESCAPES = new Set(Buffer.from('"\\/bfnrt')), WORDS = new Map(['true', 'false', 'null'].map(w => [w.charCodeAt(0), Buffer.from(w)]));
const isDigit = c => c >= ZERO && c <= NINE, isHex = c => isDigit(c) || ((c | SMALL) >= 0x61 && (c | SMALL) <= 0x66);

// Each of these reads one thing that begins at `i` and gives the place after it, or -1 when it is not there. That is several times faster than sharing `i`.
function space(b, i) { while (b[i] === 0x20 || b[i] === 0x0a || b[i] === 0x0d || b[i] === 0x09) i++; return i; }
function word(b, i, w) { for (let k = 0; k < w.length; k++) if (b[i + k] !== w[k]) return -1; return i + w.length; }
function digits(b, i) { const from = i; while (isDigit(b[i])) i++; return i > from ? i : -1; }
function number(b, i) {
  if (b[i] === MINUS) i++;
  i = b[i] === ZERO ? i + 1 : digits(b, i);
  if (i > 0 && b[i] === DOT) i = digits(b, i + 1);
  if (i > 0 && (b[i] | SMALL) === E) i = digits(b, b[i + 1] === PLUS || b[i + 1] === MINUS ? i + 2 : i + 1);
  return i;
}
function text(b, i) {
  if (b[i] !== QUOTE) return -1;
  for (i++; b[i] !== QUOTE; i++) {
    if (!(b[i] >= SMALL)) return -1; // the end of the bytes too
    if (b[i] !== SLASH) continue;
    if (b[++i] === U) { for (let k = 0; k < 4; k++) if (!isHex(b[++i])) return -1; } else if (!ESCAPES.has(b[i])) return -1;
  }
  return i + 1;
}
/** A name with its colon, up to the value. */
function name(b, i) {
  i = text(b, i);
  if (i > 0) i = space(b, i);
  return i > 0 && b[i] === COLON ? space(b, i + 1) : -1;
}

/** Where the value of each of these members of the outermost object begins: { name: place }. Null when the bytes, which have to be UTF-8, are no JSON or have far more in them than a career. */
module.exports = (bytes, names) => {
  const end = bytes.length, b = new Uint8Array(end + 16); // zeros behind the end: one look past an array makes V8 give up its quick code, here and in every call after it
  b.set(bytes);
  const open = new Uint8Array(DEEPEST + 1), wanted = names.map(n => [n, Buffer.from(`"${n}"`)]), found = {};
  for (let i = space(b, 0), deep = 0, parts = 0, named = false; ; i = space(b, i + 1)) {
    if (named) {
      const from = i;
      i = name(b, i);
      if (i < 0) return null;
      if (deep === 1) for (const [n, w] of wanted) if (word(b, from, w) > 0) found[n] = i;
    }
    const c = b[i];
    if (c === LIST || c === OBJECT) {
      if (++deep > DEEPEST || ++parts > MOST_PARTS) return null;
      open[deep] = c;
      const inside = space(b, i + 1);
      if (b[inside] !== c + CLOSES) { named = c === OBJECT; continue; }
      i = inside;
    } else {
      i = c === QUOTE ? text(b, i) : isDigit(c) || c === MINUS ? number(b, i) : WORDS.has(c) ? word(b, i, WORDS.get(c)) : -1;
      if (i < 0) return null;
      i = space(b, i);
    }
    // Something is over, or closes at once because it is empty; what closes ends the value around it too.
    for (; deep && b[i] === open[deep] + CLOSES; i = space(b, i + 1)) deep--;
    if (!deep) return i === end ? found : null;
    if (b[i] !== COMMA) return null;
    named = open[deep] === OBJECT;
  }
};
