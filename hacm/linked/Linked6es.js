class Node {
  constructor(value) {
    this.value = value;
    this.next = null;
  }
}

class Linked {
  constructor(o) {
    this.head = null;
    this.tail = null;
    this.size = 0;
    if (o !== undefined) {
      this.append(o);
    }
  }

  prepend(o) {
    let nuevo = new Node(o);
    if (this.head === null) {
      this.head = nuevo;
      this.tail = nuevo;
    } else {
      nuevo.next = this.head;
      this.head = nuevo;
    }
    this.size++;
  }

  append(o) {
    let nuevo = new Node(o);
    if (this.head === null) {
      this.head = nuevo;
      this.tail = nuevo;
    } else {
      this.tail.next = nuevo;
      this.tail = nuevo;
    }
    this.size++;
  }

  insertAt(o, p) {
    if (p < 0 || p > this.size) return false;
    if (p === 0) {
      this.prepend(o);
      return true;
    }
    if (p === this.size) {
      this.append(o);
      return true;
    }
    let nuevo = new Node(o);
    let actual = this.head;
    for (let i = 0; i < p - 1; i++) {
      actual = actual.next;
    }
    nuevo.next = actual.next;
    actual.next = nuevo;
    this.size++;
    return true;
  }

  setHead(o) {
    if (this.head === null) return false;
    this.head.value = o;
    return true;
  }
  
  setTail(o) {
    if (this.tail === null) return false;
    this.tail.value = o;
    return true;
  }

  setAt(o, p) {
    if (p < 0 || p >= this.size) return false;
    let actual = this.head;
    for (let i = 0; i < p; i++) {
      actual = actual.next;
    }
    actual.value = o;
    return true;
  }

  rm(o) {
    let actual = this.head;
    let anterior = null;
    while (actual !== null) {
      if (actual.value === o) {
        if (anterior === null) {
          return this.rmHead();
        }
        anterior.next = actual.next;
        if (actual === this.tail) {
          this.tail = anterior;
        }
        this.size--;
        return true;
      }
      anterior = actual;
      actual = actual.next;
    }
    return false;
  }

  rmHead() {
    if (this.head === null) return null;
    let eliminado = this.head.value;
    this.head = this.head.next;
    this.size--;
    if (this.head === null) {
      this.tail = null;
    }
    return eliminado;
  }

  rmTail() {
    if (this.tail === null) return null;
    let eliminado = this.tail.value;
    if (this.head === this.tail) {
      this.head = null;
      this.tail = null;
    } else {
      let actual = this.head;
      while (actual.next !== this.tail) {
        actual = actual.next;
      }
      actual.next = null;
      this.tail = actual;
    }
    this.size--;
    return eliminado;
  }

  rmAt(p) {
    if (p < 0 || p >= this.size) return null;
    if (p === 0) return this.rmHead();
    if (p === this.size - 1) return this.rmTail();
    let actual = this.head;
    for (let i = 0; i < p - 1; i++) {
      actual = actual.next;
    }
    let eliminado = actual.next.value;
    actual.next = actual.next.next;
    this.size--;
    return eliminado;
  }

  traverse() {
    let actual = this.head;
    let resultado = [];
    while (actual !== null) {
      resultado.push(actual.value);
      actual = actual.next;
    }
    return resultado;
  }
}

export default Linked;


// Pruebas de Linked ES6

let lista = new Linked(10);

lista.append(20);
lista.append(30);
lista.prepend(5);

console.log("Lista inicial:");
console.log(lista.traverse());

// Insertar
lista.insertAt(15, 2);
console.log("Después de insertAt:");
console.log(lista.traverse());

// Modificar
lista.setHead(1);
lista.setTail(40);
lista.setAt(25, 2);

console.log("Después de modificar:");
console.log(lista.traverse());

// Eliminar por valor
lista.rm(15);
console.log("Después de rm:");
console.log(lista.traverse());

// Eliminar por posición
lista.rmAt(1);
console.log("Después de rmAt:");
console.log(lista.traverse());

// Eliminar extremos
lista.rmHead();
lista.rmTail();

console.log("Después de eliminar extremos:");
console.log(lista.traverse());

console.log("Head:", lista.head.value);
console.log("Tail:", lista.tail.value);
console.log("Size:", lista.size);