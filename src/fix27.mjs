import { readFileSync, writeFileSync } from 'node:fs';

let content = readFileSync('App.tsx', 'utf8');
let lines = content.split('\n');

for (let i = 0; i < lines.length; i++) {
  if (lines[i].includes("请选择一个控件以查看属性")) {
    console.log("Found line", i);
    // The line is 2167 (0-indexed)
    // 2167 is <span ...
    // 2166 is <div ...
    // 2165 is {!activeElementData ? (
    // 2164 is */}
    // 2163 is {/*性' : null}
    // 2162 is {!activeElementData ? (
    // We want to delete 2162, 2163, 2164
    
    // We can just splice at i - 5
    lines.splice(i - 5, 3);
    break;
  }
}

writeFileSync('App.tsx', lines.join('\n'));