import { readFileSync, writeFileSync } from 'fs';

const content = readFileSync('App.tsx', 'utf8');
const searchString = `请选择一个控件以查看属性`;

const sIdx = content.indexOf(searchString);

if (sIdx !== -1) {
  // We want to delete 2163 to 2165. Let's do it character by character.
  // Look backwards for "{!activeElementData ? ("
  let firstTernary = content.lastIndexOf("{!activeElementData ? (", sIdx);
  let previousTernary = content.lastIndexOf("{!activeElementData ? (", firstTernary - 1);
  
  if (firstTernary !== -1 && previousTernary !== -1) {
    let before = content.slice(0, previousTernary);
    let after = content.slice(firstTernary);
    
    writeFileSync('App.tsx', before + after);
  }
}