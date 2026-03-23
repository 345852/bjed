const fs = require('fs');
let code = fs.readFileSync('App.tsx', 'utf8');

const lines = code.split('\n');

const toRemove = [2163, 2164, 2165]; // 0-based indices 2162, 2163, 2164

lines.splice(2162, 3); // removes lines 2163-2165

fs.writeFileSync('App.tsx', lines.join('\n'));
console.log('Fixed');