const fs = require('fs');
let text = fs.readFileSync('App.tsx', 'utf8');

// The file has a weird comment on line 2164
// We can just use split and splice to remove lines 2163-2165 (indices 2162, 2163, 2164)

const lines = text.split('\n');

const fixedLines = [];
let i = 0;
while(i < lines.length) {
  if (lines[i].includes('{!activeElementData ? (') && lines[i+1] && lines[i+1].includes('性\' : null}') && lines[i+2] && lines[i+2].includes('*/}')) {
    // skip these 3 lines
    i += 3;
    continue;
  }
  fixedLines.push(lines[i]);
  i++;
}

fs.writeFileSync('App.tsx', fixedLines.join('\n'));
