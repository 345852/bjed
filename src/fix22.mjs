import { readFileSync, writeFileSync } from 'node:fs';

let content = readFileSync('App.tsx', 'utf8');
let lines = content.split('\n');

lines.splice(2162, 3);

writeFileSync('App.tsx', lines.join('\n'));