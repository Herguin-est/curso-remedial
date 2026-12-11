class Matrix {
  constructor(r, c) {
    if (Array.isArray(r)) {
      this.r = r.length;
      this.c = r[0].length;
      for (let i = 0; i < this.r; i++) {
        for (let j = 0; j < this.c; j++) {
          if (!Number.isInteger(r[i][j])) {
            throw new Error("Los datos deben ser enteros");
          }
        }
      }
      this.m = r;
    } else {
      if (!Number.isInteger(r) || !Number.isInteger(c) || r <= 0 || c <= 0) {
        throw new Error("Las dimensiones deben ser enteros positivos");
      }
      this.r = r;
      this.c = c;
      this.m = new Array(r);
      for (let i = 0; i < r; i++) {
        this.m[i] = new Array(c);
      }
      this.zeroes();
    }
  }

  zeroes() {
    for (let i = 0; i < this.r; i++) {
      for (let j = 0; j < this.c; j++) {
        this.m[i][j] = 0;
      }
    }
  }

  ones() {
    for (let i = 0; i < this.r; i++) {
      for (let j = 0; j < this.c; j++) {
        this.m[i][j] = 1;
      }
    }
  }

  isSquare() {
    return this.r === this.c;
  }

  isSymmetric() {
    if (!this.isSquare()) {
      return false;
    }
    for (let i = 0; i < this.r; i++) {
      for (let j = 0; j < this.c; j++) {
        if (this.m[i][j] !== this.m[j][i]) {
          return false;
        }
      }
    }
    return true;
  }

  transpose() {
    let nueva = new Matrix(this.c, this.r);
    for (let i = 0; i < this.r; i++) {
      for (let j = 0; j < this.c; j++) {
        nueva.m[j][i] = this.m[i][j];
      }
    }
    return nueva;
  }

  random() {
    for (let i = 0; i < this.r; i++) {
      for (let j = 0; j < this.c; j++) {
        this.m[i][j] = Math.floor(Math.random() * 10);
      }
    }
  }
}

export default Matrix;