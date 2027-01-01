// The rules of the game itself, loaded into this process: everything that index.html names before the first page is plain logic. It takes memory, so only the thread that reads careers (reader.js) and commands that end again use it.
const fs = require('fs'), path = require('path'), vm = require('vm'), ROOT = path.join(__dirname, '..'), FIRST_PAGE = 'gaffer/ui.js';
Object.assign(globalThis, { window: globalThis, addEventListener() {}, document: { addEventListener() {} }, localStorage: { getItem: () => null, setItem() {}, removeItem() {} } });
const scripts = [...fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8').matchAll(/<script src="(gaffer\/[a-z0-9-]+\.js)/g)].map(m => m[1]);
for (const f of ['gaffer/data.js', ...scripts.slice(0, scripts.indexOf(FIRST_PAGE))]) vm.runInThisContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), { filename: f });
module.exports = globalThis.Gaffer;
