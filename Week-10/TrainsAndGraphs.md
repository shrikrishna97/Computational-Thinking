# **Week 10 - Graphs: Routes, Paths & Edge-Labelled Graphs**

---

## 1. Graphs — Trains & Direct Routes

### 1.1 The Train Dataset Representation

In the **Train dataset**, we have information about trains and stations:
* Each **train** has a route list of stations.
* Each **station** has a route list of trains passing through it.

To compute pairs of stations connected by a direct train, we represent the start and end station of each train `t` in a **nested dictionary**:
* `trains[t][start]` — starting station of train `t`.
* `trains[t][end]` — ending station of train `t`.

---

### 1.2 Finding Direct Routes (`DirectRoutes`)

**Problem:** Find pairs of stations `A` and `B` such that a train starts at `A` and ends at `B`.

**Approach:**
1. Compile the unique list of stations from `trains` (using a dictionary `stations` so duplicates are automatically avoided).
2. Create an `n x n` matrix `direct` (initialized to `0`) to record direct routes.
3. Map each station name to a row/column index (`0` to `n - 1`) in `stnindex`.
4. Populate the matrix: `direct[i][j] = 1` if a train starts at `i` and ends at `j`.

```plaintext
Procedure DirectRoutes(trains)
    stations = {}
    foreach t in keys(trains) {
        stations[trains[t][start]] = True
        stations[trains[t][end]] = True
    }
    n = length(keys(stations))
    direct = CreateMatrix(n, n)
    stnindex = {}
    i = 0
    foreach s in keys(stations) {
        stnindex[s] = i
        i = i + 1
    }
    foreach t in keys(trains) {
        i = stnindex[trains[t][start]]
        j = stnindex[trains[t][end]]
        direct[i][j] = 1
    }
    return(direct)
End DirectRoutes
```

> `direct[i][j] = 1` means there is at least one direct train from station `i` to station `j`; `0` means there is no direct train.

---

## 2. Multi-Hop Routes & Transitive Closure

### 2.1 Exact One-Hop Routes (`OneHop`)

**Problem:** Find stations `A` and `B` such that you can reach `B` from `A` by **changing one train**.

**Approach:**
* Iterate through all pairs `(i, j)` and every intermediate station `k`.
* Set `onehop[i][j] = 1` if there is a direct train from `i` to `k` **and** a direct train from `k` to `j`.

```plaintext
Procedure OneHop(direct)
    n = length(keys(direct))
    onehop = CreateMatrix(n, n)
    foreach i in rows(direct) {
        foreach j in columns(direct) {
            foreach k in columns(direct) {
                if (direct[i][k] == 1 and
                    direct[k][j] == 1) {
                    onehop[i][j] = 1
                }
            }
        }
    }
    return(onehop)
End OneHop
```

---

### 2.2 At Most One-Hop Routes (`WithinOneHop`)

In practice, it is more useful to let `onehop[i][j]` mean **"connected with at most one hop"** (either directly or by changing one train).

* Initialize `onehop[i][j] = direct[i][j]` to include all direct routes before checking intermediate stations `k`.

```plaintext
Procedure WithinOneHop(direct)
    n = length(keys(direct))
    onehop = CreateMatrix(n, n)
    foreach i in rows(direct) {
        foreach j in columns(direct) {
            onehop[i][j] = direct[i][j]
            foreach k in columns(direct) {
                if (direct[i][k] == 1 and
                    direct[k][j] == 1) {
                    onehop[i][j] = 1
                }
            }
        }
    }
    return(onehop)
End WithinOneHop
```

---

### 2.3 Two-Hop Routes (`WithinTwoHops`)

**Problem:** Find stations `A` and `B` such that you can reach `B` from `A` by changing **at most two trains**.

**Approach:**
* Extend a route with at most one hop from `i` to `k` (`onehop[i][k] == 1`) by a direct train from `k` to `j` (`direct[k][j] == 1`).
* Initialize `twohops[i][j] = onehop[i][j]` so all 0-hop and 1-hop routes are preserved.

```plaintext
Procedure WithinTwoHops(direct, onehop)
    n = length(keys(direct))
    twohops = CreateMatrix(n, n)
    foreach i in rows(direct) {
        foreach j in columns(direct) {
            twohops[i][j] = onehop[i][j]
            foreach k in columns(direct) {
                if (onehop[i][k] == 1 and
                    direct[k][j] == 1) {
                    twohops[i][j] = 1
                }
            }
        }
    }
    return(twohops)
End WithinTwoHops
```

---

### 2.4 Extending to `n` Hops (`OneMoreHop`)

Let `nhops` record connections from station `A` to station `B` by changing **at most `n` trains**. To extend `nhops` to allow **one more hop** (`n + 1` hops):

* Combine `direct` and `nhops`.
* Extend an `n`-hop route from `i` to `k` (`nhops[i][k] == 1`) by a direct train from `k` to `j` (`direct[k][j] == 1`).

