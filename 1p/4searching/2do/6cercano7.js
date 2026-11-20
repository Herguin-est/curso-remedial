//
//
//

let a = [7, 5, 4, 7, 1, 9]
let f = 8
let b = 0
let n = []
let x
let c = 0

for(let k = 0; k < a.length; k++) {
  b = f - a[k]
  n[k] = Math.abs(b)
}

x = n[0]
c = a[0]

for(let j = 0; j < n.length; j++)
  if (x > n[j]){
    x = n[j]
    c = a[j]
  }
console.log('El número más cercano a ', f, 'es = ', c)//
//
//

let a = [7, 5, 4, 7, 1, 9]
let f = 8
let b = 0
let n = []
let x
let c = 0

for(let k = 0; k < a.length; k++) {
  b = f - a[k]
  n[k] = Math.abs(b)
}

x = n[0]
c = a[0]

for(let j = 0; j < n.length; j++)
  if (x > n[j]){
    x = n[j]
    c = a[j]
  }
console.log('El número más cercano a ', f, 'es = ', c)