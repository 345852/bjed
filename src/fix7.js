const fs = require('fs');
let code = fs.readFileSync('App.tsx', 'utf8');

// There are weird hidden characters in "性' : null}" that make regex or normal replace fail. Let's just substring.
const index = code.indexOf('请选择一个控件以查看属性');
if (index !== -1) {
  // We need to clean up around here.
}
