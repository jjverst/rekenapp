// Drukt alle zinnen uit zinnen.js af als JSON (sleutel -> tekst).
const fs = require('fs'), vm = require('vm'), path = require('path');
const ctx = {}; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(__dirname, '..', 'zinnen.js'), 'utf8') + '\nthis.ZIN = ZIN;', ctx);
process.stdout.write(JSON.stringify(ctx.ZIN, null, 1));
