const path = require('path')
let inputPath1 = "c://users/arjun";
let inputPath2 = "/users/arjun";
let inputPath3 = "users/arjun";
function checkabsolutePath(Path){
    if(path.isAbsolute(Path)){
        console.log(`"${Path}" is Absolute`)
    }else{
         console.log(`"${Path}" is relative`)
    }
}
checkabsolutePath(inputPath1)
checkabsolutePath(inputPath2)
checkabsolutePath(inputPath3)