import {Point} from './Point.js'
import {Line} from './Line.js'

let p1 = new Point(1, 2)
let p2 = new Point(3, 6)

let p3 = new Point(2, 1)
let p4 = new Point(4, 5)

let l1 = new Line(p1, p2)
let l2 = new Line(p3, p4)

console.log('¿Las líneas son paralelas?')
console.log(l1.isParallel(l2))