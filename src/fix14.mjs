import fs from 'node:fs';
let content = fs.readFileSync('App.tsx', 'utf8');
let lines = content.split('\n');

let startIndex = -1;
for (let i = 0; i < lines.length; i++) {
  if (lines[i].includes('请选择一个控件以查看属性')) {
    startIndex = i;
    break;
  }
}

if (startIndex !== -1) {
  // Let's print the lines before it to see what they actually look like
  console.log('Lines before:', lines.slice(startIndex - 5, startIndex));
  
  // We want to delete 3 lines before this one: `{!activeElementData ? (`, `{/*性' : null}`, `*/}`
  lines.splice(startIndex - 4, 3);
  
  fs.writeFileSync('App.tsx', lines.join('\n'));
}