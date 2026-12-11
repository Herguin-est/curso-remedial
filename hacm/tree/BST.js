class Node {
  constructor(value) {
    this.value = value;
    this.left = null;
    this.right = null;
  }
}

class BST {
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
    let actual = this.root;
    while (true) {
      if (n.value < actual.value) {
        if (actual.left === null) {
          actual.left = n;
          return;
        }
        actual = actual.left;
      } else if (n.value > actual.value) {
        if (actual.right === null) {
          actual.right = n;
          return;
        }
        actual = actual.right;
      } else {
        return;
      }
    }
  }

  remove(n) {
    if (!(n instanceof Node)) {
      throw new Error("Debe recibir un nodo");
    }
    function eliminar(actual, value) {
      if (actual === null) {
        return null;
      }
      if (value < actual.value) {
        actual.left = eliminar(actual.left, value);
      } else if (value > actual.value) {
        actual.right = eliminar(actual.right, value);
      } else {
        if (actual.left === null) {
          return actual.right;
        }
        if (actual.right === null) {
          return actual.left;
        }
        let sucesor = actual.right;
        while (sucesor.left !== null) {
          sucesor = sucesor.left;
        }
        actual.value = sucesor.value;
        actual.right = eliminar(actual.right, sucesor.value);
      }
      return actual;
    }
    this.root = eliminar(this.root, n.value);
  }

  preorder() {
    let resultado = [];
    function recorrer(nodo) {
      if (nodo !== null) {
        resultado.push(nodo.value);
        recorrer(nodo.left);
        recorrer(nodo.right);
      }
    }
    recorrer(this.root);
    return resultado;
  }

  inorder() {
    let resultado = [];
    function recorrer(nodo) {
      if (nodo !== null) {
        recorrer(nodo.left);
        resultado.push(nodo.value);
        recorrer(nodo.right);
      }
    }
    recorrer(this.root);
    return resultado;
  }

  posorder() {
    let resultado = [];
    function recorrer(nodo) {
      if (nodo !== null) {
        recorrer(nodo.left);
        recorrer(nodo.right);
        resultado.push(nodo.value);
      }
    }
    recorrer(this.root);
    return resultado;
  }
}

export { Node };
export default BST;