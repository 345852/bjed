const fs = require('fs');
let code = fs.readFileSync('App.tsx', 'utf8');

const regex = /\{\!activeElementData \? \(\n\s*\{\/\*.*?性' \: null\}\n\s*\*\/\}\n\s*\{\!activeElementData \? \(/;

code = code.replace(regex, `{!activeElementData ? (`);
fs.writeFileSync('App.tsx', code);