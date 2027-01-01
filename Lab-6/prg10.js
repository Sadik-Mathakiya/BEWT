const fs = require("fs")
fs.watch('backup.txt',()=>{
    console.log("File changed....")
})