import fs from 'node:fs';

const fileContent = fs.readFileSync('App.tsx', 'utf8');
const lines = fileContent.split('\n');

const lineIdx = lines.findIndex(l => l.includes('请选择一个控件以查看属性'));

if (lineIdx !== -1) {
    console.log(lines[lineIdx - 5]);
    console.log(lines[lineIdx - 4]);
    console.log(lines[lineIdx - 3]);
    console.log(lines[lineIdx - 2]);
    console.log(lines[lineIdx - 1]);
    
    // Hard splice
    lines.splice(lineIdx - 5, 4);
    
    fs.writeFileSync('App.tsx', lines.join('\n'));
}