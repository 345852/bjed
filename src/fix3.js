const fs = require('fs');
let text = fs.readFileSync('App.tsx', 'utf8');

text = text.replace(
  /\{\!activeElementData \? \(\s*\{\/\*.*?性' : null\}\s*\*\/\}\s*\{\!activeElementData \? \(/g,
  '{!activeElementData ? ('
);

fs.writeFileSync('App.tsx', text);
console.log('done');
