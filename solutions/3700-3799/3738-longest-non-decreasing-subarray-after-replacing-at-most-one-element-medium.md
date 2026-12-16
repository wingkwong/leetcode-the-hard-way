---
title: 'LeetCode 3738 - Longest Non-Decreasing Subarray After Replacing at Most One Element'
description: 'Find the longest non-decreasing subarray after replacing at most one element with any integer.'
tags: ['Array', 'Dynamic Programming']
---

# 3738 - Longest Non-Decreasing Subarray After Replacing at Most One Element (Medium)

## Problem Link

https://leetcode.com/problems/longest-non-decreasing-subarray-after-replacing-at-most-one-element

## Problem Statement

You are given an integer array `nums`.

You are allowed to replace **at most** one element in the array with any other integer value of your choice.

Return the length of the **longest non-decreasing subarray** that can be obtained after performing at most one replacement.

An array is said to be **non-decreasing** if each element is greater than or equal to its previous one (if it exists).

**Example 1:**

**Input:** nums = [1,2,3,1,2]

**Output:** 4

**Explanation:**

Replacing `nums[3] = 1` with 3 gives the array [1, 2, 3, 3, 2].

The longest non-decreasing subarray is [1, 2, 3, 3], which has a length of 4.

**Example 2:**

**Input:** nums = [2,2,2,2,2]

**Output:** 5

**Explanation:**

All elements in `nums` are equal, so it is already non-decreasing and the entire `nums` forms a subarray of length 5.

**Constraints:**

- `1 <= nums.length <= 1e5`
- `-1e9 <= nums[i] <= 1e9`

## Approach 1: Prefix and Suffix Lengths

One replacement can grow an existing non-decreasing run by one element, or it can join two neighboring runs when the values on both sides of the replaced index can be connected.

Let $l[i]$ be the length of the longest non-decreasing subarray ending at index $i$. Scan from left to right. If $nums[i - 1] \le nums[i]$, set $l[i] = l[i - 1] + 1$. Otherwise the run breaks and $l[i] = 1$. Let $r[i]$ be the length of the longest non-decreasing subarray starting at index $i$, computed the same way from right to left.

The longest run already in the array has length $\max(l)$. When that run is shorter than $n$, replacing the element just outside it grows the run by one. When the whole array is already non-decreasing, the answer is $n$. This case contributes $\min(n, \max(l) + 1)$.

A longer answer comes from replacing an interior index $i$ when $nums[i - 1] \le nums[i + 1]$. Some value $x$ then satisfies $nums[i - 1] \le x \le nums[i + 1]$, so the run ending at $i - 1$, the new value, and the run starting at $i + 1$ form one non-decreasing subarray of length $l[i - 1] + 1 + r[i + 1]$. In $[1, 2, 3, 0, 4, 5, 6]$, each side has length $3$, and replacing $0$ with $3$ joins them into a subarray of length $7$. The answer is the larger of the one-element extension and every valid bridge.

The time complexity is $O(n)$ and the space complexity is $O(n)$.

<Tabs>
<TabItem value="py" label="Python">
<SolutionAuthor name="@wkw"/>

```py
class Solution:
    def longestSubarray(self, nums: List[int]) -> int:
        n = len(nums)
        l, r = [1] * n, [1] * n
        for i in range(1, n):
            if nums[i - 1] <= nums[i]:
                l[i] = l[i - 1] + 1
        for i in range(n - 2, -1, -1):
            if nums[i] <= nums[i + 1]:
                r[i] = r[i + 1] + 1
        res = min(n, max(l) + 1)
        for i in range(1, n - 1):
            if nums[i - 1] <= nums[i + 1]:
                res = max(res, l[i - 1] + 1 + r[i + 1])
        return res
```

</TabItem>
</Tabs>
