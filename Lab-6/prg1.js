const { error } = require("console")
const fs = require("fs")

fs.readFile('./data.txt',(error,data)=>{
    if(error){
        console.log("Error in reading file :",error)
    }
    else{
        console.log("Data : ",data.toString())
    }
})