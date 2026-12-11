import Fraction from "../../../hacm/oo/Fraction.js";

let f1 = new Fraction(2, 4);
let f2 = new Fraction(3, 5);

console.log("Fracción 1:", f1.n + "/" + f1.d);
console.log("Fracción 2:", f2.n + "/" + f2.d);

let suma = f1.sum(f2);
console.log("Suma:", suma.n + "/" + suma.d);

let resta = f1.subt(f2);
console.log("Resta:", resta.n + "/" + resta.d);

let multiplicacion = f1.mul(f2);
console.log("Multiplicación:", multiplicacion.n + "/" + multiplicacion.d);

let division = f1.div(f2);
console.log("División:", division.n + "/" + division.d);

let copia = f1.clone();
console.log("Fracción original:", f1.n + "/" + f1.d);
console.log("Fracción clonada:", copia.n + "/" + copia.d);