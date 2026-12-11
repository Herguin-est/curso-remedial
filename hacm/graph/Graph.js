import Matrix from "../matrix/Matrix.js";
export default class Graph {
  constructor() {
    this.weighted = new Matrix([
      [0, 2, 0, 0, 8],
      [9, 0, 1, 1, 5],
      [0, 1, 0, 6, 0],
      [0, 1, 4, 0, 6],
      [7, 2, 0, 3, 0]
    ]);
    this.undirected = new Matrix([
      [0, 1, 0, 0, 1],
      [1, 0, 1, 1, 1],
      [0, 1, 0, 1, 0],
      [0, 1, 1, 0, 1],
      [1, 1, 0, 1, 0]
    ]);
    this.tree = new Matrix([
      [0, 1, 1, 0, 0],
      [1, 0, 0, 1, 1],
      [1, 0, 0, 0, 0],
      [0, 1, 0, 0, 0],
      [0, 1, 0, 0, 0]
    ]);
    this.directed = new Matrix(
      this.weighted.m.map(row =>
        row.map(value => value === 0 ? 0 : 1)
      )
    );
  }

  isWeighted(m = this.weighted) {
    if (!(m instanceof Matrix)) return false;
    for (let i = 0; i < m.r; i++) {
      for (let j = 0; j < m.c; j++) {
        if (m.m[i][j] !== 0 && m.m[i][j] !== 1) {
          return true;
        }
      }
    }
    return false;
  }

  isUndirected(m = this.undirected) {
    if (!(m instanceof Matrix)) return false;
    return m.isSymmetric();
  }

  isDirected(m = this.directed) {
    if (!(m instanceof Matrix)) return false;
    return !m.isSymmetric();
  }

  getUndirected() {
    return this.undirected;
  }

  getDirected() {
    return this.directed;
  }

  isGraph(m = this.undirected) {
    if (!(m instanceof Matrix)) return false;
    if (!m.isSquare()) return false;
    for (let i = 0; i < m.r; i++) {
      if (m.m[i][i] !== 0) return false;
      for (let j = 0; j < m.c; j++) {
        if (m.m[i][j] < 0) return false;
      }
    }
    return true;
  }

  isTree(m = this.undirected) {
    if (!this.isGraph(m)) return false;
    if (!this.isUndirected(m)) return false;
    let n = m.r;
    let visitados = new Array(n).fill(false);
    let cola = [0];
    let aristas = 0;
    while (cola.length > 0) {
      let actual = cola.shift();
      if (visitados[actual]) continue;
      visitados[actual] = true;
      for (let j = 0; j < n; j++) {
        if (m.m[actual][j] !== 0) {
          aristas++;
          if (!visitados[j]) {
            cola.push(j);
          }
        }
      }
    }
    aristas = aristas / 2;
    return visitados.every(v => v) && aristas === n - 1;
  }

  density(m = this.undirected) {
    if (!this.isGraph(m)) return 0;
    let n = m.r;
    let aristas = 0;
    if (this.isUndirected(m)) {
      for (let i = 0; i < n; i++) {
        for (let j = i + 1; j < n; j++) {
          if (m.m[i][j] !== 0) aristas++;
        }
      }
      return aristas / (n * (n - 1) / 2);
    }
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < n; j++) {
        if (i !== j && m.m[i][j] !== 0) aristas++;
      }
    }
    return aristas / (n * (n - 1));
  }

  inclusiveness(m = this.undirected) {
    if (!this.isGraph(m)) return 0;
    let visitados = new Array(m.r).fill(false);
    let mayor = 0;
    for (let i = 0; i < m.r; i++) {
      if (visitados[i]) continue;
      let cola = [i];
      let cantidad = 0;
      while (cola.length > 0) {
        let actual = cola.shift();
        if (visitados[actual]) continue;
        visitados[actual] = true;
        cantidad++;
        for (let j = 0; j < m.c; j++) {
          if (m.m[actual][j] !== 0 && !visitados[j]) {
            cola.push(j);
          }
        }
      }
      if (cantidad > mayor) mayor = cantidad;
    }
    return mayor / m.r;
  }

  degree(m = this.undirected) {
    if (!this.isGraph(m)) return [];
    let grados = [];
    for (let i = 0; i < m.r; i++) {
      let grado = 0;
      for (let j = 0; j < m.c; j++) {
        if (m.m[i][j] !== 0) grado++;
      }
      grados.push(grado);
    }
    return grados;
  }
  
  leaves(m = this.undirected) {
    return this.degree(m).filter(grado => grado === 1).length;
  }
  
  branches(m = this.undirected) {
    if (!this.isTree(m)) return 0;
    let grados = this.degree(m);
    let cantidad = 0;
    for (let i = 1; i < m.r; i++) {
      if (grados[i] > 1) {
        cantidad++;
      }
    }
    return cantidad;
  }

  howManyBranches(n, m = this.undirected) {
    if (!this.isTree(m) || n < 0 || n >= m.r) return 0;
    let grados = this.degree(m);
    let cantidad = 0;
    for (let j = 1; j < m.c; j++) {
      if (m.m[n][j] !== 0 && grados[j] > 1) {
        cantidad++;
      }
    }
    return cantidad;
  }

  treeDepth(m = this.undirected) {
    if (!this.isTree(m)) return -1;
    let visitados = new Array(m.r).fill(false);
    let cola = [[0, 0]];
    let profundidad = 0;
    while (cola.length > 0) {
      let [actual, nivel] = cola.shift();
      if (visitados[actual]) continue;
      visitados[actual] = true;
      profundidad = Math.max(profundidad, nivel);
      for (let j = 0; j < m.r; j++) {
        if (m.m[actual][j] !== 0 && !visitados[j]) {
          cola.push([j, nivel + 1]);
        }
      }
    }
    return profundidad;
  }
}