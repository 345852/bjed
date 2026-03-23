import fs from 'node:fs';

let content = fs.readFileSync('App.tsx', 'utf8');

// There is a line `              {!activeElementData ? (` at 2163
// There is a line `                {/*性' : null}` at 2164
// There is a line `                */}` at 2165

// Let's just find "性' : null}" and replace that section.

const index = content.indexOf("性' : null}");
if (index !== -1) {
  const lines = content.split('\n');
  let lineIdx = -1;
  for(let i=0; i<lines.length; i++) {
    if(lines[i].includes("性' : null}")) {
      lineIdx = i;
      break;
    }
  }
  
  if (lineIdx !== -1) {
    // lineIdx is the comment line. lineIdx - 1 is the bad conditional. lineIdx + 1 is the closing comment.
    lines.splice(lineIdx - 1, 3);
    fs.writeFileSync('App.tsx', lines.join('\n'));
    console.log('Fixed using array index exact match!');
  }
}
