const fs = require("fs")
if(fs.existsSync('backup1.txt')){
    console.log("file exist")
}
else{
    console.log("file does not exist")
}
