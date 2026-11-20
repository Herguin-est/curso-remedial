class Matrix{
  constructor(r,c){
    this.r = r
    this.c = c
    this.m = new Array(r)
    for (let i = 0; i < r; i++)
      this.m[i] = new Array(c)
    this.zeroes()
  }

  zeroes(){
    for (let i = 0; i < this.r; i++)
      for (let j = 0; j < this.c; j++)
        this.m[i][j] = 0
  }

  //añadir metodos de unos (ones)

  graph(){}
}