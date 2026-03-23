import { spawnSync } from 'child_process';
import fs from 'fs';

let content = fs.readFileSync('App.tsx', 'utf8');

// There has to be a carriage return \r or something in there breaking index matching.
// Let's replace the whole string with regex ignoring whitespace

content = content.replace(/\{\!activeElementData \? \([\s\S]*?\{\!activeElementData \? \(/, '{!activeElementData ? (');

fs.writeFileSync('App.tsx', content);