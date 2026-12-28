const child_process = require('child_process')
const child = child_process.spawn('cmd',['/c','dir'])
child.stdout.on('data',(data)=>{
    console.log("Data : ",data.toString())
})

child.stderr.on('data',(data)=>{
    console.log("Error : ",data.toString())
})

child.on('close',(data)=>{
    console.log("Data : ",data.toString())
})