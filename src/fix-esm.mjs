import { readFileSync, writeFileSync } from 'node:fs';

let content = readFileSync('App.tsx', 'utf8');
let lines = content.split('\n');

for (let i = 0; i < lines.length; i++) {
  if (lines[i].includes("性' : null")) {
    console.log("Found at line", i + 1);
    lines.splice(i - 1, 3);
    break;
  }
}

writeFileSync('App.tsx', lines.join('\n'));