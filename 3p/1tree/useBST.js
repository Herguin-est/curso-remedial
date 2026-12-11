import BST, {Node} from "../../hacm/tree/BST.js";

let arbol = new BST(new Node(50));

arbol.add(new Node(30));
arbol.add(new Node(70));
arbol.add(new Node(20));
arbol.add(new Node(40));
arbol.add(new Node(60));
arbol.add(new Node(80));
arbol.add(new Node(10));
arbol.add(new Node(35));
arbol.add(new Node(90));

console.log("Preorder:");
console.log(arbol.preorder());

console.log("Inorder:");
console.log(arbol.inorder());

console.log("Posorder:");
console.log(arbol.posorder());

arbol.remove(new Node(40));

console.log("Árbol después de eliminar el 40:");
console.log(arbol.inorder());