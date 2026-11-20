const object = {}

for (let i = 0; i < 10; i++) {
    let num = Math.floor(Math.random() * 100) + 1
    object[i+1] = num
}

console.log(object)