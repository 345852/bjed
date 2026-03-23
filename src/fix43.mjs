import { readFileSync, writeFileSync } from 'fs';

const content = readFileSync('App.tsx', 'utf8');

const s1 = `              {!activeElementData ? (\n                {/*`;
let idx = content.indexOf(s1);
console.log('s1 idx', idx);

// Since finding it exactly is so hard, let's just find "    {/*性' : null}"
let idx2 = content.indexOf(`性' : null}`);
console.log('idx2', idx2);

if (idx2 !== -1) {
  let before = content.lastIndexOf(`{!activeElementData ? (`, idx2);
  let after = content.indexOf(`{!activeElementData ? (`, idx2);
  
  if (before !== -1 && after !== -1) {
    let p1 = content.slice(0, before);
    let p2 = content.slice(after);
    writeFileSync('App.tsx', p1 + p2);
  }
}