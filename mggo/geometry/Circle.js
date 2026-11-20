import {Point} from './Point.js'
export function Circle(p, r) {

  if(p instanceof Point && typeof(r) === 'number' && r > 0) {
    this.p = p
    this.r = r
  } else {
    console.log('Ingrese un punto y un radio válidos')
    this.p = new Point()
    this.r = 0
  }

  this.collide = function(c) {
    if(c instanceof Circle) {
      let distancia = this.p.distance(c.p)
      return distancia <= this.r + c.r
    } else {
      console.log('Ingrese un círculo válido')
      return false
    }
  }
}
