let a = [-2, 2, 3, -9, 9]
let m = a[0]

for(let k = 0; k < a.length; k++)
  if (m < a[k])
    m = a[k]
console.log(m)