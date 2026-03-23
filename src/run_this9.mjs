import fs from 'node:fs';

const lines = fs.readFileSync('App.tsx', 'utf8').split('\n');

lines.splice(2162, 3); // 0-based indices 2162, 2163, 2164 corresponding to lines 2163, 2164, 2165

fs.writeFileSync('App.tsx', lines.join('\n'));