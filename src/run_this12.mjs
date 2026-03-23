import { readFileSync, writeFileSync } from 'node:fs';

const lines = readFileSync('App.tsx', 'utf8').split('\n');

const toDelete = new Set();
for(let i=0; i<lines.length; i++) {
    if(lines[i].includes('请选择一个控件以查看属性')) {
        toDelete.add(i-5);
        toDelete.add(i-4);
        toDelete.add(i-3);
    }
}

// only keep lines not in toDelete
const newLines = lines.filter((_, idx) => !toDelete.has(idx));
writeFileSync('App.tsx', newLines.join('\n'));