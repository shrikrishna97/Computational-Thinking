# **Week 9 - Matrices & Graphs**

---

## 1. Collections Recap

| Collection | Access Type | Description |
| :--- | :--- | :--- |
| **List** | No random access | A sequence of values. To get value at position `i`, start at the beginning and scan `i - 1` elements. |
| **Dictionary** | Random access | Stores key-value pairs. Keys can be arbitrary values. |
| **Matrix** | Random access | Two dimensional table with `m` rows and `n` columns. Access any element using `matrix[i][j]`. |

> By convention, rows and columns are numbered from `0`.  
> `0 <= i <= m - 1`, `0 <= j <= n - 1`

---

## 2. Introducing Matrices

### 2.1 Implementing Matrices Using Nested Dictionaries

Dictionaries support random access. We can create a **nested dictionary** to represent a matrix:
* **Outer key** corresponds to rows.
* **Inner key** corresponds to columns.

#### `CreateMatrix(rows, cols)` Procedure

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
end CreateMatrix
```

**Usage:**
```plaintext
mymatrix = CreateMatrix(30, 45)
```

---

### 2.2 Processing Matrices

Typically we need to process all elements, either **row by row** or **column by column**.

#### Row-wise Processing:
```plaintext
for each row i of mymatrix {
    for each column j of mymatrix {
        Do something with mymatrix[i][j]
    }
}
```

#### Column-wise Processing:
```plaintext
for each column j of mymatrix {
    for each row i of mymatrix {
        Do something with mymatrix[i][j]
    }
}
```

---

### 2.3 Iterating Through a Matrix

* **Row indices** are keys of the outer dictionary.
* **Column indices** are keys of the first (any) row.
* `keys(d)` produces a list in **arbitrary order**.
* Assume a suitable `sort()` procedure — `sort(keys(d))` gives ascending order.

#### Using `keys()` and `sort()`:
```plaintext
foreach r in sort(keys(mymatrix)) {
    foreach c in sort(keys(mymatrix[0])) {
        Do something with mymatrix[r][c]
    }
}
```

#### Using `rows()` and `columns()` for Readability:

To improve readability, we use `rows()` and `columns()`:

```plaintext
foreach r in rows(mymatrix) {
    foreach c in columns(mymatrix) {
        Do something with mymatrix[r][c]
    }
}
```

Can also process a matrix **column-wise**:
```plaintext
foreach c in columns(mymatrix) {
    foreach r in rows(mymatrix) {
        Do something with mymatrix[r][c]
    }
}
```

---

## 3. Working with Graphs

### 3.1 Representing Graphs as Matrices

Graphs are a useful way to represent **relationships**.

* Add an edge from `i` to `j` if `i` is related to `j`.
* Use matrices to represent graphs:
  * `M[i][j] = 1` — there is an edge from `i` to `j`.
  * `M[i][j] = 0` — there is no edge from `i` to `j`.

---

### 3.2 Mentoring Graph

**Problem:** Student A can mentor student B in a subject if A has higher marks, but not too much higher. The difference is between 10 and 20 marks.

#### Step 1: Read Marks into a Dictionary

```plaintext
Procedure ReadMarks(subj)
    marks = {}
    while (Table 1 has more rows) {
        Read the first row X in Table 1
        marks[X.Seqno] = X.subj
        Move X to Table 2
    }
    return(marks)
end ReadMarks
```

**Usage:**
```plaintext
mathMarks = ReadMarks(Mathematics)
```

#### Step 2: Create a Mentoring Graph

```plaintext
Procedure CreateMentorGraph(marks)
    n = length(keys(marks))
    mentorGraph = CreateMatrix(n, n)
    foreach i in keys(marks) {
        foreach j in keys(marks) {
            ijMarksDiff = marks[i] - marks[j]
            if (10 <= ijMarksDiff and ijMarksDiff <= 20) {
                mentorGraph[i][j] = 1
            }
        }
    }
    return(mentorGraph)
end CreateMentorGraph
```

> `mentorGraph[i][j] = 1` means student `i` can mentor student `j` (i.e., `i` scored 10 to 20 marks more than `j`).

---

### 3.3 Pairing Students in Study Groups

**Problem:** A can mentor student B in one subject and B can mentor A in the other. We want to pair students for Maths and Physics study groups.

**Approach:**
* Create mentoring graphs for each subject.
* Use the mentoring graphs to pair off students.

```plaintext
mathMarks = ReadMarks(Mathematics)
phyMarks = ReadMarks(Physics)
mathMentorGraph = CreateMentorGraph(mathMarks)
phyMentorGraph = CreateMentorGraph(phyMarks)

