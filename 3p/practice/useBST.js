import BSTPlus, {Node} from "./BSTPlus.js";
import {performance} from "node:perf_hooks";

function generarNumeros(n) {
  let numeros = new Set();
  while (numeros.size < n) {
    let numero = Math.floor(Math.random() * (n * 10 + 1));
    numeros.add(numero);
  }
  return Array.from(numeros);
}

function mezclar(numeros) {
  for (let i = numeros.length - 1; i > 0; i--) {
    let j = Math.floor(Math.random() * (i + 1));
    [numeros[i], numeros[j]] =
      [numeros[j], numeros[i]];
  }
  return numeros;
}

function ejecutarPrueba(n) {
  let numeros = generarNumeros(n);
  numeros.sort((a, b) => a - b);
  let medio = Math.floor(n / 2);
  let mediana = numeros[medio];
  let restantes = [];
  for (let i = 0; i < numeros.length; i++) {
    if (i !== medio) {
      restantes.push(numeros[i]);
    }
  }
  mezclar(restantes);
  let arbol = new BSTPlus();
  let inicio = performance.now();
  arbol.add(new Node(mediana));
  for (let numero of restantes) {
    arbol.add(new Node(numero));
  }
  let fin = performance.now();
  return {
    elementos: n,
    tiempo: fin - inicio,
    pasos: arbol.steps,
    minimo: arbol.min(),
    maximo: arbol.max(),
    promedio: arbol.average(),
    profundidad: arbol.depth(),
    tamaño: arbol.getSize()
  };
}

function ejecutarCorridas(n) {
  let resultados = [];
  for (let i = 0; i < 3; i++) {
    let resultado = ejecutarPrueba(n);
    resultado.corrida = i + 1;
    resultados.push(resultado);
  }
  return resultados;
}

function estadisticas(resultados) {
  let tiempos = resultados.map(r => r.tiempo);
  let pasos = resultados.map(r => r.pasos);
  return {
    tiempoPromedio:
      tiempos.reduce((a, b) => a + b, 0) / tiempos.length,
    tiempoMaximo: Math.max(...tiempos),
    tiempoMinimo: Math.min(...tiempos),
    pasosPromedio:
      pasos.reduce((a, b) => a + b, 0) / pasos.length,
    pasosMaximos: Math.max(...pasos),
    pasosMinimos: Math.min(...pasos)
  };
}

let cantidades = [1e4, 1e5, 1e6];
for (let n of cantidades) {
console.log("\n==================================");
  console.log("ELEMENTOS:", n);
console.log("==================================");
  let resultados = ejecutarCorridas(n);
  console.table(resultados);
  console.log("ESTADISTICAS:");
  console.table(estadisticas(resultados));
}