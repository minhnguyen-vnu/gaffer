// The language of the page. The game is written in English; a book of translations is laid over whatever it shows.
// A book maps English to the other language. {} stands for something filled in, {#} for a number, {1} {2} put the parts in another order, "nav@Home" counts inside nav only.
window.Lang = (() => {
  const KEY = 'arcade.lang', NAMES = { en: 'English', vi: 'Tiếng Việt' }, SHORT = { en: 'EN', vi: 'VI' };
  const ATTRS = ['aria-label', 'placeholder', 'title', 'alt', 'label', 'aria-valuetext'], SKIP = 'script,style,[translate=no]', MAX = 20000;
  const books = {}, listeners = [];
  let lang = 'en', cache = new Map(), book = null;

  // ---------- the book ----------
  const words = s => s.toLowerCase().match(/[a-z][a-z'’-]*/g) || [], first = (s, up) => s.replace(/^(["“(]*)(\p{L})/u, (m, q, c) => q + (up ? c.toUpperCase() : c.toLowerCase()));
  const quote = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  function add(code, pairs) { books[code] = { ...books[code], ...pairs }; if (code === lang) open(); }
  /** Puts the book in order: whole texts, texts with gaps (found by their rarest word) and texts that depend on the place. */
  function open() {
    cache = new Map(); book = null;
    const pairs = books[lang];
    if (!pairs) return;
    const whole = new Map(), small = new Map(), place = new Map(), gaps = [], count = new Map(), by = new Map();
    for (const [en, to] of Object.entries(pairs)) {
      const at = /^([a-z.#][\w.#-]*)@(.+)$/.exec(en);
      if (at) place.set(at[2], [...(place.get(at[2]) || []), [at[1], to]]);
      else if (!/\{#?\}/.test(en)) { whole.set(en, to); if (!small.has(en.toLowerCase()) && en !== en.toUpperCase()) small.set(en.toLowerCase(), to); }
      else {
        // a gap may be empty, but it never begins or ends inside a word; of two gaps side by side the first one is not empty
        const bits = en.split(/(\{#?\})/), last = bits.length - 1, re = bits.map((p, i) => p === '{}' ? bits[i + 1] === ' ' && i < last - 1 ? '(.+?)' : '(.*?)' : p === ' ' && i && i < last ? ' +' : p === '{#}' ? '([\\d.,]+)' : quote(p).replace(/^ /, i ? '(?: +|(?<= )|^)' : ' ').replace(/ $/, i < last ? '(?: +|$)' : ' ')).join('');
        const text = bits.filter((p, i) => i % 2 === 0).join(' ');
        gaps.push({ re: new RegExp(`^${re}$`, 'is'), to, size: text.length, keys: [...new Set(words(text))] });
      }
    }
    for (const g of gaps) for (const k of g.keys) count.set(k, (count.get(k) || 0) + 1);
    for (const g of gaps) { const k = g.keys.sort((a, b) => count.get(a) - count.get(b))[0]; if (k) by.set(k, [...(by.get(k) || []), g]); }
    book = { whole, small, place, by };
  }

  // ---------- one text ----------
  const tidy = s => s.replace(/€([\d.,]+)m\b/g, '€$1tr').replace(/€([\d.,]+)bn\b/g, '€$1 tỷ').replace(/\b(\d+)(?:st|nd|rd|th)\b/g, 'hạng $1').replace(/Premier League/g, 'Ngoại hạng Anh').replace(/FA Cup/g, 'Cúp FA');
  const JOIN = [[/(?<=[.!?]["”]?)(?<!\b(?:[JS]r|St)\.) +(?!Bundesliga)(?=\S)/, ' '], [/ · /, ' · '], [/, /, ', '], [/ and /, ' và ']];
  function fill(g, m, depth) {
    let i = 0;
    const out = g.to.replace(/\{(\d?)\}/g, (_, n) => { const v = m[n ? +n : ++i] || ''; return v.trim() && v.replace(v.trim(), () => look(v.trim(), depth + 1)); });
    return out.replace(/ {2,}/g, ' ').replace(/ ([.,!?])(?=\s|$)/g, '$1').trim();
  }
  /** The entries with gaps that fit a text, the most exact first. */
  function gapped(s) {
    const seen = new Set(words(s)), low = s.toLowerCase(), list = [];
    for (const w of seen) for (const g of book.by.get(w) || []) if (g.keys.every(k => seen.has(k) || low.includes(k))) list.push(g);
    return list.sort((a, b) => b.size - a.size).map(g => [g, g.re.exec(s)]).filter(x => x[1]);
  }
  const neat = ([, m]) => m.slice(1).every((v, i, l) => !/(?<!\b(?:[JS]r|St))[.!?] (?!Bundesliga)/.test(v) && (i === l.length - 1 || !/(?<!\b(?:[JS]r|St))[.!?]$/.test(v))); // nothing filled in runs over the end of a sentence
  /** Several sentences: the longest runs the book knows, the others one by one. `all`: it knew every one. */
  function sentences(s, depth) {
    const run = s.split(JOIN[0][0]), out = [];
    if (run.length < 2) return null;
    let all = true;
    for (let i = 0; i < run.length;) {
      let j = run.length, hit;
      for (; j > i + 1; j--) { const part = run.slice(i, j).join(' '), g = gapped(part).find(neat); hit = book.whole.get(part) ?? (g && fill(...g, depth)); if (hit !== undefined) break; }
      if (hit === undefined) { hit = look(run[i], depth + 1); if (hit === run[i] && /[A-Za-z]{3}/.test(hit) && !/[^\x00-\x7f]/.test(hit)) all = false; /* a date is in the other language already */ }
      out.push(out.length ? first(hit, true) : hit); i = j > i + 1 ? j : i + 1;
    }
    return { text: out.join(' '), all };
  }
  /** The translation of a text without spaces around it; the text itself if the book does not know it. */
  function look(s, depth = 0) {
    if (!s || depth > 5 || !/[A-Za-z]/.test(s)) return s;
    const hit = book.whole.get(s) ?? book.small.get(s.toLowerCase()) ?? book.whole.get(`${s}.`)?.replace(/\.$/, ''); // the last one: a sentence whose full stop was taken off to join it to others
    if (hit !== undefined) return /^[a-z]/.test(s) && !/^\p{Lu}[\p{Lu}\d]/u.test(hit) && !book.whole.has(s) ? first(hit, false) : hit;
    const edge = /^([,·:;(] *)?(.*?)([.,:)])?$/s.exec(s); // the same words with a comma before or a full stop behind
    if ((edge[1] || edge[3]) && edge[2]) { const mid = book.whole.get(edge[2]) ?? book.small.get(edge[2].toLowerCase()); if (mid !== undefined) return (edge[1] || '') + (edge[1] && /^[a-z]/.test(edge[2]) ? first(mid, false) : mid) + (edge[3] || ''); }
    const best = gapped(s).find(neat), bare = (edge[1] || edge[3]) && gapped(edge[2]).find(neat);
    if (bare && bare[0].size > (best?.[0].size || 0)) { const out = (edge[1] || '') + fill(...bare, depth) + (edge[3] || ''); return /^["“(]*\p{Lu}/u.test(s) ? first(out, true) : out; }
    if (best) { const out = fill(...best, depth); return /^["“(]*\p{Lu}/u.test(s) || (!depth && /^\d+(st|nd|rd|th)\b/.test(s)) ? first(out, true) : out; }
    const run = sentences(s, depth), loose = !run?.all && gapped(s)[0];
    if (loose) return fill(...loose, depth);
    if (run) return run.text;
    for (const [cut, glue] of JOIN.slice(1)) { const parts = s.split(cut); if (parts.length > 1) { const out = parts.map(p => look(p, depth + 1)); if (out.some((p, i) => p !== parts[i]) || (glue === ' và ' && (depth || parts.every(p => /\d/.test(p))))) return out.join(glue); } }
    return tidy(s);
  }
  function t(text, el) {
    if (!book || typeof text !== 'string' || !/[A-Za-z]/.test(text)) return text;
    const core = text.replace(/\s+/g, ' ').trim(), spot = el && book.place.get(core)?.find(([sel]) => el.closest(sel));
    let out = spot ? spot[1] : cache.get(core);
    if (out === undefined) { if (cache.size > MAX) cache.clear(); out = tidy(look(core)); cache.set(core, out); }
    return out === core ? text : /^\s*/.exec(text)[0] + out + /\s*$/.exec(text)[0];
  }

  // ---------- the page ----------
  const texts = new WeakMap(), attrs = new WeakMap(); // what the game wrote, and what stands there now
  const inSvg = el => el.namespaceURI === 'http://www.w3.org/2000/svg';
  function text(node) {
    const el = node.parentElement, was = texts.get(node);
    if (!el || (was && was.out === node.data) || inSvg(el) || el.closest(SKIP)) return;
    const src = node.data, out = t(src, el);
    if (out !== src) { texts.set(node, { src, out }); node.data = out; }
  }
  function marks(el) {
    for (const a of ATTRS) {
      const src = el.getAttribute(a), was = attrs.get(el)?.[a];
      if (!src || was?.out === src) continue;
      const out = t(src, el);
      if (out !== src) { attrs.set(el, { ...attrs.get(el), [a]: { src, out } }); el.setAttribute(a, out); }
    }
  }
  function walk(root, onText, onEl) {
    if (root.nodeType === 3) return onText(root);
    if (root.nodeType !== 1) return;
    const w = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT);
    for (let n = root; n; n = w.nextNode()) n.nodeType === 3 ? onText(n) : onEl(n);
  }
  const lay = root => walk(root, text, marks);
  /** English again, everywhere. */
  const lift = root => walk(root, n => { const was = texts.get(n); if (was?.out === n.data) n.data = was.src; texts.delete(n); }, el => { const was = attrs.get(el); for (const a in was || {}) if (el.getAttribute(a) === was[a].out) el.setAttribute(a, was[a].src); attrs.delete(el); });
  const eye = new MutationObserver(list => { for (const m of list) { if (m.type === 'childList') m.addedNodes.forEach(lay); else if (m.type === 'attributes') marks(m.target); else text(m.target); } });
  const watch = () => book ? eye.observe(document.documentElement, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTRS }) : eye.disconnect();

  // ---------- dates and numbers ----------
  const DAYS = ['Chủ Nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'], TWO = n => String(n).padStart(2, '0');
  function date(d, o) {
    if (lang !== 'vi') return o.hour ? d.toLocaleString('en-GB', o) : d.toLocaleDateString('en-GB', o);
    const long = o.month === 'long', m = d.getMonth() + 1, wd = o.weekday && (o.weekday === 'long' ? DAYS[d.getDay()] : d.getDay() ? `T${d.getDay() + 1}` : 'CN');
    const md = o.day ? long ? `${d.getDate()} tháng ${m}` : `${d.getDate()}/${m}` : o.month ? `Tháng ${m}` : '', y = o.year ? long && o.day ? ` năm ${d.getFullYear()}` : o.month ? `/${d.getFullYear()}` : d.getFullYear() : '';
    return [wd, md + y, o.hour && `${TWO(d.getHours())}:${TWO(d.getMinutes())}`].filter(Boolean).join(wd && long ? ', ' : ' ');
  }
  const num = n => n.toLocaleString(lang === 'vi' ? 'de' : 'en'); // 12.340 and 12,340

  // ---------- the switch ----------
  function set(code) {
    if (!NAMES[code] || code === lang) return;
    eye.disconnect(); lift(document.documentElement);
    lang = code;
    try { localStorage.setItem(KEY, code); } catch { /* without storage the choice lasts until the page closes */ }
    start(); listeners.forEach(f => f(code));
  }
  function start() { open(); document.documentElement.lang = lang; if (book) { lay(document.documentElement); watch(); } }
  /** The buttons to choose with. */
  const picker = (cls = '') => `<span class="langs ${cls}" role="group" aria-label="Language" translate="no">${Object.keys(NAMES).map(k => `<button type="button" data-lang="${k}" lang="${k}" aria-pressed="${k === lang}" aria-label="${NAMES[k]}">${SHORT[k]}</button>`).join('')}</span>`;
  document.addEventListener('click', e => { const b = e.target.closest?.('[data-lang]'); if (b) { set(b.dataset.lang); document.querySelectorAll('[data-lang]').forEach(x => x.setAttribute('aria-pressed', x.dataset.lang === lang)); } });
  try { const kept = localStorage.getItem(KEY); if (NAMES[kept]) lang = kept; } catch { /* no storage: English */ }
  document.addEventListener('DOMContentLoaded', () => { start(); });
  return { add, t, set, date, num, picker, onChange: f => listeners.push(f), get code() { return lang; } };
})();
