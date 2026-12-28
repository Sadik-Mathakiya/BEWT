const {URL} = require('url')
const myurl=new URL('https://tinyurl.com:7070')
myurl.port=7070
myurl.pathname='BEWT-LAB'
myurl.searchParams.append('id','122')
myurl.searchParams.append('name','sadik')
console.log(myurl.href)