import fs from 'node:fs';

const content = fs.readFileSync('App.tsx', 'utf8');

// I am just going to regex it using extremely generic chars.

const startMarker = '<div className="flex-1 overflow-y-auto pb-10 custom-scrollbar">';
const endMarker = '<div className="flex flex-col items-center justify-center h-full text-neutral-500 text-xs" style={{ fontSize: 0 }}>';

const startIdx = content.indexOf(startMarker);
const endIdx = content.indexOf(endMarker, startIdx);

if (startIdx !== -1 && endIdx !== -1) {
  const replacement = `${startMarker}\n              \n              {!activeElementData ? (\n                ${endMarker}`;
  const newContent = content.substring(0, startIdx) + replacement + content.substring(endIdx + endMarker.length);
  fs.writeFileSync('App.tsx', newContent);
}