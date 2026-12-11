function countdown(number) {
  console.log(number);

  if (number === 0) {
    return; // Caso base
  } else {
    countdown(number - 1); // Llamada recursiva
  }
}

countdown(5);