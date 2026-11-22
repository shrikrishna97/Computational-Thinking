# **Week 7 - Introducing Dictionaries**

---

## 1. Indexed Collections: From Lists to Dictionaries

### 1.1 The Limitation of Lists
A **list** keeps a sequence of values. We can iterate through a list, but **random access is not possible**.

* To get the value at position `i`, we need to start at the beginning and walk down `i - 1` steps.

### 1.2 What is a Dictionary?
A **dictionary** stores **key-value pairs**. We present a key to extract its value — this takes the **same time for all keys** (random access).

**Examples:**
* Chemistry marks (value) for each student (key):  
  `m = chemMarks["Rahul"]`
* Source station (value) of a train route (key):  
  `s = sourceStation["10215"]`

---

## 2. Pseudocode for Dictionaries

### 2.1 Notation and Basic Operations

1. **Writing a dictionary:** A sequence of `key:value` pairs within braces.
   * `{"Rahul":92, "Clarence":73, "Ritika":89}`
   * `{}` represents an **empty dictionary**.

2. **Accessing a value:** Provide the key within square brackets.
   * `s = sourceStation["10215"]`

3. **Assigning a value:** Replace value or create a new key-value pair.
   * `chemMarks["Rahul"] = 92`

> **Important:** The dictionary must already exist before creating a new entry. Always initialize as `d = {}` first.

---

### 2.2 Building a Dictionary from a Table

#### Example: Collect Chemistry Marks in a Dictionary

```plaintext
chemMarks = {}
while (Table 1 has more rows) {
    Read the first row X in Table 1
    name = X.Name
    marks = X.ChemistryMarks
    chemMarks[name] = marks
    Move X to Table 2
}
```

---

### 2.3 Processing Dictionaries

To iterate through a dictionary, use `keys(d)` which gives the **list of keys** of `d`:

```plaintext
foreach k in keys(d) {
    Do something with d[k]
}
```

#### Example: Compute Average Marks in Chemistry

```plaintext
total = 0
count = 0
foreach k in keys(chemMarks) {
    total = total + chemMarks[k]
    count = count + 1
}
chemavg = total/count
```

---

### 2.4 Checking for a Key: `isKey(d, k)`

A typical use of a dictionary is to **accumulate values**.

**Problem:** `runs["Kohli"]` stores runs scored by Virat Kohli. We process a dataset with runs from different matches. Each time we see an entry for Kohli, we update his score:

```plaintext
runs["Kohli"] = runs["Kohli"] + score
```

But what about the **first score** for Kohli? The key does not exist yet! We need to create a new key and assign the score:

```plaintext
runs["Kohli"] = score
```

**How do we know whether to create a fresh key or update an existing key?**

`isKey(d, k)` — returns `True` if `k` is a key in `d`, `False` otherwise.

#### Typical Usage:

```plaintext
if isKey(runs, "Kohli") {
    runs["Kohli"] = runs["Kohli"] + score
}
else {
    runs["Kohli"] = score
}
```

---

### 2.5 Implementing `isKey(d, k)`

We can iterate through `keys(d)` searching for the key `k`. This takes time proportional to the size of the dictionary.

Instead, we **assume `isKey(d, k)` is given to us and works in constant time** (random access).

```plaintext
Procedure isKey(D, k)
    found = False
    foreach key in keys(D) {
        if (key == k) {
            found = True
            exitloop
        }
    }
    return(found)
end isKey
```

---

### 2.6 Summary of Dictionary Operations

| Operation | Syntax | What It Does |
| :--- | :--- | :--- |
| Create empty dictionary | `d = {}` | Initializes an empty dictionary |
| Create with values | `{"k1":v1, "k2":v2}` | Dictionary with initial key-value pairs |
| Access value | `d[k]` | Returns value for key `k` |
| Assign/Update value | `d[k] = v` | Sets or updates value for key `k` |
| Get all keys | `keys(d)` | Returns the list of keys in `d` |
| Check if key exists | `isKey(d, k)` | Returns `True` if `k` is a key in `d` |
| Iterate | `foreach k in keys(d) { ... }` | Loops through all keys |

---

## 3. Real-Time Examples Using Dictionaries

### 3.1 Customers Buying Food Items

**Problem:** Find the customer who is buying the highest amount of food items.

**Approach:**
* Create a dictionary to store food purchases.
* Customer names as **keys**.
* Number of food items purchased as **values**.

```plaintext
foodD = {}
while (Table 1 has more rows) {
    Read the first row X in Table 1
    customer = X.CustomerName
    items = X.Items
    foreach row in items {
        if (row.Category == "Food") {
            if (isKey(foodD, customer)) {
                foodD[customer] = foodD[customer] + 1
            }
            else {
                foodD[customer] = 1
            }
        }
    }
    Move X to Table 2
}
```

