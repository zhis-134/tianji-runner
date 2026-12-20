const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const library = read('vendor/three.min.js').replace(/^console.warn\([^\n]+\n/, '');
const source = ['common', 'world', 'hero', 'obstacles', 'play']
  .map(name => read(`src/${name}.js`)).join('\n');
const output = read('src/ui.html')
  .replace('/*LIB*/', () => `/* ${read('vendor/THREE-LICENSE.txt')} */\n!${library}`)
  .replace('/*GAME*/', () => source);
fs.writeFileSync(path.join(root, 'index.html'), output);
console.log('Built index.html');
