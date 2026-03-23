const fs = require('fs');
let code = fs.readFileSync('App.tsx', 'utf8');

// There are actually multiple characters there! "性' : null}" Let's just find "性' : null}" and delete the lines based on its exact index.
const splitCode = code.split('\n');

for (let i = 0; i < splitCode.length; i++) {
  if (splitCode[i].indexOf("性' : null}") !== -1) {
    console.log("Found at line index", i);
    // Let's remove this line and the lines around it.
    // The previous line is `              {!activeElementData ? (`
    // The next line is `                */}`
    // The next next line is `              {!activeElementData ? (`
    splitCode.splice(i - 1, 4);
    break;
  }
}

fs.writeFileSync('App.tsx', splitCode.join('\n'));
