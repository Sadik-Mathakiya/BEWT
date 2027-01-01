const fs = require("fs")
fs.writeFile("output.txt","Hello from darshan university",(error)=>{
    if(error){
        console.log(error)
        return;
    }
    console.log('file succesfuly writed')
})