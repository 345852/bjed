import fs from 'node:fs';

const fileStr = fs.readFileSync('App.tsx', 'utf8');
const lines = fileStr.split('\n');
lines.splice(2162, 3);
fs.writeFileSync('App.tsx', lines.join('\n'));
console.log('Fixed file');
