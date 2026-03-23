import fs from 'node:fs';

const fileStr = fs.readFileSync('App.tsx', 'utf8');

// Use generic replace to delete lines 2163 to 2165
let newFileStr = fileStr.replace(/\{\!activeElementData \? \(\n\s*\{\/\*.*?性' : null\}\n\s*\*\/\}\n\s*/, '');

fs.writeFileSync('App.tsx', newFileStr);