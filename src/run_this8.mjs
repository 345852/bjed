import fs from 'node:fs';

const lines = fs.readFileSync('App.tsx', 'utf8').split('\n');
const fixedLines = [];
let skip = 0;

for (let i = 0; i < lines.length; i++) {
  if (skip > 0) {
    skip--;
    continue;
  }
  
  if (lines[i].includes('{!activeElementData ? (') && 
      lines[i+1] && lines[i+1].includes("性' : null}") &&
      lines[i+2] && lines[i+2].includes("*/}")) {
    skip = 2; // skip the next 2 lines
    continue; // and don't add this line
  }
  
  fixedLines.push(lines[i]);
}

fs.writeFileSync('App.tsx', fixedLines.join('\n'));