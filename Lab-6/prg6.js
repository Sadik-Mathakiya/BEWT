const fs = require("fs")
fs.mkdir('my-data',(error)=>{
    if(error.code=='EEXIST'){
        console.log("Fodler Already exist")
        return;
    }
    console.log("folder created")
})