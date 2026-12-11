import Tree, {Node} from "../../hacm/tree/Tree.js";

let balanceado = new Tree(new Node(10));

balanceado.add(new Node(20));
balanceado.add(new Node(30));
balanceado.add(new Node(40));
balanceado.add(new Node(50));
balanceado.add(new Node(60));
balanceado.add(new Node(70));

console.log("Árbol balanceado:");
console.log(balanceado.preorder());
console.log(balanceado.inorder());
console.log(balanceado.posorder());

let sinBalancear = new Tree(new Node(10));

sinBalancear.root.left = new Node(20);
sinBalancear.root.left.left = new Node(30);
sinBalancear.root.left.left.left = new Node(40);

console.log("Árbol sin balancear:");
console.log(sinBalancear.preorder());
console.log(sinBalancear.inorder());
console.log(sinBalancear.posorder());

console.log("Buscar 30:", sinBalancear.findValue(30));

console.log("Mayor:", balanceado.max());
console.log("Menor:", balanceado.min());

balanceado.remove(new Node(30));
console.log("Después de eliminar 30:");
console.log(balanceado.preorder());
