// https://edabit.com/challenge/ccv2_dcc8b37cdb134cd5c6fa5e54

function fewestConnections(count, connections, start, finish) {
  if (start === finish) return 0;
  const adj = Array.from({ length: count }, () => []);
  for (const [u, v] of connections) {
    if (u !== v) {
      adj[u].push(v);
      adj[v].push(u);
    }
  }

  const visited = new Uint8Array(count);
  visited[start] = 1;
  const queue = [[start, 0]];
  let head = 0;

  while (head < queue.length) {
    const [node, dist] = queue[head++];
    for (const neighbor of adj[node]) {
      if (neighbor === finish) {
        return dist + 1;
      }
      if (!visited[neighbor]) {
        visited[neighbor] = 1;
        queue.push([neighbor, dist + 1]);
      }
    }
  }

  return -1;
}