import { readFileSync, writeFileSync } from 'node:fs';

let content = readFileSync('App.tsx', 'utf8');

// The line starts with {/\* and ends with null}
// Let's just find the index of the string `<div className="flex-1 overflow-y-auto pb-10 custom-scrollbar">`
// and the index of `{!activeElementData ? (` after it.

const startStr = '<div className="flex-1 overflow-y-auto pb-10 custom-scrollbar">';
let startIdx = content.indexOf(startStr);
if (startIdx !== -1) {
  startIdx += startStr.length;
  
  // The first occurrence of `{!activeElementData ? (` is the bad one.
  const badStart = content.indexOf('              {!activeElementData ? (', startIdx);
  const badEnd = content.indexOf('              {!activeElementData ? (', badStart + 10);
  
  if (badStart !== -1 && badEnd !== -1) {
    let newContent = content.substring(0, badStart) + content.substring(badEnd);
    writeFileSync('App.tsx', newContent);
  }
}
