import fs from 'node:fs';
let code = fs.readFileSync('App.tsx', 'utf8');

const regex = /\{\!activeElementData \? \(\n\s*\{\/\*.*?性' : null\}\n\s*\*\/\}\n\s*/g;
code = code.replace(regex, '');

fs.writeFileSync('App.tsx', code);
