import { readFileSync, writeFileSync } from 'node:fs';

let content = readFileSync('App.tsx', 'utf8');
let lines = content.split('\n');

const toRemove = [];
for (let i = 0; i < lines.length; i++) {
  if (lines[i].includes("性' : null}")) {
    toRemove.push(i-1, i, i+1);
  }
}

// Remove lines backwards to avoid index shifting
for (let i = toRemove.length - 1; i >= 0; i--) {
  lines.splice(toRemove[i], 1);
}

writeFileSync('App.tsx', lines.join('\n'));