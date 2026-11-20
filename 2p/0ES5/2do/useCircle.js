import {Point} from './Point.js'
import {Circle} from './Circle.js'

let p1 = new Point(0, 0)
let p2 = new Point(3, 0)

let c1 = new Circle(p1, 2)
let c2 = new Circle(p2, 2)

console.log('¿Los círculos colisionaron?')
console.log(c1.collide(c2))