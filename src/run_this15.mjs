import { readFileSync, writeFileSync } from 'node:fs';

let content = readFileSync('App.tsx', 'utf8');

const endMarker = '              {!activeElementData ? (\n                <div className="flex flex-col items-center justify-center h-full text-neutral-500 text-xs" style={{ fontSize: 0 }}>';

const endIdx = content.indexOf(endMarker);
if (endIdx !== -1) {
    const linesBefore = content.substring(0, endIdx).split('\n');
    // Drop the last 4 lines before endIdx, which contain the bad stuff
    linesBefore.splice(-4, 4);
    
    const after = content.substring(endIdx);
    writeFileSync('App.tsx', linesBefore.join('\n') + '\n' + after);
}