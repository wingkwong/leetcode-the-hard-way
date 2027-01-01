---
title: 'LeetCode 278 – First Bad Version'
description: 'Locate the earliest bad version with binary search over the transition from good to bad releases.'
---

# 0278 - First Bad Version (Easy)

## Problem Link

https://leetcode.com/problems/first-bad-version/

## Problem Statement

You are a product manager and currently leading a team to develop a new product. Unfortunately, the latest version of your product fails the quality check. Since each version is developed based on the previous version, all the versions after a bad version are also bad.

Suppose you have `n` versions `[1, 2, ..., n]` and you want to find out the first bad one, which causes all the following ones to be bad.

You are given an API `bool isBadVersion(version)` which returns whether `version` is bad. Implement a function to find the first bad version. You should minimize the number of calls to the API.

**Example 1:**

```
Input: n = 5, bad = 4
Output: 4
Explanation:
call isBadVersion(3) -> false
call isBadVersion(5) -> true
call isBadVersion(4) -> true
Then 4 is the first bad version.
```

**Example 2:**

```
Input: n = 1, bad = 1
Output: 1
```

**Constraints:**

- `1 <= bad <= n <= 2^31 - 1`

## Approach 1: Binary Search

A linear scan from version $1$ to $n$ would call `isBadVersion` up to $n$ times. The constraint $n \le 2^{31} - 1$ makes that too slow, so we need a search that uses as few API calls as possible.

The versions form a monotonic sequence. Once a version is bad, every later version is also bad:

$$
[\underbrace{F, F, \ldots, F}_{\text{good}}, \underbrace{T, T, \ldots, T}_{\text{bad}}]
$$

The first bad version is the first $T$ in this sequence. That is the same pattern as finding the first true value in a sorted boolean array, so binary search applies.

Keep a search range $[l, r]$. Initially $l = 1$ and $r = n$, because the first bad version is guaranteed to exist and must lie in that range.

In each step, pick the middle version $m = l + (r - l) / 2$. This form avoids 32-bit overflow when $l$ and $r$ are close to $2^{31} - 1$.

- If `isBadVersion(m)` is `false`, version $m$ is still good. The first bad version must be after $m$, so set $l = m + 1$.
- If `isBadVersion(m)` is `true`, version $m$ is bad, but it may still be the first bad version. Keep $m$ in the range and set $r = m$.

The loop stops when $l = r$. That remaining version is the first bad version.

Walk through Example 1, where $n = 5$ and the first bad version is $4$:

| step | $l$ | $r$ | $m$ | `isBadVersion(m)` | next range |
| ---- | --- | --- | --- | ----------------- | ---------- |
| 1    | 1   | 5   | 3   | `false`           | $[4, 5]$   |
| 2    | 4   | 5   | 4   | `true`            | $[4, 4]$   |

Now $l = r = 4$, so the answer is $4$.

In Example 2, $n = 1$. The range starts as $[1, 1]$, the loop never runs, and the answer is $1$.

The time complexity is $O(\log n)$, because each call to `isBadVersion` halves the remaining range, and the space Complexity is $O(1)$.

<Tabs>
<TabItem value="c++" label="C++">
<SolutionAuthor name="@wkw"/>

```cpp
// The API isBadVersion is defined for you.
// bool isBadVersion(int version);

class Solution {
public:
    int firstBadVersion(int n) {
        // init possible range
        int l = 1, r = n;
        while (l < r) {
            int m = l + (r - l) / 2;
            // [F,F,..,F,T,T,T,..,T]
            // exclude m
            if (!isBadVersion(m)) l = m + 1;
            // include m
            else r = m;
        }
        return l;
    }
};
```

</TabItem>

<TabItem value="javascript" label="JavaScript">
<SolutionAuthor name="@radojicic23"/>

```javascript
/**
 * Definition for isBadVersion()
 *
 * @param {integer} version number
 * @return {boolean} whether the version is bad
 * isBadVersion = function(version) {
 *     ...
 * };
 */

/**
 * @param {function} isBadVersion()
 * @return {function}
 */
var solution = function (isBadVersion) {
  /**
   * @param {integer} n Total versions
   * @return {integer} The first bad version
   */
  return function (n) {
    let l = 1;
    let r = n;
    while (l < r) {
      let mid = Math.floor((l + r) / 2);
      if (!isBadVersion(mid)) l = mid + 1;
      else r = mid;
    }
    return l;
  };
};
```

</TabItem>

<TabItem value="python" label="Python">
<SolutionAuthor name="@radojicic23"/>

```python
# The isBadVersion API is already defined for you.
# def isBadVersion(version: int) -> bool:

class Solution:
    def firstBadVersion(self, n: int) -> int:
        l, r = 1, n
        while l < r:
            mid = (l + r) // 2
            if (isBadVersion(mid)):
                r = mid
            else:
                l = mid + 1
        return l
```

</TabItem>
</Tabs>
