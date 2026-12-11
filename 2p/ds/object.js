let videojuego = {
  nombre: "Minecraft",
  genero: "Sandbox",
  precio: 500,
  disponible: true
};

console.log("Nombre:", videojuego.nombre);
console.log("Género:", videojuego.genero);

videojuego.plataforma = "PC";

videojuego.precio = 450;

delete videojuego.disponible;

console.log("Datos del videojuego:");
for (let clave in videojuego) {
  console.log(clave + ":", videojuego[clave]);
}
