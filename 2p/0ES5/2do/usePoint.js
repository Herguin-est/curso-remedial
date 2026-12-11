import {Point} from '../../../hacm/geometry/Point.js'

let p1 = new Point(3,2)
let o = new Point()

console.log('De origen a punto 1:')
console.log(o.distance(p1))
console.log('De punto 1 a origen:')
console.log(p1.distance(o))