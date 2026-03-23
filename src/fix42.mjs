import { readFileSync, writeFileSync } from 'fs';

const content = readFileSync('App.tsx', 'utf8');
const searchString = `请选择一个控件以查看属性`;

const lines = content.split('\n');
const idx = lines.findIndex(l => l.includes(searchString));

if (idx !== -1) {
  // Found at 2167
  const badSectionStart = idx - 5;
  const badSectionEnd = idx - 2;
  
  console.log(lines.slice(badSectionStart, badSectionEnd + 1));
  
  lines.splice(badSectionStart, badSectionEnd - badSectionStart + 1);
  
  writeFileSync('App.tsx', lines.join('\n'));
}