import { readFileSync, writeFileSync } from 'node:fs';

let content = readFileSync('App.tsx', 'utf8');
let newContent = content.replace("              {!activeElementData ? (\n                {/*性' : null}\n                */}\n", "");
writeFileSync('App.tsx', newContent);
