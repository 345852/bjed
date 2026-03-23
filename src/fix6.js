const fs = require('fs');
let code = fs.readFileSync('App.tsx', 'utf8');

const lines = code.split('\n');

// let's explicitly remove line 2163 to 2165 (0-indexed 2162 to 2164)
lines.splice(2162, 3);

fs.writeFileSync('App.tsx', lines.join('\n'));
console.log('Fixed');