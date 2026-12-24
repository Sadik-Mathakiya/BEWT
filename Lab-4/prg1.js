const path = require('path')
const filePath=__filename
console.log("directory name:",path.dirname(filePath))
console.log("base name:",path.basename(filePath))
console.log("extension name:",path.extname(filePath))
console.log("full path:",filePath)