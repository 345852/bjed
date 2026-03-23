import { readFileSync, writeFileSync } from 'node:fs';

let content = readFileSync('App.tsx', 'utf8');

const s = `              {!activeElementData ? (\n                {/*性' : null}\n                */}\n              {!activeElementData ? (`

content = content.replace(s, `              {!activeElementData ? (`);
writeFileSync('App.tsx', content);