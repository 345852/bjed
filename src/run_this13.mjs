import { readFileSync, writeFileSync } from 'node:fs';

let content = readFileSync('App.tsx', 'utf8');

// The substring starts right after <div className="flex-1 overflow-y-auto pb-10 custom-scrollbar">
// and ends with {!activeElementData ? (
const marker = `<div className="flex-1 overflow-y-auto pb-10 custom-scrollbar">`;

if (content.includes(marker)) {
    const idx = content.indexOf(marker);
    const start = idx + marker.length;
    
    // find where next good line starts
    const nextGood = content.indexOf('              {!activeElementData ? (', start);
    // actually, let's just do a regex that replaces everything between "custom-scrollbar">" and "{!activeElementData ? ("
    content = content.replace(/<div className="flex-1 overflow-y-auto pb-10 custom-scrollbar">\s*\{\!activeElementData \? \([\s\S]*?\{\!activeElementData \? \(/, `<div className="flex-1 overflow-y-auto pb-10 custom-scrollbar">\n              \n              {!activeElementData ? (`);
    
    writeFileSync('App.tsx', content);
}