const EventEmiter = require('events')
const emt = new EventEmiter()
emt.on('greet',(name='sadik')=>{
    console.log(`hello ${name}`)
})
emt.emit('greet')
emt.emit('greet','mathakiya')