export function Class(){
  this.name = 'noname'
    
  this.setName = function(name){
    this.name = name
  }
    
  this.walk = function(){
    console.log('walking')
  }
}