const fs = require('fs');
let code = fs.readFileSync('App.tsx', 'utf8');

// Use node to execute string replacement
code = code.substring(0, code.indexOf("{!activeElementData ? (") - 1) + 
       code.substring(code.indexOf("{!activeElementData ? (") + "{!activeElementData ? (".length);

fs.writeFileSync('App.tsx', code);
