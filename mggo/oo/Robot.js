export function Robot(name, action) {
  this.name = name

  this.action = function(){
    console.log(action)
  }
}