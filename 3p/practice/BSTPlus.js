class Node {
  constructor(value) {
    this.value = value;
    this.left = null;
    this.right = null;
  }
}

class BSTPlus {
  constructor() {
    this.root = null;
    this.size = 0;
    this.steps = 0;
  }

  add(n) {
    if (!(n instanceof Node)) {
      throw new Error("Debe agregar un nodo");
    }
    if (this.root === null) {
      this.root = n;
      this.size++;
      return true;
    }
    let actual = this.root;
    while (true) {
      this.steps++;
      if (n.value < actual.value) {
        if (actual.left === null) {
          actual.left = n;
          this.size++;
          return true;
        }
        actual = actual.left;
      } else if (n.value > actual.value) {
        if (actual.right === null) {
          actual.right = n;
          this.size++;
          return true;
        }
        actual = actual.right;
      } else {
        return false;
      }
    }
  }

  find(value) {
    let actual = this.root;
    while (actual !== null) {
      if (value === actual.value) {
        return actual;
      }
      if (value < actual.value) {
        actual = actual.left;
      } else {
        actual = actual.right;
      }
    }
    return null;
  }

  min() {
    if (this.root === null) return null;
    let actual = this.root;
    while (actual.left !== null) {
      actual = actual.left;
    }
    return actual.value;
  }
  
  max() {
    if (this.root === null) return null;
    let actual = this.root;
    while (actual.right !== null) {
      actual = actual.right;
    }
    return actual.value;
  }

  average() {
    if (this.root === null) return null;
    let pila = [this.root];
    let suma = 0;
    let cantidad = 0;
    while (pila.length > 0) {
      let actual = pila.pop();
      suma += actual.value;
      cantidad++;
      if (actual.left !== null) {
        pila.push(actual.left);
      }
      if (actual.right !== null) {
        pila.push(actual.right);
      }
    }
    return suma / cantidad;
  }

  preorder() {
    let resultado = [];
    function recorrer(n) {
      if (n !== null) {
        resultado.push(n.value);
        recorrer(n.left);
        recorrer(n.right);
      }
    }
    recorrer(this.root);
    return resultado;
  }

  inorder() {
    let resultado = [];
    function recorrer(n) {
      if (n !== null) {
        recorrer(n.left);
        resultado.push(n.value);
        recorrer(n.right);
      }
    }
    recorrer(this.root);
    return resultado;
  }

  posorder() {
    let resultado = [];
    function recorrer(n) {
      if (n !== null) {
        recorrer(n.left);
        recorrer(n.right);
        resultado.push(n.value);
      }
    }
    recorrer(this.root);
    return resultado;
  }

  depth() {
    if (this.root === null) return 0;
    let pila = [[this.root, 1]];
    let profundidad = 0;
    while (pila.length > 0) {
      let [actual, nivel] = pila.pop();
      if (nivel > profundidad) {
        profundidad = nivel;
      }
      if (actual.left !== null) {
        pila.push([actual.left, nivel + 1]);
      }
      if (actual.right !== null) {
        pila.push([actual.right, nivel + 1]);
      }
    }
    return profundidad;
  }

  getSize() {
    return this.size;
  }

  resetSteps() {
    this.steps = 0;
  }
}

export {Node};
export default BSTPlus;