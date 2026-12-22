export type AlgoCategory =
  | 'Sorting'
  | 'Divide & Conquer'
  | 'String & Geometry'
  | 'Dynamic Programming'
  | 'Trees & Graphs'
  | 'Greedy & Shortest Path'
  | 'Advanced & Transform'
  | 'Backtracking & Approx';

export type LanguageCode = {
  javascript: string;
  python: string;
  java: string;
  cpp: string;
};

export type AlgoPreset = {
  code: LanguageCode;
  mode: 'array' | 'graph';
  category?: AlgoCategory;
  usesInput?: boolean;
  defaultInput?: (number | string)[];
  inputLabel?: string;
  inputFormat?: 'array' | 'points';
};

export const STRING_AND_DP_ALGORITHMS: Record<string, AlgoPreset> = {
  'Quick Select (kth Smallest)': {
    mode: 'array',
    category: 'Divide & Conquer',
    code: {
      javascript: `// Quick Select: Find kth smallest element without sorting the whole array
// Only partitions the subarray containing index k (0-indexed)
const k = Math.floor(input.length / 2);
setVar('k (1-based)', k + 1);
setVar('target index', k);

function partition(low, high) {
  setVar('range', '[' + low + ', ' + high + ']');
  setVar('pivot', input[high]);
  let i = low;
  for (let j = low; j < high; j++) {
    compare(j, high);
    if (input[j] <= input[high]) {
      if (i !== j) swap(i, j);
      i++;
    }
  }
  if (i !== high) swap(i, high);
  return i;
}

let low = 0, high = input.length - 1;
while (low <= high) {
  const pivotIdx = partition(low, high);
  if (pivotIdx === k) {
    markSorted(pivotIdx);
    setVar('found', input[pivotIdx]);
    break;
  }
  if (pivotIdx < k) low = pivotIdx + 1;
  else high = pivotIdx - 1;
}`,
      python: `# Quick Select: Find kth smallest element
def partition(arr, low, high):
    i = low
    for j in range(low, high):
        compare(j, high)
        if arr[j] <= arr[high]:
            if i != j:
                swap(i, j)
            i += 1
    if i != high:
        swap(i, high)
    return i

k = len(input) // 2
low, high = 0, len(input) - 1
while low <= high:
    p = partition(input, low, high)
    if p == k:
        break
    elif p < k:
        low = p + 1
    else:
        high = p - 1`,
      java: `// Quick Select: Find kth smallest element
int k = input.length / 2;
int low = 0, high = input.length - 1;
while (low <= high) {
  int i = low;
  for (int j = low; j < high; j++) {
    compare(j, high);
    if (input[j] <= input[high]) {
      if (i != j) swap(i, j);
      i++;
    }
  }
  if (i != high) swap(i, high);
  if (i == k) break;
  if (i < k) low = i + 1;
  else high = i - 1;
}`,
      cpp: `// Quick Select: Find kth smallest element
int k = input.size() / 2;
int low = 0, high = (int)input.size() - 1;
while (low <= high) {
  int i = low;
  for (int j = low; j < high; j++) {
    compare(j, high);
    if (input[j] <= input[high]) {
      if (i != j) swap(i, j);
      i++;
    }
  }
  if (i != high) swap(i, high);
  if (i == k) break;
  if (i < k) low = i + 1;
  else high = i - 1;
}`
    }
  },

  'Trie (Prefix Tree)': {
    mode: 'graph',
    category: 'String & Geometry',
    inputLabel: 'Words',
    defaultInput: ['app', 'apt', 'bat', 'bar', 'cat'],
    code: {
      javascript: `// Trie (Prefix Tree) insertion from comma-separated words
const words = input.map(w => String(w).trim()).filter(Boolean);
addNode('root', '∅', 400, 50, '#3b82f6');
setVar('words', words.join(', '));

// Build trie structure first to compute clean non-overlapping positions
const children = new Map([['root', []]]);
const isEndMap = new Map();
for (const word of words) {
  let curr = 'root';
  for (let d = 0; d < word.length; d++) {
    const ch = word[d];
    const nextId = curr + '_' + ch;
    if (!children.has(nextId)) {
      children.get(curr).push({ id: nextId, ch });
      children.set(nextId, []);
    }
    if (d === word.length - 1) isEndMap.set(nextId, true);
    curr = nextId;
  }
}

let leafRank = 0;
const coords = new Map();
function assignLayout(id, depth) {
  const kids = children.get(id) || [];
  if (kids.length === 0) {
    coords.set(id, { x: 100 + leafRank++ * 75, y: 50 + depth * 80 });
    return coords.get(id).x;
  }
  const xs = kids.map(k => assignLayout(k.id, depth + 1));
  const midX = (xs[0] + xs[xs.length - 1]) / 2;
  coords.set(id, { x: midX, y: 50 + depth * 80 });
  return midX;
}
assignLayout('root', 0);

const created = new Set(['root']);
let inserted = 0;
for (const word of words) {
  setVar('inserting', word);
  let curr = 'root';
  for (let d = 0; d < word.length; d++) {
    const ch = word[d];
    setVar('prefix', word.slice(0, d + 1));
    const nextId = curr + '_' + ch;
    if (!created.has(nextId)) {
      created.add(nextId);
      const pos = coords.get(nextId);
      addNode(nextId, ch, pos.x, pos.y, isEndMap.get(nextId) ? '#22c55e' : '#4f8ff7');
      addEdge(curr, nextId);
    }
    highlightNode(nextId);
    curr = nextId;
  }
  setVar('inserted', ++inserted + ' / ' + words.length);
}`,
      python: `# Trie (Prefix Tree)
class TrieNode:
    def __init__(self):
        self.children = {}
        self.is_end = False

def insert(root, word):
    curr = root
    for ch in word:
        if ch not in curr.children:
            curr.children[ch] = TrieNode()
        curr = curr.children[ch]
    curr.is_end = True`,
      java: `// Trie (Prefix Tree)
class TrieNode {
  TrieNode[] children = new TrieNode[26];
  boolean isEnd = false;
}
void insert(TrieNode root, String word) {
  TrieNode curr = root;
  for (char ch : word.toCharArray()) {
    int idx = ch - 'a';
    if (curr.children[idx] == null) curr.children[idx] = new TrieNode();
    curr = curr.children[idx];
  }
  curr.isEnd = true;
}`,
      cpp: `// Trie (Prefix Tree)
struct TrieNode {
  TrieNode* children[26] = {nullptr};
  bool isEnd = false;
};
void insert(TrieNode* root, const string& word) {
  TrieNode* curr = root;
  for (char ch : word) {
    int idx = ch - 'a';
    if (!curr->children[idx]) curr->children[idx] = new TrieNode();
    curr = curr->children[idx];
  }
  curr->isEnd = true;
}`
    }
  },

  'Convex Hull (Graham Scan)': {
    mode: 'graph',
    category: 'String & Geometry',
    inputLabel: 'Points (x, y)',
    inputFormat: 'points',
    defaultInput: ['(160, 220)', '(260, 100)', '(420, 90)', '(580, 190)', '(520, 320)', '(300, 340)', '(320, 200)', '(430, 210)'],
    code: {
      javascript: `// Convex Hull via Graham Scan on (x, y) coordinate pairs from input
const pts = [];
for (let i = 0; i < input.length; i++) {
  const m = String(input[i]).match(/(-?\\d+(?:\\.\\d+)?)\\s*,\\s*(-?\\d+(?:\\.\\d+)?)/);
  if (m) {
    const x = Number(m[1]);
    const y = Number(m[2]);
    pts.push({ id: 'P' + (pts.length + 1), x, y });
  }
}
setVar('points', pts.length);

pts.forEach(p => addNode(p.id, p.id + ' (' + p.x + ',' + p.y + ')', p.x, p.y, '#4f8ff7'));

// Sort by x, then y (Monotone Chain)
pts.sort((a, b) => a.x - b.x || a.y - b.y);
const cross = (o, a, b) => (a.x - o.x) * (b.y - o.y) - (a.y - o.y) * (b.x - o.x);

setVar('phase', 'Lower Hull');
const lower = [];
for (const p of pts) {
  while (lower.length >= 2 && cross(lower[lower.length - 2], lower[lower.length - 1], p) <= 0) {
    lower.pop();
  }
  lower.push(p);
  highlightNode(p.id);
}

setVar('phase', 'Upper Hull');
const upper = [];
for (let i = pts.length - 1; i >= 0; i--) {
  const p = pts[i];
  while (upper.length >= 2 && cross(upper[upper.length - 2], upper[upper.length - 1], p) <= 0) {
    upper.pop();
  }
  upper.push(p);
  highlightNode(p.id);
}

const hull = lower.slice(0, -1).concat(upper.slice(0, -1));
setVar('phase', 'Complete');
setVar('hull vertices', hull.map(h => h.id).join(' → '));
for (let i = 0; i < hull.length; i++) {
  const a = hull[i], b = hull[(i + 1) % hull.length];
  addNode(a.id, a.id + ' (' + a.x + ',' + a.y + ')', a.x, a.y, '#22c55e');
  addEdge(a.id, b.id);
}`,
      python: `# Convex Hull (Monotone Chain)
def cross(o, a, b):
    return (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0])

def convex_hull(points):
    points = sorted(set(points))
    lower, upper = [], []
    for p in points:
        while len(lower) >= 2 and cross(lower[-2], lower[-1], p) <= 0:
            lower.pop()
        lower.append(p)
    for p in reversed(points):
        while len(upper) >= 2 and cross(upper[-2], upper[-1], p) <= 0:
            upper.pop()
        upper.append(p)
    return lower[:-1] + upper[:-1]`,
      java: `// Convex Hull Cross Product helper
long cross(int[] o, int[] a, int[] b) {
  return (long)(a[0] - o[0]) * (b[1] - o[1]) - (long)(a[1] - o[1]) * (b[0] - o[0]);
}`,
      cpp: `// Convex Hull Cross Product helper
long long cross(Point o, Point a, Point b) {
  return (long long)(a.x - o.x) * (b.y - o.y) - (long long)(a.y - o.y) * (b.x - o.x);
}`
    }
  },

  'Closest-Pair Problem': {
    mode: 'graph',
    category: 'String & Geometry',
    inputLabel: 'Points (x, y)',
    inputFormat: 'points',
    defaultInput: ['(160, 120)', '(290, 260)', '(320, 230)', '(520, 140)', '(610, 310)', '(210, 340)'],
    code: {
      javascript: `// Closest-Pair of Points in 2D from (x, y) input pairs
const pts = [];
for (let i = 0; i < input.length; i++) {
  const m = String(input[i]).match(/(-?\\d+(?:\\.\\d+)?)\\s*,\\s*(-?\\d+(?:\\.\\d+)?)/);
  if (m) {
    const id = String.fromCharCode(65 + pts.length);
    pts.push({ id, x: Number(m[1]), y: Number(m[2]) });
  }
}
pts.forEach(p => addNode(p.id, p.id + ' (' + p.x + ',' + p.y + ')', p.x, p.y, '#4f8ff7'));

let bestDist = Infinity, bestA = pts[0], bestB = pts[1];
for (let i = 0; i < pts.length; i++) {
  for (let j = i + 1; j < pts.length; j++) {
    const d = Math.hypot(pts[i].x - pts[j].x, pts[i].y - pts[j].y);
    setVar('checking', pts[i].id + '–' + pts[j].id);
    setVar('dist', d.toFixed(1));
    highlightNode(pts[i].id);
    highlightNode(pts[j].id);
    if (d < bestDist) {
      bestDist = d;
      bestA = pts[i];
      bestB = pts[j];
      setVar('best pair', bestA.id + '–' + bestB.id);
      setVar('min dist', bestDist.toFixed(1));
    }
  }
}

if (bestA && bestB) {
  addNode(bestA.id, bestA.id + ' (' + bestA.x + ',' + bestA.y + ')', bestA.x, bestA.y, '#22c55e');
  addNode(bestB.id, bestB.id + ' (' + bestB.x + ',' + bestB.y + ')', bestB.x, bestB.y, '#22c55e');
  addEdge(bestA.id, bestB.id);
}`,
      python: `# Closest-Pair Problem (Divide & Conquer)
import math
def closest_pair(pts):
    pts.sort()
    def solve(p):
        if len(p) <= 3:
            return min(math.dist(p[i], p[j]) for i in range(len(p)) for j in range(i + 1, len(p)))
        mid = len(p) // 2
        d = min(solve(p[:mid]), solve(p[mid:]))
        strip = [pt for pt in p if abs(pt[0] - p[mid][0]) < d]
        strip.sort(key=lambda x: x[1])
        for i in range(len(strip)):
            for j in range(i + 1, min(i + 7, len(strip))):
                d = min(d, math.dist(strip[i], strip[j]))
        return d
    return solve(pts)`,
      java: `// Closest Pair distance helper
double dist(int[] a, int[] b) {
  return Math.hypot(a[0] - b[0], a[1] - b[1]);
}`,
      cpp: `// Closest Pair distance helper
double dist(Point a, Point b) {
  return hypot(a.x - b.x, a.y - b.y);
}`
    }
  },

  'Matrix-Chain Multiplication': {
    mode: 'graph',
    category: 'Dynamic Programming',
    inputLabel: 'Dimensions',
    defaultInput: [10, 30, 5, 60, 15],
    code: {
      javascript: `// Matrix-Chain Multiplication Optimal Parenthesization Tree
const dims = input.map(Number).filter(x => !isNaN(x) && x > 0);
const n = dims.length - 1;
setVar('dims', dims.join('×'));
if (n < 1) throw new Error('Provide at least 2 dimensions');
const dp = Array.from({ length: n }, () => Array(n).fill(0));
const split = Array.from({ length: n }, () => Array(n).fill(0));

for (let len = 2; len <= n; len++) {
  for (let i = 0; i <= n - len; i++) {
    const j = i + len - 1;
    dp[i][j] = Infinity;
    for (let k = i; k < j; k++) {
      const cost = dp[i][k] + dp[k + 1][j] + dims[i] * dims[k + 1] * dims[j + 1];
      if (cost < dp[i][j]) {
        dp[i][j] = cost;
        split[i][j] = k;
      }
    }
  }
}
setVar('min multiplications', dp[0][n - 1]);

function buildTree(i, j, x, y, spread) {
  const id = 'M' + i + '_' + j;
  const label = i === j ? 'A' + (i + 1) : dp[i][j];
  addNode(id, label, x, y, i === j ? '#22c55e' : '#4f8ff7');
  highlightNode(id);
  if (i < j) {
    const k = split[i][j];
    const leftId = buildTree(i, k, x - spread, y + 85, spread * 0.55);
    const rightId = buildTree(k + 1, j, x + spread, y + 85, spread * 0.55);
    addEdge(id, leftId);
    addEdge(id, rightId);
  }
  return id;
}

buildTree(0, n - 1, 400, 60, 160);`,
      python: `# Matrix-Chain Multiplication
def matrix_chain_order(p):
    n = len(p) - 1
    dp = [[0] * n for _ in range(n)]
    for L in range(2, n + 1):
        for i in range(n - L + 1):
            j = i + L - 1
            dp[i][j] = float('inf')
            for k in range(i, j):
                dp[i][j] = min(dp[i][j], dp[i][k] + dp[k + 1][j] + p[i] * p[k + 1] * p[j + 1])
    return dp[0][n - 1]`,
      java: `// Matrix-Chain Multiplication
int matrixChainOrder(int[] p) {
  int n = p.length - 1;
  int[][] dp = new int[n][n];
  for (int len = 2; len <= n; len++) {
    for (int i = 0; i <= n - len; i++) {
      int j = i + len - 1;
      dp[i][j] = Integer.MAX_VALUE;
      for (int k = i; k < j; k++) {
        dp[i][j] = Math.min(dp[i][j], dp[i][k] + dp[k + 1][j] + p[i] * p[k + 1] * p[j + 1]);
      }
    }
  }
  return dp[0][n - 1];
}`,
      cpp: `// Matrix-Chain Multiplication
int matrixChainOrder(const vector<int>& p) {
  int n = p.size() - 1;
  vector<vector<int>> dp(n, vector<int>(n, 0));
  for (int len = 2; len <= n; len++) {
    for (int i = 0; i <= n - len; i++) {
      int j = i + len - 1;
      dp[i][j] = INT_MAX;
      for (int k = i; k < j; k++) {
        dp[i][j] = min(dp[i][j], dp[i][k] + dp[k + 1][j] + p[i] * p[k + 1] * p[j + 1]);
      }
    }
  }
  return dp[0][n - 1];
}`
    }
  },

  'Optimal Binary Search Tree': {
    mode: 'graph',
    category: 'Dynamic Programming',
    inputLabel: 'Keys (key: freq)',
    defaultInput: ['(10: 34)', '(20: 8)', '(30: 50)', '(40: 21)', '(50: 15)'],
    code: {
      javascript: `// Optimal Binary Search Tree (OBST) from (key: freq) pairs
const pairs = [];
for (const item of input) {
  const m = String(item).match(/(-?\\d+(?:\\.\\d+)?)\\s*:\\s*(\\d+(?:\\.\\d+)?)/);
  if (m) pairs.push({ key: Number(m[1]), freq: Number(m[2]) });
}
pairs.sort((a, b) => a.key - b.key);
const keys = pairs.map(p => p.key);
const freq = pairs.map(p => p.freq);
const n = keys.length;
setVar('keys', keys.join(', '));
if (n === 0) throw new Error('Provide (key: freq) pairs');
const cost = Array.from({ length: n }, () => Array(n).fill(0));
const root = Array.from({ length: n }, () => Array(n).fill(0));

for (let i = 0; i < n; i++) {
  cost[i][i] = freq[i];
  root[i][i] = i;
}

for (let L = 2; L <= n; L++) {
  for (let i = 0; i <= n - L; i++) {
    const j = i + L - 1;
    cost[i][j] = Infinity;
    const sum = freq.slice(i, j + 1).reduce((a, b) => a + b, 0);
    for (let r = i; r <= j; r++) {
      const c = (r > i ? cost[i][r - 1] : 0) + (r < j ? cost[r + 1][j] : 0) + sum;
      if (c < cost[i][j]) {
        cost[i][j] = c;
        root[i][j] = r;
      }
    }
  }
}
setVar('optimal cost', cost[0][n - 1]);
setVar('root key', keys[root[0][n - 1]]);

function buildOBST(i, j, x, y, spread) {
  if (i > j) return null;
  const r = root[i][j];
  const id = 'K' + keys[r];
  addNode(id, keys[r], x, y, '#4f8ff7');
  highlightNode(id);
  const leftId = buildOBST(i, r - 1, x - spread, y + 80, spread * 0.55);
  const rightId = buildOBST(r + 1, j, x + spread, y + 80, spread * 0.55);
  if (leftId) addEdge(id, leftId);
  if (rightId) addEdge(id, rightId);
  return id;
}

buildOBST(0, n - 1, 400, 60, 150);`,
      python: `# Optimal Binary Search Tree (OBST)
def obst(keys, freq):
    n = len(keys)
    cost = [[0] * n for _ in range(n)]
    for i in range(n):
        cost[i][i] = freq[i]
    for L in range(2, n + 1):
        for i in range(n - L + 1):
            j = i + L - 1
            cost[i][j] = float('inf')
            s = sum(freq[i:j + 1])
            for r in range(i, j + 1):
                c = (cost[i][r - 1] if r > i else 0) + (cost[r + 1][j] if r < j else 0) + s
                cost[i][j] = min(cost[i][j], c)
    return cost[0][n - 1]`,
      java: `// Optimal Binary Search Tree (OBST)
int obst(int[] freq, int n) {
  int[][] cost = new int[n][n];
  for (int i = 0; i < n; i++) cost[i][i] = freq[i];
  for (int L = 2; L <= n; L++) {
    for (int i = 0; i <= n - L; i++) {
      int j = i + L - 1, sum = 0;
      for (int k = i; k <= j; k++) sum += freq[k];
      cost[i][j] = Integer.MAX_VALUE;
      for (int r = i; r <= j; r++) {
        int c = (r > i ? cost[i][r - 1] : 0) + (r < j ? cost[r + 1][j] : 0) + sum;
        cost[i][j] = Math.min(cost[i][j], c);
      }
    }
  }
  return cost[0][n - 1];
}`,
      cpp: `// Optimal Binary Search Tree (OBST)
int obst(const vector<int>& freq) {
  int n = freq.size();
  vector<vector<int>> cost(n, vector<int>(n, 0));
  for (int i = 0; i < n; i++) cost[i][i] = freq[i];
  for (int L = 2; L <= n; L++) {
    for (int i = 0; i <= n - L; i++) {
      int j = i + L - 1, sum = 0;
      for (int k = i; k <= j; k++) sum += freq[k];
      cost[i][j] = INT_MAX;
      for (int r = i; r <= j; r++) {
        int c = (r > i ? cost[i][r - 1] : 0) + (r < j ? cost[r + 1][j] : 0) + sum;
        cost[i][j] = min(cost[i][j], c);
      }
    }
  }
  return cost[0][n - 1];
}`
    }
  }
};