```plaintext
Procedure OneMoreHop(direct, nhops)
    n = length(keys(direct))
    onemorehop = CreateMatrix(n, n)
    foreach i in rows(direct) {
        foreach j in columns(direct) {
            onemorehop[i][j] = nhops[i][j]
            foreach k in columns(direct) {
                if (nhops[i][k] == 1 and
                    direct[k][j] == 1) {
                    onemorehop[i][j] = 1
                }
            }
        }
    }
    return(onemorehop)
End OneMoreHop
```

---

### 2.5 Discovering Paths & Transitive Closure

* **Path:** A sequence of edges from `A` to `B`.
  * A direct edge is a path of length `1`.
  * `OneMoreHop` extends paths of length `n` to paths of length `n + 1`.
* **Maximum path length (`N` nodes):**
  * The shortest path from `A` to `B` has **at most `N - 1` edges**.
  * Any longer path would visit a node twice — creating an unnecessary **loop**.
* **Transitive Closure:**
  * The set of all pairs of nodes `(A, B)` connected by a path of any length.
  * Compute it by repeating `OneMoreHop` `N - 1` times starting with `direct`.

#### Visual Example: Hops & Path Length (`N = 5` Stations)

```plaintext
  +-------------+  direct   +--------------+  direct   +--------------+
  | Kolkata (0) | --------> | Varanasi (1) | --------> |  Kanpur (2)  |
  +-------------+           +--------------+           +--------------+
         ^                         |                          |
         |                         | direct                   | direct
         | direct                  +----------------+         |
         |                                          v         v
  +--------------+          direct           +-----------------+
  |  Bikaner (4) | <------------------------ |  New Delhi (3)  |
  +--------------+                           +-----------------+
```

* `KOL -> VAR`: reachable in **0 hops** (1 direct edge).
* `KOL -> KNP`: reachable in **1 hop** (`KOL -> VAR -> KNP`, 2 edges).
* `KOL -> BKN`: reachable in **2 hops** (`KOL -> VAR -> NDL -> BKN`, 3 edges).
* `KNP -> VAR`: takes **3 hops** (`KNP -> NDL -> BKN -> KOL -> VAR`, 4 edges = `N - 1`). Any longer path revisits a station (a loop).

---

## 3. Edge-Labelled Graphs

Previously, our graph matrix only stored `1` (edge exists) or `0` (no edge). By replacing `1` with extra information, we create an **edge-labelled graph**.

### 3.1 Storing Train Names on Edges (`LabelledDirectRoutes`)

**Problem:** Keep track of *which* trains directly connect each pair of stations.

**Approach:**
* Each entry `direct[r][c]` in the matrix is now a **dictionary** instead of `0` or `1`.
* Initialize every cell to an empty dictionary `{}` (meaning no direct connection).
* For each train `t` going from `i` to `j`, add `t` as a key: `direct[i][j][t] = True`.

```plaintext
Procedure LabelledDirectRoutes(trains)
    stations = {}
    foreach t in keys(trains) {
        stations[trains[t][start]] = True
        stations[trains[t][end]] = True
    }
    n = length(keys(stations))
    direct = CreateMatrix(n, n)
    stnindex = {}
    i = 0
    foreach s in keys(stations) {
        stnindex[s] = i
        i = i + 1
    }
    foreach r in rows(direct) {
        foreach c in columns(direct) {
            direct[r][c] = {}
        }
    }
    foreach t in keys(trains) {
        i = stnindex[trains[t][start]]
        j = stnindex[trains[t][end]]
        direct[i][j][t] = True
    }
    return(direct)
End LabelledDirectRoutes
```

> Information about the trains is recorded as a **label on the edge** — making this an **edge-labelled graph**.

---

### 3.2 Shortest Direct Distances (`DirectDistance`)

**Problem:** Trains may take different routes between the same pair of stations. Record the **shortest distance** by direct trains.

**Setup:**
* Add an extra key `trains[t][distance]` storing the distance train `t` travels.
* Build the edge-labelled graph `directdist`:
  * `directdist[i][j]` is the **shortest direct distance** between `i` and `j`.
  * Label `0` indicates **no direct train**.

**Logic:**
* When we discover a direct route for the first time (`directdist[i][j] == 0`), set `directdist[i][j] = trains[t][distance]`.
* If we find another direct route between an already connected pair, update the distance to the minimum using `min()`.

```plaintext
Procedure DirectDistance(trains)
    ... // Compile stations, create directdist = CreateMatrix(n, n), build stn2idx
    foreach t in keys(trains) {
        i = stn2idx[trains[t][start]]
        j = stn2idx[trains[t][end]]
        if (directdist[i][j] == 0) {
            directdist[i][j] = trains[t][distance]
        }
        else {
            directdist[i][j] = min(directdist[i][j], trains[t][distance])
        }
    }
    return(directdist)
End DirectDistance
```

