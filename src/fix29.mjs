import fs from 'node:fs';

let content = fs.readFileSync('App.tsx', 'utf8');

const s1 = `              {!activeElementData ? (`
const idx1 = content.indexOf(s1, content.indexOf(`{activeTab === 'properties' && (`));

if (idx1 !== -1) {
  const s2 = `              {!activeElementData ? (`
  const idx2 = content.indexOf(s2, idx1 + 1);
  if (idx2 !== -1) {
    const newContent = content.slice(0, idx1) + content.slice(idx2);
    fs.writeFileSync('App.tsx', newContent);
  }
}