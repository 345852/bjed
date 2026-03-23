const fs = require('fs');
let code = fs.readFileSync('App.tsx', 'utf8');

// Use node to execute string replacement
// Use exactly the output of file_search
const s1 = `              {!activeElementData ? (
                {/*`;
                
// Let's replace the block using regex that ignores literal character
code = code.replace(/\{\!activeElementData \? \(\n\s*\{\/\*.*?\n\s*\*\/\}\n\s*\{\!activeElementData \? \(/g, '{!activeElementData ? (');

fs.writeFileSync('App.tsx', code);
