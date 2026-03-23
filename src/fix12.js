const fs = require('fs');
let code = fs.readFileSync('App.tsx', 'utf8');

const strToReplace = `              {!activeElementData ? (
                {/*性' : null}
                */}
              {!activeElementData ? (`;

const replaceWith = `              {!activeElementData ? (`;

code = code.replace(strToReplace, replaceWith);
fs.writeFileSync('App.tsx', code);
