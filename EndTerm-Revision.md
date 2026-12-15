# **CT Quick Notes (Weeks 9 – 11)**

---

## **WEEK 9 — Matrices & Graphs**

### 🔹 **Matrices Using Nested Dictionaries**

* A **matrix** is a 2D table with `m` rows and `n` columns, indexed from `0` (`0 <= i <= m - 1`, `0 <= j <= n - 1`).
* Implemented as a nested dictionary: **outer key = row**, **inner key = column**.

```plaintext
Procedure CreateMatrix(rows, cols)
    mat = {}
    i = 0
    while (i < rows) {
        mat[i] = {}
        j = 0
        while (j < cols) {
            mat[i][j] = 0
            j = j + 1
        }
        i = i + 1
    }
    return(mat)
End CreateMatrix
```

* **Row-wise iteration:** `foreach r in rows(m) { foreach c in columns(m) { ... } }`
* **Column-wise iteration:** `foreach c in columns(m) { foreach r in rows(m) { ... } }`

---

### 🔹 **Representing Graphs as Matrices**

* `M[i][j] = 1` means there is a directed edge from `i` to `j`; `0` means no edge.
* **Mentoring Graph (`CreateMentorGraph`):** `mentorGraph[i][j] = 1` if `10 <= marks[i] - marks[j] <= 20` (directed).
* **Pairing Study Groups:** `i` mentors `j` in Maths AND `j` mentors `i` in Physics, with `not(isKey(paired, i)) and not(isKey(paired, j))` so each student is paired at most once.
* **Popular Students:** Count unique incoming mentors across subjects using a dictionary `mentors[j][i] = True`, then `length(keys(mentors[j]))`.
* **Similarity Graph (`CreateSimilarityGraph`):** `abs(marks[i] - marks[j]) <= 10` in all subjects (symmetric / undirected).

---

## **WEEK 10 — Trains, Hops, Transitive Closure & Edge Labels**

### 🔹 **Multi-Hop Routes**

* **`DirectRoutes(trains)`:** Maps unique stations to `0..n-1` and sets `direct[i][j] = 1` if a train starts at `i` and ends at `j`.
* **`OneHop(direct)` (Exact 1 hop):** Sets `onehop[i][j] = 1` if `direct[i][k] == 1 and direct[k][j] == 1` for some intermediate `k`.
* **`WithinOneHop(direct)` (At most 1 hop):** Initializes `onehop[i][j] = direct[i][j]` before checking intermediate `k`.
* **`WithinTwoHops(direct, onehop)`:** Initializes `twohops[i][j] = onehop[i][j]` and checks `onehop[i][k] == 1 and direct[k][j] == 1`.
* **`OneMoreHop(direct, nhops)`:** Generalizes extending `n` hops to `n + 1` hops using a new matrix `onemorehop` (never mutating `nhops` in place).

---

### 🔹 **Paths & Transitive Closure**

* A **path** is a sequence of edges; a direct edge has length `1`.
* In an `N`-node graph, the shortest path between any two nodes has **at most `N - 1` edges** (longer paths revisit a node and form an unnecessary loop).
* **Transitive closure:** Repeat `OneMoreHop` `N - 1` times starting from `direct`.

---

### 🔹 **Edge-Labelled Graphs**

| Graph | What `M[i][j]` Stores | Empty / No Edge | Multi-Hop Update |
| :--- | :--- | :--- | :--- |
| **`LabelledDirectRoutes`** | Dictionary of train IDs (`direct[i][j][t] = True`) | `{}` | Add each train key `t` |
| **`DirectDistance`** | Shortest direct train distance | `0` | First route sets distance; later routes take `min()` |
| **`OneHopDistance`** | Shortest distance via at most 1 hop | `0` | Compute `newdist = directdist[i][k] + directdist[k][j]`; take `min()` when `> 0` |

---

## **WEEK 11 — Recursion, BFS & DFS**

### 🔹 **Recursion**

Every recursive procedure needs:
1. **Base Case:** Simplest instance solved directly (so recursion terminates).
2. **Recursive Step:** Reduces the problem toward the base case.

```plaintext
Procedure Factorial(n)
    if (n == 0) { return(1) }
    else { return(n * Factorial(n - 1)) }
End Factorial

Procedure Listsum(l)
    if (l == []) { return(0) }
    else { return(first(l) + Listsum(rest(l))) }
End Listsum
```

---

### 🔹 **BFS vs DFS**

| Strategy | Data Structure | Order | Behaviour |
| :--- | :--- | :--- | :--- |
| **BFS (Breadth First Search)** | **Queue** (`FIFO`) | Level by level | Explores all neighbours at distance `1`, then `2`, etc. |
| **DFS (Depth First Search)** | **Stack** (`LIFO`) / Recursion | Deepest first | Explores a branch completely, then backtracks one step at a time |

```plaintext
Procedure DFS(graph, visited, i)
    visited[i] = True
    foreach j in columns(graph) {
        if (graph[i][j] == 1 and not(isKey(visited, j))) {
            visited = DFS(graph, visited, j)
        }
    }
    return(visited)
End DFS
```

---

# **Overall Summary (Weeks 9–11)**

| Topic | Key Idea |
| :--- | :--- |
| **Matrices (W9)** | Nested dictionaries `mat[row][col]` initialized via `CreateMatrix(rows, cols)` |
| **Graph Relationships (W9)** | Mentoring (`10 <= diff <= 20`), pairing, deduplicated popularity, similarity (`abs <= 10`) |
| **Reachability & Hops (W10)** | `DirectRoutes`, `WithinOneHop`, `WithinTwoHops`, `OneMoreHop` (`N - 1` steps for transitive closure) |
| **Edge-Labelled Graphs (W10)** | Replace `1` with train dictionaries `{t: True}` or shortest distances (`DirectDistance`, `OneHopDistance`) |
| **Recursion (W11)** | Base case + smaller recursive subproblem using internal call stack |
| **Graph Search (W11)** | `BFS` uses Queue (FIFO, level order); `DFS` uses Recursion/Stack (LIFO) + `visited` dictionary |
