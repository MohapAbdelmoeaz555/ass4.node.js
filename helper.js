const fs=require("node:fs")
const path=require("node:path")


const filepath=path.resolve("./user.json")

let readdata=()=>
{
    return JSON.parse(fs.readFileSync(filepath,{encoding:"utf-8"}))
}
let writedata=(data)=>
{
    fs.writeFileSync(filepath,JSON.stringify(data))
}
module.exports={
    readdata,
    writedata
}