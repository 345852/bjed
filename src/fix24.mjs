import { readFileSync, writeFileSync } from 'node:fs';

let content = readFileSync('App.tsx', 'utf8');

// The invisible character must be accounted for
const badStrRegex = /\{\!activeElementData \? \(\s*\{\/\*[\s\S]*?\*\/\}\s*\{\!activeElementData \? \(/;

content = content.replace(badStrRegex, "{!activeElementData ? (");
writeFileSync('App.tsx', content);