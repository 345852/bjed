import { readFileSync, writeFileSync } from 'node:fs';

let content = readFileSync('App.tsx', 'utf8');

// The file contents from `read` output confirm it is exactly on lines 2163 to 2165.
let lines = content.split('\n');

// 2162 is 0-indexed 2161
// 2163 is 0-indexed 2162
// 2164 is 0-indexed 2163
// 2165 is 0-indexed 2164
// 2166 is 0-indexed 2165

let spliceStart = -1;
for (let i = 0; i < lines.length; i++) {
  if (lines[i].trim() === "{!activeElementData ? (" && lines[i+3].trim() === "{!activeElementData ? (") {
    spliceStart = i;
    break;
  }
}

if (spliceStart !== -1) {
  lines.splice(spliceStart, 3);
  writeFileSync('App.tsx', lines.join('\n'));
}