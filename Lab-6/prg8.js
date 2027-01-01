const fs =require('fs')
fs.copyFile("info.txt","backup.txt",(error)=>{
    if(error){
        console.log(error)
        return;
    }
    console.log("file copied sucesfulyy")
})