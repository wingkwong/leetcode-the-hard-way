---
title: 'LeetCode 2060 – Check if an Original String Exists Given Two Encoded Strings'
description: 'Decide whether two encoded strings can come from the same original string by tracking both positions and the unmatched decoded length.'
tags: ['String', 'Dynamic Programming']
rating: 2804
---

# 2060 - Check if an Original String Exists Given Two Encoded Strings (Hard)

## Problem Link

https://leetcode.com/problems/check-if-an-original-string-exists-given-two-encoded-strings

## Problem Statement

An original string, consisting of lowercase English letters, can be encoded by the following steps:

- Arbitrarily **split** it into a **sequence** of some number of **non-empty** substrings.
- Arbitrarily choose some elements (possibly none) of the sequence, and **replace** each with **its length** (as a numeric string).
- **Concatenate** the sequence as the encoded string.

For example, **one way** to encode an original string `"abcdefghijklmnop"` might be:

- Split it as a sequence: `["ab", "cdefghijklmn", "o", "p"]`.
- Choose the second and third elements to be replaced by their lengths, respectively. The sequence becomes `["ab", "12", "1", "p"]`.
- Concatenate the elements of the sequence to get the encoded string: `"ab121p"`.

Given two encoded strings `s1` and `s2`, consisting of lowercase English letters and digits `1-9` (inclusive), return `true` _if there exists an original string that could be encoded as **both**_ `s1` _and_ `s2`_. Otherwise, return_ `false`.

**Note**: The test cases are generated such that the number of consecutive digits in `s1` and `s2` does not exceed `3`.

**Example 1:**

```
Input: s1 = "internationalization", s2 = "i18n"
Output: true
Explanation: It is possible that "internationalization" was the original string.
- "internationalization"
  -> Split:       ["internationalization"]
  -> Do not replace any element
  -> Concatenate:  "internationalization", which is s1.
- "internationalization"
  -> Split:       ["i", "nternationalizatio", "n"]
  -> Replace:     ["i", "18",                 "n"]
  -> Concatenate:  "i18n", which is s2
```

**Example 2:**

```
Input: s1 = "l123e", s2 = "44"
Output: true
Explanation: It is possible that "leetcode" was the original string.
- "leetcode"
  -> Split:      ["l", "e", "et", "cod", "e"]
  -> Replace:    ["l", "1", "2",  "3",   "e"]
  -> Concatenate: "l123e", which is s1.
- "leetcode"
  -> Split:      ["leet", "code"]
  -> Replace:    ["4",    "4"]
  -> Concatenate: "44", which is s2.
```

**Example 3:**

```
Input: s1 = "a5b", s2 = "c5b"
Output: false
Explanation: It is impossible.
- The original string encoded as s1 must start with the letter 'a'.
- The original string encoded as s2 must start with the letter 'c'.
```

**Constraints:**

- `1 <= s1.length, s2.length <= 40`
- `s1` and `s2` consist of digits `1-9` (inclusive), and lowercase English letters only.
- The number of consecutive digits in `s1` and `s2` does not exceed `3`.

## Approach 1: Dynamic Programming

The original string never has to be rebuilt. It is enough to decide whether the two encodings can describe the same sequence of letters. Scan both encoded strings from left to right and keep a difference $d$. A positive $d$ means $s2$ has already accounted for $d$ more original characters than $s1$. A negative $d$ means $s1$ is ahead. The two encodings can match only when both scans finish and $d = 0$.

A run of digits is ambiguous. Because a run has at most three digits, it can be read as one number, or split into two or three shorter numbers. Each choice stands for that many unknown original letters. Reading a number $x$ from $s1$ decreases $d$ by $x$. Reading a number $x$ from $s2$ increases $d$ by $x$. Every valid split of the current run has to be tried, and the search succeeds if any split leads to a full match.

Letters are not ambiguous. If $d > 0$, $s2$ is ahead, so the next character of $s1$ must be a letter and it consumes one unmatched character from $s2$. If $d < 0$, the next character of $s2$ must be a letter and it consumes one unmatched character from $s1$. If $d = 0$, both encodings are aligned, so the next characters must be the same letter.

Digits are handled before letters. A digit run changes how many original characters that encoding still owes, so it must be interpreted before a letter is used to cancel the difference. After a digit is read, the same rules continue from the new positions and the new difference.

The search state is the pair of positions together with $d$. The same state can be reached by different splits, so each state is solved once and reused.

For $s1 =$ `"internationalization"` and $s2 =$ `"i18n"`:

- Both strings start with `'i'`, and $d = 0$, so those letters match.
- $s2$ then contributes $18$, so $d = 18$.
- The next $18$ letters of $s1$ consume that difference, and $d$ returns to $0$.
- Both strings end with `'n'`, so the encodings match.

For $s1 =$ `"a5b"` and $s2 =$ `"c5b"`, the first letters are already different while $d = 0$, so no original string can produce both encodings.

The time complexity is $O(nmL)$ and the space complexity is $O(nmL)$, where $n$ and $m$ are the lengths of $s1$ and $s2$, and $L$ is the largest decoded length either encoding can produce.

<Tabs>
<TabItem value="py" label="Python">
<SolutionAuthor name="@wkw"/>

```py
class Solution:
    def possiblyEquals(self, s1: str, s2: str) -> bool:
        n, m = len(s1), len(s2)
        @lru_cache(None)
        def dp(i, j, d):
            if i == n and j == m: return d == 0
            if i < n and s1[i].isdigit():
                return any(dp(k, j, d - int(s1[i : k])) for k in range(i + 1, min(i + 3, n) + 1) if s1[i : k].isdigit())
            if j < m and s2[j].isdigit():
                return any(dp(i, k, d + int(s2[j : k])) for k in range(j + 1, min(j + 3, m) + 1) if s2[j : k].isdigit())
            if d > 0: return i < n and dp(i + 1, j, d - 1)
            if d < 0: return j < m and dp(i, j + 1, d + 1)
            return i < n and j < m and s1[i] == s2[j] and dp(i + 1, j + 1, 0)
        return dp(0, 0, 0)
```

</TabItem>
</Tabs>
