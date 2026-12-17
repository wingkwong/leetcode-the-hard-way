---
title: 'LeetCode 3872 – Longest Arithmetic Sequence After Changing At Most One Element'
description: 'Find the longest arithmetic subarray after changing at most one element to any integer.'
tags: ['Array', 'Dynamic Programming']
rating: 2042
---

# 3872 - Longest Arithmetic Sequence After Changing At Most One Element (Medium)

## Problem Link

https://leetcode.com/problems/longest-arithmetic-sequence-after-changing-at-most-one-element

## Problem Statement

You are given an integer array `nums`.

A subarray is **arithmetic** if the difference between consecutive elements in the subarray is constant.

You can replace **at most one** element in `nums` with any **integer**. Then, you select an arithmetic subarray from `nums`.

Return an integer denoting the **maximum** length of the arithmetic subarray you can select.

**Example 1:**

**Input:** nums = [9,7,5,10,1]

**Output:** 5

**Explanation:**

- Replace `nums[3] = 10` with `3`. The array becomes `[9, 7, 5, 3, 1]`.
- Select the subarray `[9, 7, 5, 3, 1]`, which is arithmetic because consecutive elements have a common difference of `-2`.

**Example 2:**

**Input:** nums = [1,2,6,7]

**Output:** 3

**Explanation:**

- Replace `nums[0] = 1` with `-2`. The array becomes `[-2, 2, 6, 7]`.
- Select the subarray `[-2, 2, 6]`, which is arithmetic because consecutive elements have a common difference of `4`.

**Constraints:**

- `4 <= nums.length <= 1e5`
- `1 <= nums[i] <= 1e5`

## Approach 1: Prefix and Suffix Lengths

One change can grow an arithmetic run by one element, or it can join the runs on both sides of the changed index when one integer lies on their common difference.

Let $l[i]$ be the length of the longest arithmetic subarray ending at index $i$. A single element has length $1$, and any two consecutive elements are arithmetic, so $l[0] = 1$ and $l[i] = 2$ for every later index. Scan from left to right. For $i \ge 2$, if $nums[i] - nums[i - 1] = nums[i - 1] - nums[i - 2]$, set $l[i] = l[i - 1] + 1$. Let $r[i]$ be the length of the longest arithmetic subarray starting at index $i$, computed the same way from right to left. Then $r[n - 1] = 1$ and every earlier $r[i]$ starts at $2$.

Changing the last element continues the run that ends at $n - 2$, which has length $l[n - 2] + 1$. Changing the first element continues the run that starts at index $1$, which has length $r[1] + 1$. Both are always possible, because the new value can be any integer. In $[1, 2, 6, 7]$, $r[1] = 2$, and replacing $1$ with $-2$ produces $[-2, 2, 6]$ of length $3$.

For an interior index $i$, the new value can follow either neighbor alone. That contributes $\max(l[i - 1], r[i + 1]) + 1$.

Both neighbors join when $nums[i + 1] - nums[i - 1]$ is even. The common difference is

$$d = \frac{nums[i + 1] - nums[i - 1]}{2},$$

and the new value is $nums[i - 1] + d$. Keep the whole left run only when it already uses difference $d$, that is when $i > 1$ and $nums[i - 1] - nums[i - 2] = d$. Its length is then $l[i - 1]$. Otherwise the left piece is only $nums[i - 1]$, so its length is $1$. Keep the whole right run when $nums[i + 2] - nums[i + 1] = d$. Its length is then $r[i + 1]$. Otherwise the right piece is only $nums[i + 1]$, so its length is $1$. Those two pieces plus the new element form one arithmetic subarray.

In $[9, 7, 5, 10, 1]$, the run $[9, 7, 5]$ ends at index $2$ with difference $-2$. Replacing $10$ with $3$ continues that difference through $1$, and the length is $5$.

The answer is the largest length among the endpoint extensions and every interior replacement. A run that already covers the whole array has $l[n - 2] = n - 1$, so extending it stays at $n$.

The time complexity is $O(n)$ and the space complexity is $O(n)$.

<Tabs>
<TabItem value="py" label="Python">
<SolutionAuthor name="@wkw"/>

```py
class Solution:
    def longestArithmetic(self, nums: List[int]) -> int:
        n = len(nums)
        l = [1] + [2] * (n - 1)
        r = l[::-1]
        for i in range(2, n):
            if nums[i] - nums[i - 1] == nums[i - 1] - nums[i - 2]:
                l[i] = l[i - 1] + 1
        for i in range(n - 3, -1, -1):
            if nums[i + 1] - nums[i] == nums[i + 2] - nums[i + 1]:
                r[i] = r[i + 1] + 1
        res = max(l[n - 2], r[1]) + 1
        for i in range(1, n - 1):
            d, m = divmod(nums[i + 1] - nums[i - 1], 2)
            c = max(l[i - 1], r[i + 1]) + 1
            if not m:
                a = l[i - 1] if i > 1 and nums[i - 1] - nums[i - 2] == d else 1
                b = r[i + 1] if i + 2 < n and nums[i + 2] - nums[i + 1] == d else 1
                c = max(c, a + b + 1)
            res = max(res, c)
        return res
```

</TabItem>
</Tabs>
