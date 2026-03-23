const fs = require('fs');
let code = fs.readFileSync('App.tsx', 'utf8');

// Use node to execute string replacement
code = code.replace("              {!activeElementData ? (\n                {/*性' : null}\n                */}\n              {!activeElementData ? (", "              {!activeElementData ? (");

fs.writeFileSync('App.tsx', code);
