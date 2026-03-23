import fs from 'node:fs';

const fileStr = fs.readFileSync('App.tsx', 'utf8');

let lines = fileStr.split('\n');

// Find the line that has "{!activeElementData ? ("
let foundIdx = -1;
for (let i = 0; i < lines.length; i++) {
  if (lines[i].includes('性\' : null}')) {
    foundIdx = i;
    break;
  }
}

if (foundIdx !== -1) {
  lines.splice(foundIdx - 1, 3);
  fs.writeFileSync('App.tsx', lines.join('\n'));
}