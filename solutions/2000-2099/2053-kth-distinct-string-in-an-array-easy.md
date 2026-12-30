---
title: 'LeetCode 2053 - Kth Distinct String in an Array'
description: 'Find the kth distinct string in an array by counting occurrences with a hash map, then filtering strings that appear once in their original order.'
tags: ['Array', 'Hash Table', 'String', 'Counting']
---

# 2053 - Kth Distinct String in an Array (Easy)

## Problem Link

https://leetcode.com/problems/kth-distinct-string-in-an-array

## Problem Statement

A **distinct string** is a string that is present only **once** in an array.

Given an array of strings `arr`, and an integer `k`, return *the*`kth`***distinct string** present in*`arr`. If there are **fewer** than `k` distinct strings, return *an **empty string***`""`.

Note that the strings are considered in the **order in which they appear** in the array.

**Example 1:**

```
Input: arr = ["d","b","c","b","c","a"], k = 2
Output: "a"
Explanation:
The only distinct strings in arr are "d" and "a".
"d" appears 1st, so it is the 1st distinct string.
"a" appears 2nd, so it is the 2nd distinct string.
Since k == 2, "a" is returned.
```

**Example 2:**

```
Input: arr = ["aaa","aa","a"], k = 1
Output: "aaa"
Explanation:
All strings in arr are distinct, so the 1st string "aaa" is returned.
```

**Example 3:**

```
Input: arr = ["a","b","a"], k = 3
Output: ""
Explanation:
The only distinct string is "b". Since there are fewer than 3 distinct strings, we return an empty string "".
```

**Constraints:**

- `1 <= k <= arr.length <= 1000`
- `1 <= arr[i].length <= 5`
- `arr[i]` consists of lowercase English letters.

## Approach 1: Counting

We need the k-th string that shows up exactly once in the array, in the order the strings appear. Take the array `["d","b","c","b","c","a"]` with `k = 2`. Both `"b"` and `"c"` show up twice, so they're out. That leaves `"d"` and `"a"`, and the 2nd one is `"a"`.

The first step is to count how many times each string occurs. We go through the array once and keep a tally in a hash map, where each string maps to its count. For the example, the tally is `d: 1, b: 2, c: 2, a: 1`.

The second step is to go through the array again from left to right and keep only the strings whose count is 1. Since we walk the array in its original order, the strings we keep are in the order the problem asks for. For the example, we end up with `"d"` followed by `"a"`.

The last step is to pick the k-th string from that filtered list. If the list has fewer than k strings, there aren't enough distinct strings, so we return an empty string.

The time complexity is $O(n)$ and the space complexity is $O(n)$.

<Tabs>
<TabItem value="py" label="Python">
<SolutionAuthor name="@wkw"/>

```py
class Solution:
    def kthDistinct(self, arr: list[str], k: int) -> str:
        cnt = Counter(arr)
        res = [s for s in arr if cnt[s] == 1]
        return res[k - 1] if k <= len(res) else ""
```

</TabItem>
</Tabs>