import {Robot} from '../../../hacm/oo/Robot.js'

let r1 = new Robot('Eva01', 'Caminar')
let r2 = new Robot('Lancelot', 'Bailar')
let r3 = new Robot('Gurren Lagann', 'Programar')

console.log(r1.name)
r1.action()

console.log(r2.name)
r2.action()

console.log(r3.name)
r3.action()