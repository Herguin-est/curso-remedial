// https://edabit.com/challenge/EcEN8FnruPEj6x5k4

function josephus(n, i) {
  let survivor = 0;
  for (let k = 1; k <= n; k++) {
    survivor = (survivor + i) % k;
  }
  return survivor + 1;
}