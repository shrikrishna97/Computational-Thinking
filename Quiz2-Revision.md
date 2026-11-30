Sep 26 Term: [Mock quiz 2](https://seek.onlinedegree.iitm.ac.in/courses/ns_26t3_cs1001/outline?id=402)

# **CT Quick Notes (Weeks 5 – 8)**

---

## **WEEK 5 — Introducing Lists & List Operations**

### 🔹 **What is a List?**

* An **ordered sequence of values** held by a single variable, written inside square brackets `[ ]`.
* **Empty list:** `[]`
* **Examples:** `[1, 13, 2]`, `["Vedanayagam", "cane", "Monday"]`

---

### 🔹 **Basic List Operations**

* **Combine two lists (`++`):** `[1, 13] ++ [2, 17]` → `[1, 13, 2, 17]`
* **Append one element `x`:** `l = l ++ [x]`
* **Iterate with `foreach`:** visits each element left to right.

```plaintext
foreach x in l {
    // process x
}
```

---

### 🔹 **Building Lists & Finding Common Elements**

1. **Constructing a list from a table:**

```plaintext
mayList = []
while (Table 1 has more rows) {
    Read the first row X in Table 1
    if (X.MonthOfBirth == "May") {
        mayList = mayList ++ [X.Seqno]
    }
    Move X to Table 2
}
```

2. **Common elements (Nested `foreach`):**
   * Find students in both `mayList` and `chennaiList` by checking `if (x == y)`.
   * **Top Students Example:** Build `mathsList`, `physList`, `chemList` using `TopThreeMarks(Subj)`, intersect two lists (`mathsPhysList`), then intersect with the third (`mathsPhysChemList`).

---

### 🔹 **6 Standard List Functions**

| Function | What It Returns | Example (`l = [20, 30, 40, 50, 10]`) |
| :--- | :--- | :--- |
| `length(l)` | Total number of elements | `5` |
| `first(l)` | First element (exits on first iteration) | `20` |
| `last(l)` | Last element | `10` |
| `rest(l)` | All elements **except the first** | `[30, 40, 50, 10]` |
| `init(l)` | All elements **except the last** (uses `prev`) | `[20, 30, 40, 50]` |
| `member(l, e)` | `True` if `e` is in `l`, else `False` | `member(l, 30)` → `True` |

---

**Summary (Week 5):**

* Lists store ordered collections (`[]`, `++`)
* `foreach` iterates through every element; nested `foreach` finds common elements
* Know all 6 standard list functions (`length`, `first`, `last`, `rest`, `init`, `member`)

---

## **WEEK 6 — Lists: Sorting & Hypothesis Testing**

### 🔹 **Sorting with Insertion Sort**

* **Why sort?** Helps find top `k` items, spot duplicates, and split data into percentiles/quartiles.
* **Insertion Sort (`InsertionSort(l)`):**
  * Builds a second list `sortedList` by repeatedly calling `SortedListInsert(sortedList, z)`.
  * **Invariant:** `sortedList` stays sorted at every stage.
* **Boundary cases handled by `SortedListInsert(l, x)`** (using an `inserted = False` flag):
  * `l` is empty
  * `x` is smaller than all elements
  * `x` is larger than all elements

---

### 🔹 **Hypothesis Testing**

* **3 Steps:**
  1. Formulate hypothesis
  2. Collect and analyze data
  3. Confirm or reject hypothesis

**Case Study — Correlating Maths & Physics Marks:**
* **Hypothesis:** Students who perform well in Mathematics (Grade B or above) perform **at least as well** in Physics.
* **Workflow:**
  1. `BuildMarksList(field)`: creates list of `[X.SeqNo, X.field]` pairs.
  2. Modified `SortedListInsert(l, x)`: compares `last(x) < last(z)` to sort `[id, marks]` pairs.
  3. `SimpleGradeAssignment(l)`: splits sorted list into quartiles (`q4 = classSize/4`, `q3 = classSize/2`, `q2 = 3*classSize/4`) and returns `[gradeA, gradeB, gradeC, gradeD]` lists of student IDs (`first(x)`).
  4. **Check hypothesis:** Check `mathsAGrades` against `physicsAGrades`, and `mathsBGrades` against `physicsAGrades` / `physicsBGrades` (using `exitloop` to stop early).
  5. Record `confirm` vs `reject` and check if `length(confirm) / (length(confirm) + length(reject))` is high.

---

**Summary (Week 6):**

* Insertion Sort builds a sorted list element by element (`SortedListInsert`)
* `[id, marks]` pairs can be sorted using `last(x)` and unpacked with `first(x)`
* Use `exitloop` to stop `foreach` early once a match is found

---

## **WEEK 7 — Dictionaries & Real-Time Examples**

### 🔹 **Lists vs Dictionaries**

| Feature | List | Dictionary |
| :--- | :--- | :--- |
| **Structure** | Ordered sequence of values `[...]` | Collection of `key:value` pairs `{...}` |
| **Access** | Sequential (`i - 1` steps, no random access) | **Random access** via key (constant time) |

---

### 🔹 **Dictionary Operations**

| Operation | Syntax | Meaning |
| :--- | :--- | :--- |
| Empty dictionary | `d = {}` | Must initialize before adding entries |
| Literal dictionary | `{"Rahul":92, "Clarence":73}` | Initial `key:value` pairs |
| Access / Update | `d[k]`, `d[k] = v` | Get value or create/overwrite key `k` |
| List of keys | `keys(d)` | Returns list of keys (in arbitrary order) |
| Iterate | `foreach k in keys(d) { ... }` | Loop over all keys in `d` |
| Check key exists | `isKey(d, k)` | `True` if `k` is a key in `d` (constant time) |

---

### 🔹 **The Accumulator Pattern (`isKey`)**

Always check `isKey` before updating an existing key:

```plaintext
if (isKey(runs, "Kohli")) {
    runs["Kohli"] = runs["Kohli"] + score
}
else {
    runs["Kohli"] = score
}
```

---

### 🔹 **Real-Time Dictionary Examples**

1. **Food Purchases (`foodD`):** Count `Category == "Food"` items per customer using `isKey(foodD, customer)`.
2. **Birthday Paradox (3 Approaches):**
   * **Flags only:** `birthdays[dob] = True` and `duplicates[dob] = True`.
   * **Dictionary of Lists:** `birthdays[dob] = [seqno]` / `birthdays[dob] ++ [seqno]`.
   * **Dictionary of Dictionaries:** `birthdays[dob] = {}` and `birthdays[dob][seqno] = True`.
3. **Pronoun Resolution (`partOfSpeech` & `matchD`):**
   * Store sorted `SerialNo` lists under `partOfSpeech['Noun']` and `partOfSpeech['Pronoun']`.
   * For each pronoun `p`, scan nouns `n`: update `matched = n` while `n < p`, then `exitloop` once `n >= p` (gives nearest preceding noun, or `-1`).

---

**Summary (Week 7):**

* Dictionaries provide constant-time lookup using keys
* Initialize `d = {}`, iterate via `keys(d)`, and guard updates with `isKey(d, k)`
* Values inside a dictionary can be numbers, Booleans, lists, or nested dictionaries

---

## **WEEK 8 — Side Effects in Lists & Dictionaries**

### 🔹 **What is a Side Effect?**

* Passing a list or dictionary into a procedure where changes made inside the procedure **affect the original data outside**.

---

### 🔹 **Example 1: Unintended Side Effect (`FindOverlap2`)**

* **Basic `overlap(l1, l2)`:** Nested loop takes **$O(n^2)$** time.
* **Optimized `FindOverlap2(l1, l2)` (sorted lists):** Advances `l2` alongside `l1` in **$O(n)$** time using `first(l2)` and `rest(l2)`.
* **Problem:** Running `l2 = rest(l2)` inside the procedure **destroys the caller's list `l2`**.
* **Fix:** Copy `l2` into a local variable `myl2 = l2` and update `myl2 = rest(myl2)` so the original `l2` stays intact.

---

### 🔹 **Example 2: Removing a Key (`removeKey(d, k)`)**

| Approach | How It Works | Side Effect? |
| :--- | :--- | :--- |
| **In-place update** | Copies keys `!= k` into `myD`, assigns `d = myD` | **Yes (Intended & documented)** |
| **Return new dict** | Returns `myD` without modifying `d`; caller runs `d = removeKey(d, keyToRemove)` | **No side effect** |

---

### 🔹 **When to Allow vs Avoid Side Effects**

| Situation | Example | Rule |
| :--- | :--- | :--- |
| **Unintended side effect** | `FindOverlap2(l1, l2)` | **Avoid** — use a local copy (`myl2 = l2`) |
| **Intended side effect** | `removeKey(d, k)` / in-place sort | **Allow** — only when expected and documented |
| **Pure / No side effect** | `newList = sort(oldList)` | Returns a new collection; original stays untouched |

---

**Summary (Week 8):**

* Mutating an input list/dictionary inside a procedure changes the caller's copy
* Use local copies when inputs must remain unchanged
* Only allow in-place side effects when explicitly intended and documented

---

# **Overall Summary (Weeks 5–8)**

| Topic | Key Idea |
| :--- | :--- |
| **Lists (W5)** | Ordered sequences (`[]`, `++`), `foreach`, and 6 standard list functions |
| **Insertion Sort (W6)** | Build sorted list via `SortedListInsert`; invariant keeps list sorted |
| **Hypothesis Testing (W6)** | Quartile grading (`SimpleGradeAssignment`) and `confirm`/`reject` check |
| **Dictionaries (W7)** | Key-value pairs with constant-time random access (`keys(d)`, `isKey(d, k)`) |
| **Nested Structures (W7)** | Dictionary of lists and dictionary of dictionaries (Birthday Paradox) |
| **Side Effects (W8)** | Changes inside procedures affecting caller data; local copy vs in-place update |
