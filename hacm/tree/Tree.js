class Node {
  constructor(value) {
    this.value = value;
    this.left = null;
    this.right = null;
  }
}

class Tree {
  constructor(n) {
    if (!(n instanceof Node)) {
      throw new Error("Debe recibir un nodo");
    }
    this.root = n;
  }
  add(n) {
    if (!(n instanceof Node)) {
      throw new Error("Debe agregar un nodo");
    }
    let cola = [this.root];
    while (cola.length > 0) {
      let actual = cola.shift();
      if (actual.left === null) {
        actual.left = n;
        return;
      } else {
        cola.push(actual.left);
      }
      if (actual.right === null) {
        actual.right = n;
        return;
      } else {
        cola.push(actual.right);
      }
    }
  }

  remove(n) {
    if (!(n instanceof Node)) return;
    let cola = [this.root];
    let encontrado = null;
    let ultimo = null;
    let padreUltimo = null;
    while (cola.length > 0) {
      let actual = cola.shift();
      if (actual.value === n.value) {
        encontrado = actual;
      }
      if (actual.left !== null) {
        padreUltimo = actual;
        ultimo = actual.left;
        cola.push(actual.left);
      }
      if (actual.right !== null) {
        padreUltimo = actual;
        ultimo = actual.right;
        cola.push(actual.right);
      }
    }
    if (encontrado === null) return;
    if (ultimo === null) {
      this.root = null;
      return;
    }

    encontrado.value = ultimo.value;
    if (padreUltimo.left === ultimo) {
      padreUltimo.left = null;
    } else {
      padreUltimo.right = null;
    }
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

  findValue(value) {
    let cola = [this.root];
    while (cola.length > 0) {
      let actual = cola.shift();
      if (actual.value === value) return actual;
      if (actual.left !== null) cola.push(actual.left);
      if (actual.right !== null) cola.push(actual.right);
    }
    return null;
  }

  max() {
    if (this.root === null) return null;
    let valores = this.preorder();
    return Math.max(...valores);
  }

  min() {
    if (this.root === null) return null;
    let valores = this.preorder();
    return Math.min(...valores);
  }
}

export { Node };
export default Tree;