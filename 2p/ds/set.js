frutas.add("Manzana");
frutas.add("Pera");
frutas.add("Uva");
frutas.add("Manzana"); // No se agrega porque ya existe

console.log("Frutas:", frutas);

console.log("¿Tiene Pera?", frutas.has("Pera"));

frutas.delete("Uva");

console.log("Lista de frutas:");
for (let fruta of frutas) 

console.log("Tamaño:", frutas.size);