class Fraction {
  constructor(n, d) {
    if (!Number.isInteger(n) || !Number.isInteger(d)) {
      throw new Error("El numerador y denominador deben ser enteros");
    }
    if (d === 0) {
      throw new Error("El denominador no puede ser cero");
    }
    this.n = n;
    this.d = d;
    if (this.d < 0) {
      this.n = -this.n;
      this.d = -this.d;
    }
    let mcd = this.euclides(this.n, this.d);
    this.n /= mcd;
    this.d /= mcd;
  }

  euclides(n, d) {
    n = Math.abs(n);
    d = Math.abs(d);
    while (d !== 0) {
      let residuo = n % d;
      n = d;
      d = residuo;
    }
    return n;
  }

  sum(f) {
    let n = this.n * f.d + this.d * f.n;
    let d = this.d * f.d;
    return new Fraction(n, d);
  }

  subt(f) {
    let n = this.n * f.d - this.d * f.n;
    let d = this.d * f.d;
    return new Fraction(n, d);
  }

  div(f) {
    if (f.n === 0) {
      throw new Error("No se puede dividir entre cero");
    }
    let n = this.n * f.d;
    let d = this.d * f.n;
    return new Fraction(n, d);
  }

  mul(f) {
    let n = this.n * f.n;
    let d = this.d * f.d;
    return new Fraction(n, d);
  }

  clone() {
    return new Fraction(this.n, this.d);
  }
}
export default Fraction;