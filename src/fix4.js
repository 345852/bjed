const fs = require('fs');
const path = require('path');

const filePath = path.resolve(__dirname, 'App.tsx');
let code = fs.readFileSync(filePath, 'utf8');

// The problematic string contains an invalid character. We use generic matching.
const regex = /\{\!activeElementData \? \(\n\s*\{\/\*.*?性' : null\}\n\s*\*\/\}\n\s*\{\!activeElementData \? \(/g;

code = code.replace(regex, '{!activeElementData ? (');

fs.writeFileSync(filePath, code, 'utf8');
console.log('Fixed App.tsx');
