import type { AlgoPreset } from './stringAndDpAlgorithms';

export const GRAPH_AND_ADVANCED_ALGORITHMS: Record<string, AlgoPreset> = {
  'Breadth-First Search (BFS)': {
    mode: 'graph',
    category: 'Trees & Graphs',
    inputLabel: 'Edges (u -> v)',
    defaultInput: ['(A -> B)', '(A -> C)', '(B -> D)', '(B -> E)', '(C -> F)', '(C -> G)', '(E -> F)'],
    code: {
      javascript: `// Breadth-First Search (BFS) from (u -> v) directed edge list
const adj = {};
const nodeIds = [];
const seen = new Set();
const addId = (id) => { if (!seen.has(id)) { seen.add(id); nodeIds.push(id); adj[id] = []; } };

for (const item of input) {
  const m = String(item).match(/([A-Za-z0-9_]+)\\s*->\\s*([A-Za-z0-9_]+)/);
  if (m) {
    addId(m[1]); addId(m[2]);
    adj[m[1]].push(m[2]);
  }
}
if (nodeIds.length === 0) throw new Error('Provide edges like (A -> B), (A -> C)');

// Auto-layout by BFS level from first node
const start = nodeIds[0];
const levels = new Map([[start, 0]]);
const lq = [start];
while (lq.length > 0) {
  const u = lq.shift();
  for (const v of adj[u]) {
    if (!levels.has(v)) { levels.set(v, levels.get(u) + 1); lq.push(v); }
  }
}
nodeIds.forEach(id => { if (!levels.has(id)) levels.set(id, 0); });
const byLevel = new Map();
nodeIds.forEach(id => {
  const lv = levels.get(id);
  if (!byLevel.has(lv)) byLevel.set(lv, []);
  byLevel.get(lv).push(id);
});
const nodes = [];
byLevel.forEach((ids, lv) => {
  const span = 560;
  ids.forEach((id, idx) => {
    const x = ids.length === 1 ? 400 : 120 + (idx / (ids.length - 1)) * span;
    nodes.push({ id, x: Math.round(x), y: 60 + lv * 95 });
  });
});

nodes.forEach(n => addNode(n.id, n.id, n.x, n.y, '#4f8ff7'));
Object.entries(adj).forEach(([u, vs]) => vs.forEach(v => addEdge(u, v)));

const visited = new Set([start]);
const queue = [start];
const order = [];
while (queue.length > 0) {
  const u = queue.shift();
  order.push(u);
  setVar('visiting', u);
  setVar('order', order.join(' → '));
  const node = nodes.find(n => n.id === u);
  highlightNode(u);
  addNode(u, u, node.x, node.y, '#22c55e');
  for (const v of adj[u]) {
    if (!visited.has(v)) {
      visited.add(v);
      queue.push(v);
    }
  }
  setVar('queue', queue.length ? queue.join(', ') : 'empty');
}`,
      python: `# Breadth-First Search (BFS)
from collections import deque
def bfs(adj, start):
    visited = {start}
    q = deque([start])
    order = []
    while q:
        u = q.popleft()
        order.append(u)
        for v in adj[u]:
            if v not in visited:
                visited.add(v)
                q.append(v)
    return order`,
      java: `// Breadth-First Search (BFS)
void bfs(List<List<Integer>> adj, int start) {
  boolean[] vis = new boolean[adj.size()];
  Queue<Integer> q = new LinkedList<>();
  vis[start] = true; q.add(start);
  while (!q.isEmpty()) {
    int u = q.poll();
    for (int v : adj.get(u)) {
      if (!vis[v]) { vis[v] = true; q.add(v); }
    }
  }
}`,
      cpp: `// Breadth-First Search (BFS)
void bfs(const vector<vector<int>>& adj, int start) {
  vector<bool> vis(adj.size(), false);
  queue<int> q;
  vis[start] = true; q.push(start);
  while (!q.empty()) {
    int u = q.front(); q.pop();
    for (int v : adj[u]) {
      if (!vis[v]) { vis[v] = true; q.push(v); }
    }
  }
}`
    }
  },

  'Depth-First Search (DFS)': {
    mode: 'graph',
    category: 'Trees & Graphs',
    inputLabel: 'Edges (u -> v)',
    defaultInput: ['(A -> B)', '(A -> C)', '(B -> D)', '(B -> E)', '(C -> F)', '(C -> G)', '(E -> F)'],
    code: {
      javascript: `// Depth-First Search (DFS) from (u -> v) directed edge list
const adj = {};
const nodeIds = [];
const seen = new Set();
const addId = (id) => { if (!seen.has(id)) { seen.add(id); nodeIds.push(id); adj[id] = []; } };

for (const item of input) {
  const m = String(item).match(/([A-Za-z0-9_]+)\\s*->\\s*([A-Za-z0-9_]+)/);
  if (m) {
    addId(m[1]); addId(m[2]);
    adj[m[1]].push(m[2]);
  }
}
if (nodeIds.length === 0) throw new Error('Provide edges like (A -> B), (A -> C)');

const start = nodeIds[0];
const levels = new Map([[start, 0]]);
const lq = [start];
while (lq.length > 0) {
  const u = lq.shift();
  for (const v of adj[u]) {
    if (!levels.has(v)) { levels.set(v, levels.get(u) + 1); lq.push(v); }
  }
}
nodeIds.forEach(id => { if (!levels.has(id)) levels.set(id, 0); });
const byLevel = new Map();
nodeIds.forEach(id => {
  const lv = levels.get(id);
  if (!byLevel.has(lv)) byLevel.set(lv, []);
  byLevel.get(lv).push(id);
});
const nodes = [];
byLevel.forEach((ids, lv) => {
  const span = 560;
  ids.forEach((id, idx) => {
    const x = ids.length === 1 ? 400 : 120 + (idx / (ids.length - 1)) * span;
    nodes.push({ id, x: Math.round(x), y: 60 + lv * 95 });
  });
});

nodes.forEach(n => addNode(n.id, n.id, n.x, n.y, '#4f8ff7'));
Object.entries(adj).forEach(([u, vs]) => vs.forEach(v => addEdge(u, v)));

const visited = new Set();
const order = [];
function dfs(u) {
  visited.add(u);
  order.push(u);
  setVar('visiting', u);
  setVar('order', order.join(' → '));
  const node = nodes.find(n => n.id === u);
  highlightNode(u);
  addNode(u, u, node.x, node.y, '#22c55e');
  for (const v of adj[u]) {
    if (!visited.has(v)) dfs(v);
  }
}
dfs(start);`,
      python: `# Depth-First Search (DFS)
def dfs(adj, u, visited=None):
    if visited is None:
        visited = set()
    visited.add(u)
    for v in adj[u]:
        if v not in visited:
            dfs(adj, v, visited)
    return visited`,
      java: `// Depth-First Search (DFS)
void dfs(List<List<Integer>> adj, int u, boolean[] vis) {
  vis[u] = true;
  for (int v : adj.get(u)) {
    if (!vis[v]) dfs(adj, v, vis);
  }
}`,
      cpp: `// Depth-First Search (DFS)
void dfs(const vector<vector<int>>& adj, int u, vector<bool>& vis) {
  vis[u] = true;
  for (int v : adj[u]) {
    if (!vis[v]) dfs(adj, v, vis);
  }
}`
    }
  },

  "Topological Sort (Kahn's)": {
    mode: 'graph',
    category: 'Trees & Graphs',
    inputLabel: 'DAG (u -> v)',
    defaultInput: ['(0 -> 2)', '(1 -> 2)', '(1 -> 3)', '(2 -> 4)', '(3 -> 4)', '(4 -> 5)'],
    code: {
      javascript: `// Topological Sort on a DAG from (u -> v) directed edges
const indegree = {};
const adj = {};
const nodeIds = [];
const edges = [];
const addId = (id) => {
  if (!(id in adj)) { nodeIds.push(id); adj[id] = []; indegree[id] = 0; }
};

for (const item of input) {
  const m = String(item).match(/([A-Za-z0-9_]+)\\s*->\\s*([A-Za-z0-9_]+)/);
  if (m) {
    addId(m[1]); addId(m[2]);
    edges.push([m[1], m[2]]);
    adj[m[1]].push(m[2]);
    indegree[m[2]]++;
  }
}
if (nodeIds.length === 0) throw new Error('Provide DAG edges like (0 -> 2), (1 -> 2)');

// Compute horizontal layers for left-to-right DAG layout
const layer = {};
nodeIds.forEach(id => { layer[id] = 0; });
for (let pass = 0; pass < nodeIds.length; pass++) {
  for (const [u, v] of edges) {
    if (layer[u] + 1 > layer[v]) layer[v] = layer[u] + 1;
  }
}
const byLayer = new Map();
nodeIds.forEach(id => {
  const lv = layer[id];
  if (!byLayer.has(lv)) byLayer.set(lv, []);
  byLayer.get(lv).push(id);
});
const nodes = [];
byLayer.forEach((ids, lv) => {
  ids.forEach((id, idx) => {
    const y = ids.length === 1 ? 170 : 90 + (idx / (ids.length - 1)) * 160;
    nodes.push({ id, x: 120 + lv * 160, y: Math.round(y) });
  });
});

nodes.forEach(n => addNode(n.id, n.id, n.x, n.y, '#4f8ff7'));
edges.forEach(([u, v]) => addEdge(u, v));

const queue = Object.keys(indegree).filter(k => indegree[k] === 0);
const order = [];
let step = 1;
while (queue.length > 0) {
  const u = queue.shift();
  order.push(u);
  setVar('dequeued', u);
  setVar('topo order', order.join(' → '));
  const node = nodes.find(n => n.id === u);
  highlightNode(u);
  addNode(u, u + ' (#' + step++ + ')', node.x, node.y, '#22c55e');
  for (const v of adj[u]) {
    if (--indegree[v] === 0) queue.push(v);
  }
}`,
      python: `# Topological Sort (Kahn's Algorithm)
from collections import deque
def topo_sort(n, adj):
    indeg = [0] * n
    for u in range(n):
        for v in adj[u]:
            indeg[v] += 1
    q = deque([i for i in range(n) if indeg[i] == 0])
    order = []
    while q:
        u = q.popleft()
        order.append(u)
        for v in adj[u]:
            indeg[v] -= 1
            if indeg[v] == 0:
                q.append(v)
    return order`,
      java: `// Topological Sort (Kahn's Algorithm)
List<Integer> topoSort(int n, List<List<Integer>> adj) {
  int[] indeg = new int[n];
  for (var list : adj) for (int v : list) indeg[v]++;
  Queue<Integer> q = new LinkedList<>();
  for (int i = 0; i < n; i++) if (indeg[i] == 0) q.add(i);
  List<Integer> order = new ArrayList<>();
  while (!q.isEmpty()) {
    int u = q.poll();
    order.add(u);
    for (int v : adj.get(u)) if (--indeg[v] == 0) q.add(v);
  }
  return order;
}`,
      cpp: `// Topological Sort (Kahn's Algorithm)
vector<int> topoSort(int n, const vector<vector<int>>& adj) {
  vector<int> indeg(n, 0), order;
  for (int u = 0; u < n; u++) for (int v : adj[u]) indeg[v]++;
  queue<int> q;
  for (int i = 0; i < n; i++) if (indeg[i] == 0) q.push(i);
  while (!q.empty()) {
    int u = q.front(); q.pop();
    order.push_back(u);
    for (int v : adj[u]) if (--indeg[v] == 0) q.push(v);
  }
  return order;
}`
    }
  },

  "Prim's Algorithm (MST)": {
    mode: 'graph',
    category: 'Greedy & Shortest Path',
    inputLabel: 'Weighted (u - v: w)',
    defaultInput: ['(0 - 1: 4)', '(0 - 3: 2)', '(1 - 2: 6)', '(1 - 3: 5)', '(1 - 4: 3)', '(2 - 4: 1)', '(3 - 4: 7)'],
    code: {
      javascript: `// Prim's Minimum Spanning Tree (MST) from (u - v: w) weighted edges
const edges = [];
const nodeIds = [];
const seen = new Set();
const addId = (id) => { if (!seen.has(id)) { seen.add(id); nodeIds.push(id); } };

for (const item of input) {
  const m = String(item).match(/([A-Za-z0-9_]+)\\s*-\\s*([A-Za-z0-9_]+)\\s*:\\s*(-?\\d+(?:\\.\\d+)?)/);
  if (m) {
    addId(m[1]); addId(m[2]);
    edges.push([m[1], m[2], Number(m[3])]);
  }
}
if (nodeIds.length === 0) throw new Error('Provide weighted edges like (0 - 1: 4)');

const nodes = nodeIds.map((id, i) => {
  const angle = (i / nodeIds.length) * Math.PI * 2 - Math.PI / 2;
  return { id, x: Math.round(400 + 165 * Math.cos(angle)), y: Math.round(210 + 135 * Math.sin(angle)) };
});

nodes.forEach(n => addNode(n.id, n.id, n.x, n.y, '#4f8ff7'));
const startNode = nodes[0];
const inMST = new Set([startNode.id]);
let totalCost = 0;
addNode(startNode.id, startNode.id, startNode.x, startNode.y, '#22c55e');
setVar('MST cost', totalCost);

while (inMST.size < nodes.length) {
  let best = null;
  for (const [u, v, w] of edges) {
    if (inMST.has(u) && !inMST.has(v)) {
      if (!best || w < best[2]) best = [u, v, w];
    } else if (inMST.has(v) && !inMST.has(u)) {
      if (!best || w < best[2]) best = [v, u, w];
    }
  }
  if (!best) break;
  const [u, v, w] = best;
  inMST.add(v);
  totalCost += w;
  setVar('added edge', u + '–' + v + ' (w=' + w + ')');
  setVar('MST cost', totalCost);
  const target = nodes.find(n => n.id === v);
  highlightNode(v);
  addNode(v, v, target.x, target.y, '#22c55e');
  addEdge(u, v);
}`,
      python: `# Prim's Algorithm (MST)
import heapq
def prim(n, adj):
    vis = [False] * n
    pq = [(0, 0)]
    mst_cost = 0
    while pq:
        w, u = heapq.heappop(pq)
        if vis[u]: continue
        vis[u] = True
        mst_cost += w
        for v, wt in adj[u]:
            if not vis[v]:
                heapq.heappush(pq, (wt, v))
    return mst_cost`,
      java: `// Prim's Algorithm (MST)
int prim(int n, List<List<int[]>> adj) {
  boolean[] vis = new boolean[n];
  PriorityQueue<int[]> pq = new PriorityQueue<>(Comparator.comparingInt(a -> a[0]));
  pq.add(new int[]{0, 0});
  int cost = 0;
  while (!pq.isEmpty()) {
    int[] cur = pq.poll();
    if (vis[cur[1]]) continue;
    vis[cur[1]] = true; cost += cur[0];
    for (int[] e : adj.get(cur[1])) if (!vis[e[0]]) pq.add(new int[]{e[1], e[0]});
  }
  return cost;
}`,
      cpp: `// Prim's Algorithm (MST)
int prim(int n, const vector<vector<pair<int,int>>>& adj) {
  vector<bool> vis(n, false);
  priority_queue<pair<int,int>, vector<pair<int,int>>, greater<>> pq;
  pq.push({0, 0});
  int cost = 0;
  while (!pq.empty()) {
    auto [w, u] = pq.top(); pq.pop();
    if (vis[u]) continue;
    vis[u] = true; cost += w;
    for (auto [v, wt] : adj[u]) if (!vis[v]) pq.push({wt, v});
  }
  return cost;
}`
    }
  },

  "Kruskal's Algorithm (MST)": {
    mode: 'graph',
    category: 'Greedy & Shortest Path',
    inputLabel: 'Weighted (u - v: w)',
    defaultInput: ['(0 - 1: 4)', '(0 - 3: 2)', '(1 - 2: 6)', '(1 - 3: 5)', '(1 - 4: 3)', '(2 - 4: 1)', '(3 - 4: 7)'],
    code: {
      javascript: `// Kruskal's MST using Union-Find from (u - v: w) weighted edges
const edges = [];
const nodeIds = [];
const seen = new Set();
const addId = (id) => { if (!seen.has(id)) { seen.add(id); nodeIds.push(id); } };

for (const item of input) {
  const m = String(item).match(/([A-Za-z0-9_]+)\\s*-\\s*([A-Za-z0-9_]+)\\s*:\\s*(-?\\d+(?:\\.\\d+)?)/);
  if (m) {
    addId(m[1]); addId(m[2]);
    edges.push([m[1], m[2], Number(m[3])]);
  }
}
if (nodeIds.length === 0) throw new Error('Provide weighted edges like (0 - 1: 4)');
edges.sort((a, b) => a[2] - b[2]);

const nodes = nodeIds.map((id, i) => {
  const angle = (i / nodeIds.length) * Math.PI * 2 - Math.PI / 2;
  return { id, x: Math.round(400 + 165 * Math.cos(angle)), y: Math.round(210 + 135 * Math.sin(angle)) };
});
nodes.forEach(n => addNode(n.id, n.id, n.x, n.y, '#4f8ff7'));

const parent = {};
nodeIds.forEach(id => { parent[id] = id; });
const find = (x) => parent[x] === x ? x : (parent[x] = find(parent[x]));
let totalCost = 0;

for (const [u, v, w] of edges) {
  const ru = find(u), rv = find(v);
  setVar('edge', u + '–' + v + ' (w=' + w + ')');
  highlightNode(u);
  highlightNode(v);
  if (ru !== rv) {
    parent[ru] = rv;
    totalCost += w;
    setVar('status', 'Accepted');
    setVar('MST cost', totalCost);
    addEdge(u, v);
    const nu = nodes.find(n => n.id === u);
    const nv = nodes.find(n => n.id === v);
    addNode(u, u, nu.x, nu.y, '#22c55e');
    addNode(v, v, nv.x, nv.y, '#22c55e');
  } else {
    setVar('status', 'Skipped (cycle)');
  }
}`,
      python: `# Kruskal's Algorithm (MST)
def kruskal(n, edges):
    parent = list(range(n))
    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x
    edges.sort(key=lambda e: e[2])
    cost = 0
    for u, v, w in edges:
        ru, rv = find(u), find(v)
        if ru != rv:
            parent[ru] = rv
            cost += w
    return cost`,
      java: `// Kruskal's Algorithm (MST)
int find(int[] p, int x) { return p[x] == x ? x : (p[x] = find(p, p[x])); }
int kruskal(int n, int[][] edges) {
  Arrays.sort(edges, Comparator.comparingInt(e -> e[2]));
  int[] p = new int[n];
  for (int i = 0; i < n; i++) p[i] = i;
  int cost = 0;
  for (int[] e : edges) {
    int ru = find(p, e[0]), rv = find(p, e[1]);
    if (ru != rv) { p[ru] = rv; cost += e[2]; }
  }
  return cost;
}`,
      cpp: `// Kruskal's Algorithm (MST)
int findSet(vector<int>& p, int x) { return p[x] == x ? x : p[x] = findSet(p, p[x]); }
int kruskal(int n, vector<array<int,3>>& edges) {
  sort(edges.begin(), edges.end(), [](auto& a, auto& b){ return a[2] < b[2]; });
  vector<int> p(n); iota(p.begin(), p.end(), 0);
  int cost = 0;
  for (auto& [u, v, w] : edges) {
    int ru = findSet(p, u), rv = findSet(p, v);
    if (ru != rv) { p[ru] = rv; cost += w; }
  }
  return cost;
}`
    }
  },

  "Dijkstra's Shortest Path": {
    mode: 'graph',
    category: 'Greedy & Shortest Path',
    inputLabel: 'Edges (u -> v: w)',
    defaultInput: ['(0 -> 1: 4)', '(0 -> 2: 2)', '(1 -> 2: 1)', '(1 -> 3: 5)', '(2 -> 3: 8)', '(2 -> 4: 10)', '(3 -> 4: 2)', '(3 -> 5: 6)', '(4 -> 5: 3)'],
    code: {
      javascript: `// Dijkstra's Single-Source Shortest Path from (u -> v: w) directed edges
const adj = {};
const nodeIds = [];
const seen = new Set();
const addId = (id) => { if (!seen.has(id)) { seen.add(id); nodeIds.push(id); adj[id] = []; } };

for (const item of input) {
  const m = String(item).match(/([A-Za-z0-9_]+)\\s*->\\s*([A-Za-z0-9_]+)\\s*:\\s*(\\d+(?:\\.\\d+)?)/);
  if (m) {
    addId(m[1]); addId(m[2]);
    adj[m[1]].push([m[2], Number(m[3])]);
  }
}
if (nodeIds.length === 0) throw new Error('Provide edges like (0 -> 1: 4)');

const nodes = nodeIds.map((id, i) => {
  const angle = (i / nodeIds.length) * Math.PI * 2 - Math.PI / 2;
  return { id, x: Math.round(400 + 185 * Math.cos(angle)), y: Math.round(210 + 140 * Math.sin(angle)) };
});
const dist = {};
nodeIds.forEach(id => { dist[id] = Infinity; });
const src = nodeIds[0];
dist[src] = 0;
const vis = new Set();

nodes.forEach(n => addNode(n.id, n.id + ':∞', n.x, n.y, '#4f8ff7'));
const srcNode = nodes[0];
addNode(src, src + ':0', srcNode.x, srcNode.y, '#eab308');
setVar('source', src);

while (vis.size < nodes.length) {
  let u = null;
  for (const n of nodes) {
    if (!vis.has(n.id) && (u === null || dist[n.id] < dist[u])) u = n.id;
  }
  if (u === null || dist[u] === Infinity) break;
  vis.add(u);
  setVar('current', u + ' (dist=' + dist[u] + ')');
  const nu = nodes.find(n => n.id === u);
  highlightNode(u);
  addNode(u, u + ':' + dist[u], nu.x, nu.y, '#22c55e');

  for (const [v, w] of adj[u]) {
    if (dist[u] + w < dist[v]) {
      dist[v] = dist[u] + w;
      setVar('relaxed', v + ' → ' + dist[v]);
      const nv = nodes.find(n => n.id === v);
      addNode(v, v + ':' + dist[v], nv.x, nv.y, '#eab308');
      addEdge(u, v);
    }
  }
}`,
      python: `# Dijkstra's Shortest Path
import heapq
def dijkstra(n, adj, src):
    dist = [float('inf')] * n
    dist[src] = 0
    pq = [(0, src)]
    while pq:
        d, u = heapq.heappop(pq)
        if d > dist[u]: continue
        for v, w in adj[u]:
            if d + w < dist[v]:
                dist[v] = d + w
                heapq.heappush(pq, (dist[v], v))
    return dist`,
      java: `// Dijkstra's Shortest Path
int[] dijkstra(int n, List<List<int[]>> adj, int src) {
  int[] dist = new int[n];
  Arrays.fill(dist, Integer.MAX_VALUE);
  dist[src] = 0;
  PriorityQueue<int[]> pq = new PriorityQueue<>(Comparator.comparingInt(a -> a[0]));
  pq.add(new int[]{0, src});
  while (!pq.isEmpty()) {
    int[] cur = pq.poll();
    if (cur[0] > dist[cur[1]]) continue;
    for (int[] e : adj.get(cur[1])) {
      if (cur[0] + e[1] < dist[e[0]]) {
        dist[e[0]] = cur[0] + e[1];
        pq.add(new int[]{dist[e[0]], e[0]});
      }
    }
  }
  return dist;
}`,
      cpp: `// Dijkstra's Shortest Path
vector<int> dijkstra(int n, const vector<vector<pair<int,int>>>& adj, int src) {
  vector<int> dist(n, INT_MAX);
  priority_queue<pair<int,int>, vector<pair<int,int>>, greater<>> pq;
  dist[src] = 0; pq.push({0, src});
  while (!pq.empty()) {
    auto [d, u] = pq.top(); pq.pop();
    if (d > dist[u]) continue;
    for (auto [v, w] : adj[u]) {
      if (d + w < dist[v]) {
        dist[v] = d + w;
        pq.push({dist[v], v});
      }
    }
  }
  return dist;
}`
    }
  },

  'Floyd-Warshall (All-Pairs)': {
    mode: 'graph',
    category: 'Greedy & Shortest Path',
    inputLabel: 'Edges (u -> v: w)',
    defaultInput: ['(0 -> 1: 5)', '(0 -> 3: 10)', '(1 -> 2: 3)', '(2 -> 3: 1)'],
    code: {
      javascript: `// Floyd-Warshall All-Pairs Shortest Paths from (u -> v: w) edges
const nodeIds = [];
const seen = new Set();
const parsed = [];
const addId = (id) => { if (!seen.has(id)) { seen.add(id); nodeIds.push(id); } };

for (const item of input) {
  const m = String(item).match(/([A-Za-z0-9_]+)\\s*->\\s*([A-Za-z0-9_]+)\\s*:\\s*(-?\\d+(?:\\.\\d+)?)/);
  if (m) {
    addId(m[1]); addId(m[2]);
    parsed.push([m[1], m[2], Number(m[3])]);
  }
}
if (nodeIds.length === 0) throw new Error('Provide edges like (0 -> 1: 5)');

const n = nodeIds.length;
const idxOf = Object.fromEntries(nodeIds.map((id, i) => [id, i]));
const INF = 9999;
const dist = Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => (i === j ? 0 : INF)));
for (const [u, v, w] of parsed) dist[idxOf[u]][idxOf[v]] = w;

const nodes = nodeIds.map((id, i) => {
  const angle = (i / n) * Math.PI * 2 - Math.PI / 2;
  return { id, x: Math.round(400 + 160 * Math.cos(angle)), y: Math.round(210 + 130 * Math.sin(angle)) };
});
nodes.forEach(nd => addNode(nd.id, nd.id, nd.x, nd.y, '#4f8ff7'));
for (const [u, v] of parsed) addEdge(u, v);

for (let k = 0; k < n; k++) {
  setVar('intermediate k', nodeIds[k]);
  highlightNode(nodeIds[k]);
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      if (dist[i][k] + dist[k][j] < dist[i][j]) {
        dist[i][j] = dist[i][k] + dist[k][j];
        setVar('updated', nodeIds[i] + '→' + nodeIds[j] + ' = ' + dist[i][j]);
        addEdge(nodeIds[i], nodeIds[j]);
      }
    }
  }
}
nodes.forEach((nd, i) => {
  const d = dist[0][i] >= INF ? '∞' : dist[0][i];
  addNode(nd.id, nd.id + ':' + d, nd.x, nd.y, '#22c55e');
});`,
      python: `# Floyd-Warshall All-Pairs Shortest Paths
def floyd_warshall(dist):
    n = len(dist)
    for k in range(n):
        for i in range(n):
            for j in range(n):
                dist[i][j] = min(dist[i][j], dist[i][k] + dist[k][j])
    return dist`,
      java: `// Floyd-Warshall All-Pairs Shortest Paths
void floydWarshall(int[][] dist, int n) {
  for (int k = 0; k < n; k++)
    for (int i = 0; i < n; i++)
      for (int j = 0; j < n; j++)
        dist[i][j] = Math.min(dist[i][j], dist[i][k] + dist[k][j]);
}`,
      cpp: `// Floyd-Warshall All-Pairs Shortest Paths
void floydWarshall(vector<vector<int>>& dist, int n) {
  for (int k = 0; k < n; k++)
    for (int i = 0; i < n; i++)
      for (int j = 0; j < n; j++)
        dist[i][j] = min(dist[i][j], dist[i][k] + dist[k][j]);
}`
    }
  },

  'Monotonic Stack (Next Greater)': {
    mode: 'array',
    category: 'Advanced & Transform',
    defaultInput: [2, 1, 5, 6, 2, 3, 8, 4, 7],
    inputLabel: 'Sequence',
    code: {
      javascript: `// Monotonic Stack: Replace each bar with its Next Greater Element to the right
const n = input.length;
const orig = [...input];
const stack = []; // stores { idx, val } in strictly decreasing order
const result = new Array(n).fill(-1);

for (let i = n - 1; i >= 0; i--) {
  const cur = Number(orig[i]);
  setVar('scanning', cur + ' (idx ' + i + ')');

  while (stack.length > 0) {
    const top = stack[stack.length - 1];
    compare(i, top.idx);
    if (top.val <= cur) {
      setVar('popped', top.val + ' (<= ' + cur + ')');
      stack.pop();
    } else {
      break;
    }
  }

  const nge = stack.length > 0 ? stack[stack.length - 1].val : -1;
  result[i] = nge;
  setVar('next greater', nge === -1 ? 'none (-1)' : nge);

  // Update bar immediately so you see each element replaced by its NGE
  input[i] = nge === -1 ? 0 : nge;
  markSorted(i);

  stack.push({ idx: i, val: cur });
  setVar('stack', '[' + stack.map(s => s.val).join(', ') + ']');
}
setVar('output (NGE)', '[' + result.join(', ') + ']');`,
      python: `# Monotonic Stack: Next Greater Element
def next_greater(nums):
    res = [-1] * len(nums)
    stack = []
    for i in range(len(nums) - 1, -1, -1):
        while stack and stack[-1] <= nums[i]:
            stack.pop()
        if stack:
            res[i] = stack[-1]
        stack.append(nums[i])
    return res`,
      java: `// Monotonic Stack: Next Greater Element
int[] nextGreater(int[] nums) {
  int n = nums.length;
  int[] res = new int[n];
  Deque<Integer> st = new ArrayDeque<>();
  for (int i = n - 1; i >= 0; i--) {
    while (!st.isEmpty() && st.peek() <= nums[i]) st.pop();
    res[i] = st.isEmpty() ? -1 : st.peek();
    st.push(nums[i]);
  }
  return res;
}`,
      cpp: `// Monotonic Stack: Next Greater Element
vector<int> nextGreater(const vector<int>& nums) {
  int n = nums.size();
  vector<int> res(n, -1);
  stack<int> st;
  for (int i = n - 1; i >= 0; i--) {
    while (!st.empty() && st.top() <= nums[i]) st.pop();
    if (!st.empty()) res[i] = st.top();
    st.push(nums[i]);
  }
  return res;
}`
    }
  },

  'Monotonic Queue (Sliding Max)': {
    mode: 'array',
    category: 'Advanced & Transform',
    defaultInput: [12, 3, 18, 9, 25, 14, 7, 30, 11, 22],
    inputLabel: 'Sequence',
    code: {
      javascript: `// Monotonic Deque: Replace each bar with the max of the k-sized window ending at i
const n = input.length;
const orig = [...input];
const k = Math.min(3, n);
setVar('window k', k);
const dq = []; // stores { idx, val } in strictly decreasing order
const result = [];

for (let i = 0; i < n; i++) {
  const cur = Number(orig[i]);
  if (dq.length > 0 && dq[0].idx <= i - k) dq.shift();

  while (dq.length > 0) {
    compare(dq[dq.length - 1].idx, i);
    if (dq[dq.length - 1].val <= cur) dq.pop();
    else break;
  }

  dq.push({ idx: i, val: cur });
  const winMax = dq[0].val;
  result.push(winMax);
  input[i] = winMax;
  markSorted(i);

  const winStart = Math.max(0, i - k + 1);
  setVar('window', '[' + orig.slice(winStart, i + 1).join(', ') + ']');
  setVar('deque', '[' + dq.map(d => d.val).join(', ') + ']');
  setVar('window max', winMax);
}
setVar('output', '[' + result.join(', ') + ']');`,
      python: `# Monotonic Queue: Sliding Window Maximum
from collections import deque
def max_sliding_window(nums, k):
    dq, res = deque(), []
    for i, x in enumerate(nums):
        if dq and dq[0] <= i - k:
            dq.popleft()
        while dq and nums[dq[-1]] <= x:
            dq.pop()
        dq.append(i)
        if i >= k - 1:
            res.append(nums[dq[0]])
    return res`,
      java: `// Monotonic Queue: Sliding Window Maximum
int[] maxSlidingWindow(int[] nums, int k) {
  Deque<Integer> dq = new ArrayDeque<>();
  int[] res = new int[nums.length - k + 1];
  for (int i = 0; i < nums.length; i++) {
    if (!dq.isEmpty() && dq.peekFirst() <= i - k) dq.pollFirst();
    while (!dq.isEmpty() && nums[dq.peekLast()] <= nums[i]) dq.pollLast();
    dq.offerLast(i);
    if (i >= k - 1) res[i - k + 1] = nums[dq.peekFirst()];
  }
  return res;
}`,
      cpp: `// Monotonic Queue: Sliding Window Maximum
vector<int> maxSlidingWindow(const vector<int>& nums, int k) {
  deque<int> dq;
  vector<int> res;
  for (int i = 0; i < (int)nums.size(); i++) {
    if (!dq.empty() && dq.front() <= i - k) dq.pop_front();
    while (!dq.empty() && nums[dq.back()] <= nums[i]) dq.pop_back();
    dq.push_back(i);
    if (i >= k - 1) res.push_back(nums[dq.front()]);
  }
  return res;
}`
    }
  },

  'Two Pointers (Partition)': {
    mode: 'array',
    category: 'Advanced & Transform',
    code: {
      javascript: `// Two Pointers: Partition around median value in-place
const n = input.length;
let sum = 0;
for (let i = 0; i < n; i++) sum += Number(input[i]) || 0;
const pivot = sum / n;
setVar('pivot (mean)', pivot.toFixed(1));

let left = 0, right = n - 1;
while (left < right) {
  setVar('left', left);
  setVar('right', right);
  compare(left, right);
  while (left < right && Number(input[left]) <= pivot) {
    left++;
    setVar('left', left);
    compare(left, right);
  }
  while (left < right && Number(input[right]) > pivot) {
    right--;
    setVar('right', right);
    compare(left, right);
  }
  if (left < right) {
    swap(left, right);
    left++;
    right--;
  }
}`,
      python: `# Two Pointers Technique
def two_pointers_partition(arr, target):
    left, right = 0, len(arr) - 1
    while left < right:
        while left < right and arr[left] <= target:
            left += 1
        while left < right and arr[right] > target:
            right -= 1
        if left < right:
            arr[left], arr[right] = arr[right], arr[left]
            left += 1
            right -= 1`,
      java: `// Two Pointers Technique
void twoPointers(int[] arr, int target) {
  int left = 0, right = arr.length - 1;
  while (left < right) {
    while (left < right && arr[left] <= target) left++;
    while (left < right && arr[right] > target) right--;
    if (left < right) {
      int tmp = arr[left]; arr[left++] = arr[right]; arr[right--] = tmp;
    }
  }
}`,
      cpp: `// Two Pointers Technique
void twoPointers(vector<int>& arr, int target) {
  int left = 0, right = (int)arr.size() - 1;
  while (left < right) {
    while (left < right && arr[left] <= target) left++;
    while (left < right && arr[right] > target) right--;
    if (left < right) swap(arr[left++], arr[right--]);
  }
}`
    }
  },

  'Hamiltonian Circuit': {
    mode: 'graph',
    category: 'Backtracking & Approx',
    inputLabel: 'Edges (u - v)',
    defaultInput: ['(0 - 1)', '(0 - 3)', '(0 - 4)', '(1 - 2)', '(1 - 4)', '(2 - 3)', '(3 - 4)'],
    code: {
      javascript: `// Hamiltonian Circuit via Backtracking from (u - v) undirected edges
const adj = {};
const nodeIds = [];
const seen = new Set();
const addId = (id) => { if (!seen.has(id)) { seen.add(id); nodeIds.push(id); adj[id] = []; } };

for (const item of input) {
  const m = String(item).match(/([A-Za-z0-9_]+)\\s*-\\s*([A-Za-z0-9_]+)/);
  if (m) {
    addId(m[1]); addId(m[2]);
    if (!adj[m[1]].includes(m[2])) adj[m[1]].push(m[2]);
    if (!adj[m[2]].includes(m[1])) adj[m[2]].push(m[1]);
  }
}
if (nodeIds.length === 0) throw new Error('Provide edges like (0 - 1), (1 - 2)');

const nodes = nodeIds.map((id, i) => {
  const angle = (i / nodeIds.length) * Math.PI * 2 - Math.PI / 2;
  return { id, x: Math.round(400 + 165 * Math.cos(angle)), y: Math.round(210 + 135 * Math.sin(angle)) };
});
nodes.forEach(n => addNode(n.id, n.id, n.x, n.y, '#4f8ff7'));

const start = nodeIds[0];
const path = [start];
const used = new Set([start]);

function backtrack(u) {
  highlightNode(u);
  setVar('path', path.join(' → '));
  if (path.length === nodes.length) {
    if (adj[u].includes(start)) {
      addEdge(u, start);
      setVar('cycle', [...path, start].join(' → '));
      return true;
    }
    return false;
  }
  for (const v of adj[u]) {
    if (!used.has(v)) {
      used.add(v);
      path.push(v);
      addEdge(u, v);
      if (backtrack(v)) return true;
      removeEdge(u + '-' + v);
      path.pop();
      used.delete(v);
    }
  }
  return false;
}

const found = backtrack(start);
if (found) {
  path.forEach(id => {
    const n = nodes.find(x => x.id === id);
    addNode(id, id, n.x, n.y, '#22c55e');
  });
} else {
  setVar('cycle', 'No Hamiltonian circuit');
}`,
      python: `# Hamiltonian Circuit (Backtracking)
def hamiltonian_cycle(adj, n):
    path = [0]
    used = {0}
    def backtrack(u):
        if len(path) == n:
            return 0 in adj[u]
        for v in adj[u]:
            if v not in used:
                used.add(v)
                path.append(v)
                if backtrack(v): return True
                path.pop()
                used.remove(v)
        return False
    return path if backtrack(0) else []`,
      java: `// Hamiltonian Circuit (Backtracking)
boolean hamCycle(int[][] g, int[] path, boolean[] vis, int pos, int n) {
  if (pos == n) return g[path[pos - 1]][path[0]] == 1;
  for (int v = 1; v < n; v++) {
    if (!vis[v] && g[path[pos - 1]][v] == 1) {
      vis[v] = true; path[pos] = v;
      if (hamCycle(g, path, vis, pos + 1, n)) return true;
      vis[v] = false;
    }
  }
  return false;
}`,
      cpp: `// Hamiltonian Circuit (Backtracking)
bool hamCycle(const vector<vector<int>>& g, vector<int>& path, vector<bool>& vis, int pos) {
  int n = g.size();
  if (pos == n) return g[path.back()][path[0]] == 1;
  for (int v = 1; v < n; v++) {
    if (!vis[v] && g[path[pos - 1]][v]) {
      vis[v] = true; path[pos] = v;
      if (hamCycle(g, path, vis, pos + 1)) return true;
      vis[v] = false;
    }
  }
  return false;
}`
    }
  },

  'Subset-Sum (Backtracking)': {
    mode: 'graph',
    category: 'Backtracking & Approx',
    inputLabel: 'target=T, nums...',
    defaultInput: ['target=11', 3, 5, 6, 7],
    code: {
      javascript: `// Subset-Sum Backtracking State-Space Tree (target=T, s1, s2, ...)
let target = 11;
const set = [];
for (const item of input) {
  const s = String(item).trim();
  const tm = s.match(/^target\\s*=\\s*(-?\\d+(?:\\.\\d+)?)$/i);
  if (tm) target = Number(tm[1]);
  else if (!isNaN(Number(s)) && s !== '') set.push(Number(s));
}
if (set.length === 0) throw new Error('Provide target=11, 3, 5, 6, 7');

let nodeSeq = 0;
let matches = 0;
setVar('set', '{' + set.join(', ') + '}');
setVar('target', target);

function explore(idx, sum, parentId, x, y, spread) {
  const id = 'S' + (nodeSeq++);
  const color = sum === target ? '#22c55e' : (sum > target ? '#ef4444' : '#4f8ff7');
  addNode(id, sum, x, y, color);
  if (parentId) addEdge(parentId, id);
  setVar('current sum', sum);
  if (sum === target) setVar('matches', ++matches);
  highlightNode(id);

  if (sum >= target || idx >= set.length) return;
  explore(idx + 1, sum + set[idx], id, x - spread, y + 75, spread * 0.52);
  explore(idx + 1, sum, id, x + spread, y + 75, spread * 0.52);
}

explore(0, 0, null, 400, 50, 170);`,
      python: `# Subset-Sum Problem (Backtracking)
def subset_sum(nums, target):
    res = []
    def dfs(i, curr, total):
        if total == target:
            res.append(curr[:])
            return
        if i >= len(nums) or total > target:
            return
        dfs(i + 1, curr + [nums[i]], total + nums[i])
        dfs(i + 1, curr, total)
    dfs(0, [], 0)
    return res`,
      java: `// Subset-Sum Problem (Backtracking)
boolean subsetSum(int[] nums, int i, int target) {
  if (target == 0) return true;
  if (i >= nums.length || target < 0) return false;
  return subsetSum(nums, i + 1, target - nums[i]) || subsetSum(nums, i + 1, target);
}`,
      cpp: `// Subset-Sum Problem (Backtracking)
bool subsetSum(const vector<int>& nums, int i, int target) {
  if (target == 0) return true;
  if (i >= (int)nums.size() || target < 0) return false;
  return subsetSum(nums, i + 1, target - nums[i]) || subsetSum(nums, i + 1, target);
}`
    }
  },

  'Vertex-Cover (2-Approx)': {
    mode: 'graph',
    category: 'Backtracking & Approx',
    inputLabel: 'Edges (u - v)',
    defaultInput: ['(A - B)', '(B - C)', '(A - D)', '(B - E)', '(D - E)'],
    code: {
      javascript: `// 2-Approximation Algorithm for Minimum Vertex Cover from (u - v) edges
const edges = [];
const nodeIds = [];
const seen = new Set();
const addId = (id) => { if (!seen.has(id)) { seen.add(id); nodeIds.push(id); } };

for (const item of input) {
  const m = String(item).match(/([A-Za-z0-9_]+)\\s*-\\s*([A-Za-z0-9_]+)/);
  if (m) {
    addId(m[1]); addId(m[2]);
    edges.push([m[1], m[2]]);
  }
}
if (nodeIds.length === 0) throw new Error('Provide edges like (A - B), (B - C)');

const nodes = nodeIds.map((id, i) => {
  const angle = (i / nodeIds.length) * Math.PI * 2 - Math.PI / 2;
  return { id, x: Math.round(400 + 165 * Math.cos(angle)), y: Math.round(210 + 135 * Math.sin(angle)) };
});
nodes.forEach(n => addNode(n.id, n.id, n.x, n.y, '#4f8ff7'));
edges.forEach(([u, v]) => addEdge(u, v));

const cover = new Set();
for (const [u, v] of edges) {
  if (!cover.has(u) && !cover.has(v)) {
    cover.add(u);
    cover.add(v);
    setVar('picked edge', u + '–' + v);
    setVar('cover', Array.from(cover).join(', '));
    const nu = nodes.find(n => n.id === u);
    const nv = nodes.find(n => n.id === v);
    highlightNode(u);
    highlightNode(v);
    addNode(u, u, nu.x, nu.y, '#22c55e');
    addNode(v, v, nv.x, nv.y, '#22c55e');
  }
}`,
      python: `# 2-Approximation for Vertex Cover
def approx_vertex_cover(edges):
    cover = set()
    for u, v in edges:
        if u not in cover and v not in cover:
            cover.add(u)
            cover.add(v)
    return cover`,
      java: `// 2-Approximation for Vertex Cover
Set<Integer> approxVertexCover(int[][] edges) {
  Set<Integer> cover = new HashSet<>();
  for (int[] e : edges) {
    if (!cover.contains(e[0]) && !cover.contains(e[1])) {
      cover.add(e[0]); cover.add(e[1]);
    }
  }
  return cover;
}`,
      cpp: `// 2-Approximation for Vertex Cover
unordered_set<int> approxVertexCover(const vector<pair<int,int>>& edges) {
  unordered_set<int> cover;
  for (auto [u, v] : edges) {
    if (!cover.count(u) && !cover.count(v)) {
      cover.insert(u); cover.insert(v);
    }
  }
  return cover;
}`
    }
  },

  'TSP (Branch & Bound)': {
    mode: 'graph',
    category: 'Backtracking & Approx',
    inputLabel: 'Edges (u - v: w)',
    defaultInput: ['(0 - 1: 10)', '(0 - 2: 15)', '(0 - 3: 20)', '(1 - 2: 35)', '(1 - 3: 25)', '(2 - 3: 30)'],
    code: {
      javascript: `// Traveling Salesman Problem (Branch & Bound) from (u - v: w) edges
const nodeIds = [];
const seen = new Set();
const parsed = [];
const addId = (id) => { if (!seen.has(id)) { seen.add(id); nodeIds.push(id); } };

for (const item of input) {
  const m = String(item).match(/([A-Za-z0-9_]+)\\s*-\\s*([A-Za-z0-9_]+)\\s*:\\s*(\\d+(?:\\.\\d+)?)/);
  if (m) {
    addId(m[1]); addId(m[2]);
    parsed.push([m[1], m[2], Number(m[3])]);
  }
}
if (nodeIds.length < 3) throw new Error('Provide at least 3 nodes with edges (u - v: w)');

const n = nodeIds.length;
const idxOf = Object.fromEntries(nodeIds.map((id, i) => [id, i]));
const cost = Array.from({ length: n }, () => Array(n).fill(Infinity));
for (let i = 0; i < n; i++) cost[i][i] = 0;
for (const [u, v, w] of parsed) {
  cost[idxOf[u]][idxOf[v]] = w;
  cost[idxOf[v]][idxOf[u]] = w;
}

const nodes = nodeIds.map((id, i) => {
  const angle = (i / n) * Math.PI * 2 - Math.PI / 2;
  return { id, x: Math.round(400 + 165 * Math.cos(angle)), y: Math.round(210 + 135 * Math.sin(angle)) };
});
nodes.forEach(nd => addNode(nd.id, nd.id, nd.x, nd.y, '#4f8ff7'));

let bestCost = Infinity;
let bestPath = [];
const used = Array(n).fill(false);
used[0] = true;
const currPath = [0];

function bnb(u, currCost) {
  if (currCost >= bestCost) return;
  setVar('exploring', currPath.map(i => nodeIds[i]).join(' → '));
  highlightNode(nodeIds[u]);
  if (currPath.length === n) {
    if (cost[u][0] < Infinity) {
      const total = currCost + cost[u][0];
      if (total < bestCost) {
        bestCost = total;
        bestPath = [...currPath, 0];
        setVar('best cost', bestCost);
        setVar('best tour', bestPath.map(i => nodeIds[i]).join(' → '));
      }
    }
    return;
  }
  for (let v = 0; v < n; v++) {
    if (!used[v] && cost[u][v] < Infinity) {
      used[v] = true;
      currPath.push(v);
      bnb(v, currCost + cost[u][v]);
      currPath.pop();
      used[v] = false;
    }
  }
}

bnb(0, 0);
for (let i = 0; i < bestPath.length - 1; i++) {
  addEdge(nodeIds[bestPath[i]], nodeIds[bestPath[i + 1]]);
}
nodes.forEach(nd => addNode(nd.id, nd.id, nd.x, nd.y, '#22c55e'));`,
      python: `# Traveling Salesman Problem (Branch & Bound)
def tsp_bnb(cost):
    n = len(cost)
    best = [float('inf')]
    used = [False] * n
    used[0] = True
    def dfs(u, count, curr):
        if curr >= best[0]: return
        if count == n:
            best[0] = min(best[0], curr + cost[u][0])
            return
        for v in range(n):
            if not used[v]:
                used[v] = True
                dfs(v, count + 1, curr + cost[u][v])
                used[v] = False
    dfs(0, 1, 0)
    return best[0]`,
      java: `// Traveling Salesman Problem (Branch & Bound)
int best = Integer.MAX_VALUE;
void tspBnB(int[][] cost, boolean[] used, int u, int cnt, int curr) {
  if (curr >= best) return;
  if (cnt == cost.length) { best = Math.min(best, curr + cost[u][0]); return; }
  for (int v = 0; v < cost.length; v++) {
    if (!used[v]) {
      used[v] = true;
      tspBnB(cost, used, v, cnt + 1, curr + cost[u][v]);
      used[v] = false;
    }
  }
}`,
      cpp: `// Traveling Salesman Problem (Branch & Bound)
void tspBnB(const vector<vector<int>>& cost, vector<bool>& used, int u, int cnt, int curr, int& best) {
  if (curr >= best) return;
  if (cnt == (int)cost.size()) { best = min(best, curr + cost[u][0]); return; }
  for (int v = 0; v < (int)cost.size(); v++) {
    if (!used[v]) {
      used[v] = true;
      tspBnB(cost, used, v, cnt + 1, curr + cost[u][v], best);
      used[v] = false;
    }
  }
}`
    }
  }
};
