const fs = require("fs")
fs.readdir('../Lab-6',(error,file)=>{
    if(error){
        console.log(error)
    }
     console.log(file)
     for (const i in file) {
        console.log(file[i])    
     }
})