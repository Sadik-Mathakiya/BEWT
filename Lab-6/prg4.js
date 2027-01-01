const fs = require("fs")
fs.appendFile('output.txt','Darshan university',(error)=>{
    if(error){
        console.log(error)
    }
})