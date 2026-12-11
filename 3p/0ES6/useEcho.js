import {Echo} from "../../hacm/oo/Echo6ES.js";

let echo1 = new Echo(5);

let echo2 = new Echo(10);

let echo3 = new Echo();

console.log("Valor inicial echo1:", echo1.v);
console.log("Valor inicial echo2:", echo2.v);
console.log("Valor inicial echo3:", echo3.v);

echo1.plus();
echo1.plus();

echo2.plus();

echo3.plus();
echo3.plus();
echo3.plus();

console.log("Valor final echo1:", echo1.v);
console.log("Valor final echo2:", echo2.v);
console.log("Valor final echo3:", echo3.v);