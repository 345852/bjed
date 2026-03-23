import { readFileSync, writeFileSync } from 'node:fs';

let content = readFileSync('App.tsx', 'utf8');
let lines = content.split('\n');

for (let i = 0; i < lines.length; i++) {
  if (lines[i].includes("              {!activeElementData ? (")) {
    if (lines[i+1] && lines[i+1].includes("性' : null}")) {
      console.log('found it at ' + i);
      lines.splice(i, 3);
      break;
    }
  }
}

writeFileSync('App.tsx', lines.join('\n'));