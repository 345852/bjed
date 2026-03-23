const fs = require('fs');

const content = fs.readFileSync('App.tsx', 'utf8');
const searchString = `              {!activeElementData ? (
                {/*`;

const lines = content.split('\n');
const idx = lines.findIndex(l => l.includes(`{/*`)); // This won't work perfectly. Let's just find the index of "请选择一个控件以查看属性"

const targetIdx = lines.findIndex(l => l.includes('请选择一个控件以查看属性'));

if (targetIdx !== -1) {
  // Since we know the structure:
  // 2163:               {!activeElementData ? (
  // 2164:                 {/*性' : null}
  // 2165:                 */}
  // 2166:               {!activeElementData ? (
  // 2167:                 <div ...
  // 2168:                   <span ... "请选择一个控件以查看属性"
  
  // So targetIdx is 2167 (0-indexed)
  lines.splice(targetIdx - 5, 4); // deletes lines 2162, 2163, 2164, 2165
  
  fs.writeFileSync('App.tsx', lines.join('\n'));
}