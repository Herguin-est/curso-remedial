export function Point(x = 0, y = 0) {
  if(typeof(x) === 'number' && typeof(y) === 'number') {
    this.x = x
    this.y = y
  } else {
    this.x = 0
    this.y = 0
  }
  this.distance = function(P) {
    if (P instanceof Point){
      let dis = (((P.x - this.x) ** 2) + ((P.y - this.y) ** 2)) ** (1/2)
      return dis
    } else {
      console.log('Ingrese un número')
    }
  }
}