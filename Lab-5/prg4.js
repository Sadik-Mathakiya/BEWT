const {URL} = require('url')
const myurl=new URL('https://tinyurl.com:7070/BEWT-Lab?id=122&name=sadik')

console.log("Protocol : ",myurl.protocol)
console.log("Hostname : ",myurl.hostname)
console.log("Port : ",myurl.port)
console.log("Pathname : ",myurl.pathname)
console.log("Id : ",myurl.searchParams.get('id'))
console.log("Name : ",myurl.searchParams.get('name'))
