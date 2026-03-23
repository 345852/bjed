import fs from 'node:fs';
let content = fs.readFileSync('App.tsx', 'utf8');

const s1 = `              {!activeElementData ? (\n                {/*`;
const startIdx = content.indexOf(s1);

if (startIdx !== -1) {
  const s2 = `*/}\n              {!activeElementData ? (\n                <div`;
  const endIdx = content.indexOf(s2, startIdx);
  if (endIdx !== -1) {
    const p1 = content.slice(0, startIdx);
    const p2 = `              {!activeElementData ? (\n                <div`;
    const p3 = content.slice(endIdx + s2.length);
    fs.writeFileSync('App.tsx', p1 + p2 + p3);
    console.log("Success");
  }
}
