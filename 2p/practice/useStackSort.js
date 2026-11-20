// IMPLEMENTACION DE LA PILA
function Stack() {
    this.pila = [];
    this.top = 0;
    this.push = push;
    this.pop = pop;
    this.peek = peek;
    this.clear = clear;
    this.length = length;
}

function push(element) {
    this.pila[this.top++] = element;
}
function pop() {
    if (this.top === 0) {
        return undefined;
    }
    return this.pila[--this.top];
}
function peek() {
    if (this.top === 0) {
        return undefined;
    }
    return this.pila[this.top - 1];
}
function clear() {
    this.top = 0;
}
function length() {
    return this.top;
}

// CONFIGURACION DE VALORES
var N = 10000;
var MIN = -10000;
var MAX = 10000;
var CORRIDAS = 3;

// GENERAR NUMEROS ALEATORIOS
function generarNumeros(n, minimo, maximo) {
    var numeros = [];
    var i;
    for (i = 0; i < n; i++) {
        numeros.push(Math.floor(Math.random() * (maximo - minimo + 1)) + minimo);
    }
    return numeros;
}

// ORDENAMIENTO CON PILAS
function ordenarConPilas(numeros) {
    var entrada = new Stack();
    var auxiliar = new Stack();
    var resultado = [];
    var pasos = 0;
    var temporal;
    var i;
    
    for (i = 0; i < numeros.length; i++) {
        entrada.push(numeros[i]);
        pasos++;
    }
    
    while (entrada.length() > 0) {
        temporal = entrada.pop();
        pasos++;
        while (auxiliar.length() > 0) {
            pasos++;
            if (auxiliar.peek() > temporal) {
                entrada.push(auxiliar.pop());
                pasos += 2;
            } else {
                break;
            }
        }
        auxiliar.push(temporal);
        pasos++;
    }
    
    for (i = numeros.length - 1; i >= 0; i--) {
        resultado[i] = auxiliar.pop();
        pasos++;
    }

    return {
        numeros: resultado,
        pasos: pasos
    };
}

// CALCULAR MINIMO, MAXIMO Y PROMEDIO
function estadisticasNumeros(numeros) {
    var minimo = numeros[0];
    var maximo = numeros[0];
    var suma = 0;
    var i;
    for (i = 0; i < numeros.length; i++) {
        if (numeros[i] < minimo) {
            minimo = numeros[i];
        }
        if (numeros[i] > maximo) {
            maximo = numeros[i];
        }
        suma += numeros[i];
    }
    return {
        minimo: minimo,
        maximo: maximo,
        promedio: suma / numeros.length
    };
}

// EJECUTAR LAS TRES CORRIDAS
function ejecutarPractica() {
    var corrida;
    var numeros;
    var resultado;
    var stats;

    console.log("ORDENAMIENTO CON PILAS");
    console.log("Elementos: " + N);

    for (corrida = 1; corrida <= CORRIDAS; corrida++) {
        console.log("");
        console.log("=== CORRIDA " + corrida + " ===");
        numeros = generarNumeros(N, MIN, MAX);
        stats = estadisticasNumeros(numeros);
        console.time("Tiempo de ejecucion");
        resultado = ordenarConPilas(numeros);
        console.timeEnd("Tiempo de ejecucion");
        console.log("Cantidad de elementos: " + numeros.length);
        console.log("Minimo: " + stats.minimo);
        console.log("Maximo: " + stats.maximo);
        console.log("Promedio: " + stats.promedio.toFixed(2));
        console.log("Pasos: " + resultado.pasos);
        console.log("Ordenado correctamente: " +
            estaOrdenado(resultado.numeros));
    }
}

function estaOrdenado(numeros) {
    var i;
    for (i = 1; i < numeros.length; i++) {
        if (numeros[i - 1] > numeros[i]) {
            return false;
        }
    }
    return true;
}

ejecutarPractica();