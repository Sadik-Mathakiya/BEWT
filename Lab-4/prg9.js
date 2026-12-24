const os = require('os')
const upTimeS = os.uptime()
const upTimeH =upTimeS/3600

console.log("Uptime In Second : ",upTimeS)
console.log("Uptime In Hour : ",upTimeH)