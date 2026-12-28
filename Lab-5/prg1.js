const child_process = require('child_process')

child_process.exec('node -v',(err,stdout,stderr)=>{
    if(err){
        console.log("Error :",err.message)
        return;
    }
    if(stderr){
        console.log("Std Error :",stderr.message)
    }
    console.log(stdout)
})