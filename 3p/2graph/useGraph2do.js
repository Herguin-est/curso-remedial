import Graph from "../../hacm/graph/Graph.js";

let G = new Graph();

console.log("Matriz ponderada:");
console.log(G.weighted.m);

console.log("Matriz no dirigida:");
console.log(G.getUndirected().m);

console.log("Matriz dirigida:");
console.log(G.getDirected().m);

console.log("¿Es ponderado?", G.isWeighted());
console.log("¿Es no dirigido?", G.isUndirected());
console.log("¿Es dirigido?", G.isDirected());

console.log("¿Es un grafo?", G.isGraph());
console.log("¿Es un árbol?", G.isTree());

console.log("Densidad:", G.density());
console.log("Inclusividad:", G.inclusiveness());

console.log("Grados:", G.degree());
console.log("Hojas:", G.leaves());
console.log("Ramas:", G.branches());

console.log("Ramas del nodo 1:", G.howManyBranches(1));

console.log("Profundidad del árbol:", G.treeDepth());

console.log("\n--- PRUEBAS DEL ÁRBOL ---");

console.log("Matriz del árbol:");
console.log(G.tree.m);

console.log("¿Es un grafo?", G.isGraph(G.tree));
console.log("¿Es no dirigido?", G.isUndirected(G.tree));
console.log("¿Es un árbol?", G.isTree(G.tree));

console.log("Densidad:", G.density(G.tree));
console.log("Inclusividad:", G.inclusiveness(G.tree));

console.log("Grados:", G.degree(G.tree));
console.log("Hojas:", G.leaves(G.tree));
console.log("Ramas:", G.branches(G.tree));

console.log("Ramas del nodo 0:", G.howManyBranches(0, G.tree));

console.log("Profundidad:", G.treeDepth(G.tree));