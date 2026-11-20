function random(num) {
  let n = [];
  for (let i = 0; i < num; i++) {
      n[i] = Math.floor(Math.random() * num) + 1;
  }
  return n;
}

function swap(num, pos1, pos2) {
  let aux = num[pos1];
  num[pos1] = num[pos2];
  num[pos2] = aux;
}

function selectionSort(num) {
  let steps = 0;
  let n = num.length;

  for (let i = 0; i < n - 1; i++) {
      let indexMin = i;
      for (let j = i; j < n; j++) {
          steps++;
          if (num[indexMin] > num[j]) {
              indexMin = j;
          }
      }
      if (i != indexMin) {
          swap(num, i, indexMin);
          steps = steps + 3;
      }
  }
  return steps;
}

function range(num, lim) {
  for (let i = 0; i < num.length; i++) {
      if (num[i] < 1 || num[i] > lim) {
          return false;
      }
  }
  return true;
}

function order(num) {
  for (let i = 0; i < num.length - 1; i++) {
      if (num[i] > num[i + 1]) {
          return false;
      }
  }
  return true;
}

let num = random(1000000);

console.log("Rango:", range(num, 1000000));

let start = performance.now();
let steps = selectionSort(num);
let end = performance.now();

console.log("Tiempo:", end - start, "ms");
console.log("Pasos:", steps);
console.log("Ordenado:", order(num));function random(num) {
  let n = [];
  for (let i = 0; i < num; i++) {
      n[i] = Math.floor(Math.random() * num) + 1;
  }
  return n;
}

function swap(num, pos1, pos2) {
  let aux = num[pos1];
  num[pos1] = num[pos2];
  num[pos2] = aux;
}

function selectionSort(num) {
  let steps = 0;
  let n = num.length;

  for (let i = 0; i < n - 1; i++) {
      let indexMin = i;
      for (let j = i; j < n; j++) {
          steps++;
          if (num[indexMin] > num[j]) {
              indexMin = j;
          }
      }
      if (i != indexMin) {
          swap(num, i, indexMin);
          steps = steps + 3;
      }
  }
  return steps;
}

function range(num, lim) {
  for (let i = 0; i < num.length; i++) {
      if (num[i] < 1 || num[i] > lim) {
          return false;
      }
  }
  return true;
}

function order(num) {
  for (let i = 0; i < num.length - 1; i++) {
      if (num[i] > num[i + 1]) {
          return false;
      }
  }
  return true;
}

let num = random(1000000);

console.log("Rango:", range(num, 1000000));

let start = performance.now();
let steps = selectionSort(num);
let end = performance.now();

console.log("Tiempo:", end - start, "ms");
console.log("Pasos:", steps);
console.log("Ordenado:", order(num));