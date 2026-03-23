import fs from 'node:fs';
const lines = fs.readFileSync('App.tsx', 'utf8').split('\n');

const toDelete = [];
for(let i=0; i<lines.length; i++) {
    if(lines[i].includes('请选择一个控件以查看属性')) {
        toDelete.push(i-4, i-3, i-2); // Note that the element is actually at index i
    }
}

// only keep lines not in toDelete
const newLines = lines.filter((_, idx) => !toDelete.includes(idx));
fs.writeFileSync('App.tsx', newLines.join('\n'));