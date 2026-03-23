import fs from 'node:fs';

const content = fs.readFileSync('App.tsx', 'utf8');
const lines = content.split('\n');

const lineIdx = lines.findIndex(l => l.includes("请选择一个控件以查看属性"));
if (lineIdx !== -1) {
    // Delete line 2163, 2164, 2165. Let's see what's actually in those lines.
    // 2168 is index lineIdx.
    // So 2163 is lineIdx - 5.
    
    // We just need to wipe the contents without messing up the file.
    lines[lineIdx - 5] = ""; // {!activeElementData ? (
    lines[lineIdx - 4] = ""; // {/*性' : null}
    lines[lineIdx - 3] = ""; // */}
    lines[lineIdx - 2] = "{!activeElementData ? ("; 
    
    fs.writeFileSync('App.tsx', lines.join('\n'));
}