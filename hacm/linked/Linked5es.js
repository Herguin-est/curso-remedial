function Node(value) {
  this.value = value;
  this.next = null;
}

function Linked(n) {
  this.head = n || null;
  this.tail = n || null;
  this.size = n ? 1 : 0;
  this.append = append;
  this.prepend = prepend;
  this.traverse = traverse;
}

function append(n) {
  let nuevo = new Node(n);
  if (this.head === null) {
    this.head = nuevo;
    this.tail = nuevo;
  } else {
    this.tail.next = nuevo;
    this.tail = nuevo;
  }
  this.size++;
}

function prepend(n) {
  let nuevo = new Node(n);
  if (this.head === null) {
    this.head = nuevo;
    this.tail = nuevo;
  } else {
    nuevo.next = this.head;
    this.head = nuevo;
  }
  this.size++;
}

function traverse() {
  let actual = this.head;
  let resultado = [];
  while (actual !== null) {
    resultado.push(actual.value);
    actual = actual.next;
  }
  return resultado;
}

export default Linked;

// Pruebas de Linked

let lista = new Linked();

lista.append(10);
lista.append(20);
lista.append(30);

console.log("Lista original:");
console.log(lista.traverse());

lista.prepend(5);

console.log("Después de prepend:");
console.log(lista.traverse());

lista.append(40);

console.log("Después de append:");
console.log(lista.traverse());

console.log("Head:", lista.head.value);
console.log("Tail:", lista.tail.value);
console.log("Size:", lista.size);