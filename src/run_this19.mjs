import { readFileSync, writeFileSync } from 'node:fs';

let content = readFileSync('App.tsx', 'utf8');

// The weird characters in line 2164 (`{/*性' : null}`) might be two unknown bytes.
// Let's use regex with the wildcard `.`
let newContent = content.replace(/\{\!activeElementData \? \(\n\s*\{\/\*.*?性' \: null\}\n\s*\*\/\}\n/, "");

writeFileSync('App.tsx', newContent);