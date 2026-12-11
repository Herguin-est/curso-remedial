
let estudiantes = new Map();

estudiantes.set(1, "Carlos");
estudiantes.set(2, "Ana");
estudiantes.set(3, "Luis");

console.log("Estudiante 2:", estudiantes.get(2));

console.log("¿Existe la clave 1?", estudiantes.has(1));

estudiantes.set(2, "Andrea");

estudiantes.delete(3);

console.log("Lista de estudiantes:");
for (let [clave, valor] of estudiantes) {
  console.log(clave, valor);
}

console.log("Tamaño:", estudiantes.size);
