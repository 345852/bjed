const fs = require('fs');
let code = fs.readFileSync('App.tsx', 'utf8');

// There's a hidden char right before 性'
code = code.replace(/\{\!activeElementData \? \(\s*\{\/\*.*?性' : null\}\s*\*\/\}\s*\{\!activeElementData \? \(/g, '{!activeElementData ? (');

fs.writeFileSync('App.tsx', code);
