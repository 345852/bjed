import fs from 'node:fs';

const lines = fs.readFileSync('App.tsx', 'utf8').split('\n');

const lineIdx = lines.findIndex(l => l.includes("请选择一个控件以查看属性"));
console.log('lineIdx', lineIdx);
if (lineIdx !== -1) {
  lines[lineIdx - 5] = "";
  lines[lineIdx - 4] = "";
  lines[lineIdx - 3] = "";
  lines[lineIdx - 2] = "";
  
  fs.writeFileSync('App.tsx', lines.join('\n'));
}