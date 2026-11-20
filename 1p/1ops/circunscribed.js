let a = 7
let b = 11
let c = 5

s = (1/2) * (a + b + c)
r = (a * b * c) / (4 * ((s * ((s - a) * (s - b) * (s - c))) ** (1/2)))
console.log(r)