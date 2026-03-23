const fs = require('fs');
let code = fs.readFileSync('App.tsx'); // read as buffer

let str = code.toString('utf8');
let idx = str.indexOf("请选择一个控件以查看属性");

if (idx !== -1) {
    let startIdx = str.lastIndexOf("{!activeElementData ? (", idx);
    let firstStartIdx = str.lastIndexOf("{!activeElementData ? (", startIdx - 1);
    
    if (firstStartIdx !== -1) {
        let before = str.slice(0, firstStartIdx);
        let after = str.slice(startIdx);
        fs.writeFileSync('App.tsx', before + after);
    }
}