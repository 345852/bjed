import fs from 'node:fs';

const content = fs.readFileSync('App.tsx', 'utf8');

// I am just going to regex it using extremely generic chars.

const output = content.replace(/<div className="flex-1 overflow-y-auto pb-10 custom-scrollbar">[\s\S]*?<div className="flex flex-col items-center justify-center h-full text-neutral-500 text-xs"/, `<div className="flex-1 overflow-y-auto pb-10 custom-scrollbar">\n              \n              {!activeElementData ? (\n                <div className="flex flex-col items-center justify-center h-full text-neutral-500 text-xs"`);

fs.writeFileSync('App.tsx', output);