---

### 3.2 Birthday Paradox

**Problem:** Find a birthday shared by more than one student.

**Approach:**
* Create a dictionary with dates of birth as **keys**.
* Record duplicates in a separate dictionary.

#### Version 1: Just Detecting Duplicates

```plaintext
birthdays = {}
duplicates = {}
while (Table 1 has more rows) {
    Read the first row X in Table 1
    dob = X.DoB
    if (isKey(birthdays, dob)) {
        duplicates[dob] = True
    }
    else {
        birthdays[dob] = True
    }
    Move X to Table 2
}
```

#### Version 2: Recording Student IDs as a List

If we want to record the names of those who share the birthday, store a **list of student IDs** against each date of birth:

```plaintext
birthdays = {}
duplicates = {}
while (Table 1 has more rows) {
    Read the first row X in Table 1
    dob = X.DoB
    seqno = X.SeqNo
    if (isKey(birthdays, dob)) {
        duplicates[dob] = True
        birthdays[dob] = birthdays[dob] ++ [seqno]
    }
    else {
        birthdays[dob] = [seqno]
    }
    Move X to Table 2
}
```

#### Version 3: Recording Student IDs as a Dictionary

We can also store the students associated with each date of birth as a **dictionary**:

```plaintext
birthdays = {}
duplicates = {}
while (Table 1 has more rows) {
    Read the first row X in Table 1
    dob = X.DoB
    seqno = X.SeqNo
    if (isKey(birthdays, dob)) {
        duplicates[dob] = True
        birthdays[dob][seqno] = True
    }
    else {
        birthdays[dob] = {}
        birthdays[dob][seqno] = True
    }
    Move X to Table 2
}
```

---

### 3.3 Resolving Pronouns Using Dictionaries

**Problem:** Resolve each pronoun to the matching noun — the nearest noun **preceding** the pronoun.

**Approach:**
* Create a dictionary with part of speech as **keys** and sorted list of card numbers as **values**.
* Iterate through the dictionary to match pronouns.

> Note: `partOfSpeech['Noun']` and `partOfSpeech['Pronoun']` are both sorted in ascending order of `SerialNo`.

#### Step 1: Build the Part-of-Speech Dictionary

```plaintext
partOfSpeech = {}
partOfSpeech['Noun'] = []
partOfSpeech['Pronoun'] = []
while (Table 1 has more rows) {
    Read the first row X in Table 1
    if (X.PartOfSpeech == 'Noun') {
        partOfSpeech['Noun'] = partOfSpeech['Noun'] ++ [X.SerialNo]
    }
    if (X.PartOfSpeech == 'Pronoun') {
        partOfSpeech['Pronoun'] = partOfSpeech['Pronoun'] ++ [X.SerialNo]
    }
    Move X to Table 2
}
```

#### Step 2: Match Each Pronoun to Its Nearest Preceding Noun

```plaintext
matchD = {}
foreach p in partOfSpeech['Pronoun'] {
    matched = -1
    foreach n in partOfSpeech['Noun'] {
        if (n < p) {
            matched = n
        }
        else {
            exitloop
        }
    }
    matchD[p] = matched
}
```

* For each pronoun position `p`, we walk through the noun positions.
* As long as the noun position `n` is **before** the pronoun (`n < p`), we keep updating `matched`.
* The moment we see a noun **after** the pronoun, we `exitloop`.
* The last updated `matched` gives us the **nearest noun before the pronoun**.

---

## 4. Quick Review Cheat Sheet

```
+-----------------------------------------------------------------------------+
|                      DICTIONARIES (WEEK 7) CHEAT SHEET                      |
+-----------------------------------------------------------------------------+
| 1. Dictionary        : Collection of key:value pairs in {k1:v1, k2:v2}.    |
| 2. Empty Dictionary  : {} (a dictionary with no entries).                   |
| 3. Access Value      : d[k] returns the value for key k.                   |
| 4. Assign Value      : d[k] = v sets or updates the value for key k.       |
| 5. Get All Keys      : keys(d) returns the list of keys in d.              |
| 6. Loop over Dict    : foreach k in keys(d) { ... } visits every key.      |
| 7. Check Key Exists  : isKey(d, k) returns True if k is a key in d.        |
| 8. Accumulate Pattern: Use isKey to decide whether to create or update.     |
| 9. Dict of Lists     : Values can be lists, e.g., birthdays[dob] = [ids].  |
| 10. Dict of Dicts    : Values can be dictionaries (nested dictionaries).    |
+-----------------------------------------------------------------------------+
```
