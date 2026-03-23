const fs = require('fs');
let text = fs.readFileSync('App.tsx', 'utf8');

text = text.replace(
  /\{\!activeElementData \? \(\n\s*\{\/\*[\s\S]*?\*\/\}\n\s*\{\!activeElementData \? \(/,
  '{!activeElementData ? ('
);

fs.writeFileSync('App.tsx', text);
console.log('done');
