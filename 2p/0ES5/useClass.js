import {Class} from '../../mggo/oo/Class.js'

let c = new Class()
console.log(c.name)
c.walk()

c.setName('mggo')
console.log(c.name)