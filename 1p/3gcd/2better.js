//
// arrow ES6
//
let k=0

const gcd = (a,b) => {
  k++//counter
  if (a%b === 0){
    console.log(k,'steps')
    return b
  }
  else
    return gcd(b,a%b)
}

console.time('time complexity')
console.log('gdc = ', gcd(1, 6))//1
console.timeEnd('time complexity')
