const console = require('console')
const os = require('os')
const cpuS = os.cpus()
console.log("Total Cores:", cpuS.length);
cpuS.forEach ((cpuS,index)=>{
    console.log(`Core ${index+1} Model: ${cpuS.model} Speed:${cpuS.speed}`)
    
})

console.log("Network Interface:",os.networkInterfaces())