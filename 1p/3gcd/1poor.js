//
// gcd - greatest common divisor
// also known as Euclid's algorithm
// 300 BC
// https://ideone.com/00FoC9
//

function gcd(a, b) {
  let u = a
  let v = b
  let r = 0
  let k = 0
  while (u > 0) {
    if (u < v) {
      r = u
      u = v
      v = r
    }
    k++
    u -= v
  }
  console.log('it took', k, 'steps')
  return v
}

console.time('it took')
console.log('gcd = ', gcd(1,31442524))
console.timeEnd('it took')
