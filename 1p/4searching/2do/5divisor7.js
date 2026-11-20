//
// Divisor of 7
//

let f = 7
let n = 0
let d = 1

for(let k = 0; k < f; k++) {
  if (f % k == 0) {
    d = f / k
    n += 1
      console.log('Divisor ', n, '= ', d)
  }
}
console.log('Divisor ', n + 1, '= ', 1)