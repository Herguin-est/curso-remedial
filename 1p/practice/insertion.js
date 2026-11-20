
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

function insertionSort(num) {
    let steps = 0;
    let n = num.length;

    for (let i = 1; i < n; i++) {
        let j = i;
        let temp = num[i];

        while (j > 0 && num[j - 1] > temp) {
            steps++;
            num[j] = num[j - 1];
            j--;
        }
        num[j] = temp;
        steps++;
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
let steps = insertionSort(num);
let end = performance.now();

console.log("Tiempo:", end - start, "ms");
console.log("Pasos:", steps);
console.log("Ordenado:", order(num));