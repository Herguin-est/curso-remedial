//
// First 10 multiples of 7
//

let f = 7
let n = 0
let m = 1

for(let k = 0; k < 10; k++) {
  m = f * (k + 1)
  n += 1
    console.log('Multiple ', n, '= ', m)
}