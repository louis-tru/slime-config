
const fs = require('fs');
const test = require('./out/build/cfg/test.js').levelSettings;

fs.mkdirSync('./out/cfg', { recursive: true });

fs.writeFileSync('./out/cfg/test.json', JSON.stringify(test, null, 2));