paired = {}
foreach i in rows(mathMentorGraph) {
    foreach j in columns(mathMentorGraph) {
        if (mathMentorGraph[i][j] == 1 and
            phyMentorGraph[j][i] == 1 and
            not(isKey(paired, i)) and
            not(isKey(paired, j))) {
            paired[i] = j
            paired[j] = i
        }
    }
}
```

* `mathMentorGraph[i][j] == 1` — `i` can mentor `j` in Maths.
* `phyMentorGraph[j][i] == 1` — `j` can mentor `i` in Physics.
* `not(isKey(paired, i))` and `not(isKey(paired, j))` — both students are not yet paired.

---

### 3.4 Popular Students

**Problem:** A student who can be mentored by many other students is **popular**. Count incoming mentoring edges for each student across all three subjects, but avoid counting duplicate mentors.

#### Version 1: Simple Count (May Have Duplicates)

```plaintext
mathMarks = ReadMarks(Mathematics)
phyMarks = ReadMarks(Physics)
chemMarks = ReadMarks(Chemistry)
mathMentorGraph = CreateMentorGraph(mathMarks)
phyMentorGraph = CreateMentorGraph(phyMarks)
chemMentorGraph = CreateMentorGraph(chemMarks)

popularity = {}
foreach i in keys(mathMarks) {
    popularity[i] = 0
    foreach j in keys(mathMarks) {
        if (mathMentorGraph[j][i] == 1) {
            popularity[i] = popularity[i] + 1
        }
        if (phyMentorGraph[j][i] == 1) {
            popularity[i] = popularity[i] + 1
        }
        if (chemMentorGraph[j][i] == 1) {
            popularity[i] = popularity[i] + 1
        }
    }
}
```

#### Version 2: Avoiding Duplicates Using a Mentors Dictionary

Explicitly keep track of mentors for each student and count them:

```plaintext
mentors = {}
popularity = {}
foreach j in columns(mathMentorGraph) {
    mentors[j] = {}
    foreach i in rows(mathMentorGraph) {
        if (mathMentorGraph[i][j] == 1) {
            mentors[j][i] = True
        }
        if (phyMentorGraph[i][j] == 1) {
            mentors[j][i] = True
        }
        if (chemMentorGraph[i][j] == 1) {
            mentors[j][i] = True
        }
    }
    popularity[j] = length(keys(mentors[j]))
}
```

> By using a dictionary `mentors[j]`, if the same person `i` can mentor `j` in multiple subjects, it is stored only once (same key `i` gets overwritten). This avoids counting duplicates.

---

### 3.5 Similar Students

**Problem:** Two students are similar if they have similar marks in **all subjects**. The difference is within 10 marks in each subject.

```plaintext
mathMarks = ReadMarks(Mathematics)
phyMarks = ReadMarks(Physics)
chemMarks = ReadMarks(Chemistry)
```

#### `CreateSimilarityGraph` Procedure

```plaintext
Procedure CreateSimilarityGraph(marks1, marks2, marks3)
    n = length(keys(marks1))
    similarityGraph = CreateMatrix(n, n)
    foreach i in keys(marks1) {
        foreach j in keys(marks1) {
            ijDiff1 = abs(marks1[i] - marks1[j])
            ijDiff2 = abs(marks2[i] - marks2[j])
            ijDiff3 = abs(marks3[i] - marks3[j])
            if (ijDiff1 <= 10 and ijDiff2 <= 10 and ijDiff3 <= 10) {
                similarityGraph[i][j] = 1
            }
        }
    }
    return(similarityGraph)
end CreateSimilarityGraph
```

> Unlike the mentoring graph, this uses `abs()` (absolute difference) because similarity is in both directions — if A is similar to B, then B is similar to A.

---

## 4. Quick Review Cheat Sheet

```
+-----------------------------------------------------------------------------+
|                     MATRICES & GRAPHS (WEEK 9) CHEAT SHEET                  |
+-----------------------------------------------------------------------------+
| 1. Matrix             : 2D table with m rows, n columns (numbered from 0). |
| 2. Nested Dictionary  : Outer key = row, inner key = column.               |
| 3. CreateMatrix(r,c)  : Creates r x c matrix, all values set to 0.         |
| 4. Access Element     : mymatrix[i][j] gives value at row i, column j.     |
| 5. Row-wise Iteration : foreach r in rows(m) { foreach c in columns(m) }   |
| 6. Column-wise        : foreach c in columns(m) { foreach r in rows(m) }   |
| 7. Graph as Matrix    : M[i][j] = 1 means edge from i to j.               |
| 8. Mentoring          : Edge if marks difference is between 10 and 20.     |
| 9. Pairing            : i mentors j in Maths AND j mentors i in Physics.   |
| 10. Popularity        : Count unique incoming mentors using a dictionary.   |
| 11. Similarity        : Edge if abs difference <= 10 in all subjects.       |
+-----------------------------------------------------------------------------+
```