---

### 3.3 One-Hop & Shortest Path Distances (`OneHopDistance`)

**Problem:** Extend the direct distance matrix to include one-hop routes and record the minimum distance between each pair of stations.

**Approach:**
1. Start with the matrix of direct distances: `onehopdist[i][j] = directdist[i][j]`.
2. For each intermediate station `k`, check if both `directdist[i][k] > 0` and `directdist[k][j] > 0`.
3. Compute `newdist = directdist[i][k] + directdist[k][j]`.
4. Update `onehopdist[i][j]`:
   * If `onehopdist[i][j] > 0` (a route was already known), take `min(newdist, onehopdist[i][j])`.
   * Otherwise (`onehopdist[i][j] == 0`), set `onehopdist[i][j] = newdist`.

```plaintext
Procedure OneHopDistance(directdist)
    n = length(keys(directdist))
    onehopdist = CreateMatrix(n, n)
    foreach i in rows(directdist) {
        foreach j in columns(directdist) {
            onehopdist[i][j] = directdist[i][j]
            foreach k in columns(directdist) {
                if (directdist[i][k] > 0 and
                    directdist[k][j] > 0) {
                    newdist = directdist[i][k] + directdist[k][j]
                    if (onehopdist[i][j] > 0) {
                        onehopdist[i][j] = min(newdist, onehopdist[i][j])
                    }
                    else {
                        onehopdist[i][j] = newdist
                    }
                }
            }
        }
    }
    return(onehopdist)
End OneHopDistance
```

> Just like `OneMoreHop` computes the transitive closure by repeating `N - 1` times, iterating this distance update finds the **length of the shortest path** between every pair of stations.

#### Visual Example: Edge Labels (Trains vs Shortest Distance)

```plaintext
  +-------------+   T101 (667 km), T102 (710 km)   +--------------+
  | Kolkata (0) | -------------------------------> | Varanasi (1) |
  +-------------+    Train dict: {T101, T102}      +--------------+
                     DirectDistance: 667 km          |          |
                                           347 km    |          | 820 km
                                           (T203)    |          | (T206 direct)
                                                     v          |
                                              +------------+    |
                                              | Kanpur (2) |    |
                                              +------------+    |
                                                     |          |
                                           439 km    |          |
                                           (T304)    v          v
                                              +-------------------+
                                              |   New Delhi (3)   |
                                              +-------------------+
                                  1-hop (VAR -> KNP -> NDL) = 786 km < 820 km
```

* **Train-labelled edge (`LabelledDirectRoutes`):** `direct[0][1] = {"T101": True, "T102": True}`.
* **Direct distance (`DirectDistance`):** `directdist[0][1] = min(667, 710) = 667`, and `directdist[1][3] = 820`.
* **One-hop distance (`OneHopDistance`):** Via `KNP`, `newdist = 347 + 439 = 786 < 820`, so `onehopdist[1][3]` updates to `786`.

---

## 4. Summary Comparison

| Graph Type | Matrix Entry `M[i][j]` | Meaning of "No Edge" | Update Rule for Multi-Hop |
| :--- | :--- | :--- | :--- |
| **Unlabelled (`direct`)** | `1` or `0` | `0` | Set to `1` if `nhops[i][k] == 1` and `direct[k][j] == 1` |
| **Train-Labelled** | Dictionary of train IDs | `{}` (empty dictionary) | Add key `M[i][j][t] = True` |
| **Distance-Labelled (`directdist`)** | Shortest distance | `0` | Take `min(current, newdist)` when `> 0`; else set to `newdist` |

---

## 5. Quick Review Cheat Sheet

```
+-----------------------------------------------------------------------------+
|                GRAPHS, PATHS & EDGE LABELS (WEEK 10) CHEAT SHEET            |
+-----------------------------------------------------------------------------+
| 1. Direct Routes      : Map stations to indices 0..n-1; direct[i][j] = 1.   |
| 2. OneHop(direct)     : Exact 1-hop; direct[i][k]==1 & direct[k][j]==1.     |
| 3. WithinOneHop       : At most 1 hop; sets onehop[i][j] = direct[i][j].    |
| 4. OneMoreHop         : Extends nhops (n hops) using direct -> n+1 hops.    |
| 5. Path & Loops       : Shortest path in N-node graph has <= N - 1 edges.   |
| 6. Transitive Closure : All reachable pairs; repeat OneMoreHop N - 1 times. |
| 7. Edge-Labelled Graph: Replace 1 in matrix with extra info (label).        |
| 8. Train Labels       : direct[i][j] = {}; add trains via direct[i][j][t]=T.|
| 9. DirectDistance     : Shortest direct distance (0 = no direct train).     |
| 10. OneHopDistance    : Updates min distance via intermediate k; iterate    |
|                         like transitive closure for shortest path length.   |
+-----------------------------------------------------------------------------+
```
