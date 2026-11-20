const map = new Map()

for (let i = 0; i < 10; i++) {
    let num = Math.floor(Math.random() * 100) + 1
    map.set(i+1, num)
}

console.log(map)