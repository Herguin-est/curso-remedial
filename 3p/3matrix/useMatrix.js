//
// import Matrix
// demonstrate Matrix class methods
//

let M = new Matrix(2,3)
let G = new Matrix(5,5)
let P = new Matrix([[1,0],[1,1]])
// G.graph()

console.log(G.isSquare())
console.log(M.isSquare())
console.log(G.isSymmetric())
console.log(M.isSymmetric())