import Matrix from "../../hacm/matrix/Matrix.js";

let M = new Matrix(2, 3);
let G = new Matrix(5, 5);
let P = new Matrix([[1, 0], [1, 1]]);

console.log("¿G es cuadrada?", G.isSquare());
console.log("¿M es cuadrada?", M.isSquare());
console.log("¿P es cuadrada?", P.isSquare());

console.log("¿G es simétrica?", G.isSymmetric());
console.log("¿M es simétrica?", M.isSymmetric());
console.log("¿P es simétrica?", P.isSymmetric());

M.ones();
console.log("Matriz M con unos:");
console.log(M.m);

let T = M.transpose();
console.log("Matriz transpuesta de M:");
console.log(T.m);

let A = new Matrix(3, 3);
console.log("Matriz de ceros:");
console.log(A.m);

A.random();
console.log("Matriz aleatoria:");
console.log(A.m);