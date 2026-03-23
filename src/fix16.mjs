import fs from 'node:fs';

let content = fs.readFileSync('App.tsx', 'utf8');

const lines = content.split('\n');

// Manually remove lines 2163, 2164, 2165 (indices 2162, 2163, 2164)
// The indices are 0-based.
// 2162:               
// 2163:               {!activeElementData ? (
// 2164:                 {/*性' : null}
// 2165:                 */}
// 2166:               {!activeElementData ? (

lines.splice(2162, 3);
fs.writeFileSync('App.tsx', lines.join('\n'));
console.log('Fixed by direct index!');
