import fs from 'node:fs';
let code = fs.readFileSync('App.tsx', 'utf8');

const targetStr = `              {!activeElementData ? (
                {/*\xEF\xBF\xBD\xEF\xBF\xBD性' : null}
                */}
              {!activeElementData ? (`;
              
if (code.includes(targetStr)) {
  console.log("Found");
  code = code.replace(targetStr, `              {!activeElementData ? (`);
  fs.writeFileSync('App.tsx', code);
} else {
  // Let's print out what is actually there
  console.log(code.substring(code.indexOf('              {!activeElementData ? ('), code.indexOf('              {!activeElementData ? (') + 200));
}