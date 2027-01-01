const fs = require("fs")
fs.unlink('temp.txt',(error)=>{
    if(error){
        console.log(error)
    }
})