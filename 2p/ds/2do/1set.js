const conjunto = new Set()

for (let i = 0; i < 10; i++) {
    let num = Math.floor(Math.random() * 100) + 1
    conjunto.add(num)
}

console.log(conjunto)