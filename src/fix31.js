const fs = require('fs');
let code = fs.readFileSync('App.tsx', 'utf8');

// we'll split by line, find the span string "请选择一个控件以查看属性"
// and exactly delete the 4 lines before it

const lines = code.split('\n');
const index = lines.findIndex(line => line.includes("请选择一个控件以查看属性"));

if (index > 0) {
  // index is 2167
  // index - 1 is <div ... (2166)
  // index - 2 is {!activeElementData ? ( (2165)
  // index - 3 is */} (2164)
  // index - 4 is {/*性' : null} (2163)
  // index - 5 is {!activeElementData ? ( (2162)
  
  lines.splice(index - 5, 4); // deletes 2162, 2163, 2164, 2165
  fs.writeFileSync('App.tsx', lines.join('\n'));
}