import fs from 'node:fs';

const fileStr = fs.readFileSync('App.tsx', 'utf8');

// There are probably unprintable characters preventing `indexOf` or `includes`
// Let's replace line by line based on indexes.
let lines = fileStr.split('\n');
const startIdx = 2161; // Array idx 2161 is line 2162
const numLinesToRemove = 4; // Remove lines 2162, 2163, 2164, 2165, 2166 (Wait, let's see. The match is at 2163-2166)

// Actually, lines[2162] is "              {!activeElementData ? ("
// lines[2163] is "                {/*性' : null}"
// lines[2164] is "                */}"
// lines[2165] is "              {!activeElementData ? ("

lines.splice(2162, 4);

fs.writeFileSync('App.tsx', lines.join('\n'));