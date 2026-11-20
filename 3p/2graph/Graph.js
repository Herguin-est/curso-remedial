export default
  
  class Graph {
    constructor(){
      //this.m-null
      this.weighted = [
        [0,2,0,0,8],
        [9,0,1,1,5],
        [0,1,0,6,0],
        [0,1,4,0,6],
        [7,2,0,3,0]
      ]
      this.undirected = [
        [0,1,0,0,1],
        [1,0,1,1,1],
        [0,1,0,1,0],
        [0,1,1,0,1],
        [1,1,0,1,0]
      ]
    }
  }