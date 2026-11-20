import {Point} from './Point.js'
export function Line(p1, p2) {
  if(p1 instanceof Point && p2 instanceof Point) {
    this.p1 = p1
    this.p2 = p2
  } else {
    console.log('Ingrese dos puntos válidos')
    this.p1 = new Point()
    this.p2 = new Point()
  }

  this.isParallel = function(l) {
    if(l instanceof Line) {
      if(this.p1.x === this.p2.x && l.p1.x === l.p2.x) {
        return true
      }
      if(this.p1.x === this.p2.x || l.p1.x === l.p2.x) {
        return false
      }
      let pendiente1 = (this.p2.y - this.p1.y) / (this.p2.x - this.p1.x)
      let pendiente2 = (l.p2.y - l.p1.y) / (l.p2.x - l.p1.x)
      return pendiente1 === pendiente2
    } else {
      console.log('Ingrese una línea válida')
      return false
    }
  }
}
