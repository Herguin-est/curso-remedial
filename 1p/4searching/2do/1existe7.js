let a = [5, 4, 3, 1, 7]
let n = 0
let f = 7

for(let k = 0; k < a.length; k++) {
  if (f == a[k])
    n += 1
}
if (n >= 1){
  console.log('Exists: Yes')
} else {
  console.log('Exists: No')
}
  