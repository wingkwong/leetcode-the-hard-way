---
title: 'LeetCode 2104 – Sum of Subarray Ranges'
description: 'Sum every subarray range by adding each value’s contribution as a maximum and subtracting its contribution as a minimum.'
tags: ['Array', 'Stack', 'Monotonic Stack']
rating: 1504
---

# 2104 - Sum of Subarray Ranges (Medium)

## Problem Link

https://leetcode.com/problems/sum-of-subarray-ranges

## Problem Statement

You are given an integer array `nums`. The **range** of a subarray of `nums` is the difference between the largest and smallest element in the subarray.

Return _the **sum of all** subarray ranges of_ `nums`.

A subarray is a contiguous **non-empty** sequence of elements within an array.

**Example 1:**

```
Input: nums = [1,2,3]
Output: 4
Explanation: The 6 subarrays of nums are the following:
[1], range = largest - smallest = 1 - 1 = 0
[2], range = 2 - 2 = 0
[3], range = 3 - 3 = 0
[1,2], range = 2 - 1 = 1
[2,3], range = 3 - 2 = 1
[1,2,3], range = 3 - 1 = 2
So the sum of all ranges is 0 + 0 + 0 + 1 + 1 + 2 = 4.
```

**Example 2:**

```
Input: nums = [1,3,3]
Output: 4
Explanation: The 6 subarrays of nums are the following:
[1], range = largest - smallest = 1 - 1 = 0
[3], range = 3 - 3 = 0
[3], range = 3 - 3 = 0
[1,3], range = 3 - 1 = 2
[3,3], range = 3 - 3 = 0
[1,3,3], range = 3 - 1 = 2
So the sum of all ranges is 0 + 0 + 0 + 2 + 0 + 2 = 4.
```

**Example 3:**

```
Input: nums = [4,-2,-3,4,1]
Output: 59
Explanation: The sum of all subarray ranges of nums is 59.
```

**Constraints:**

- `1 <= nums.length <= 1000`
- `-10^9 <= nums[i] <= 10^9`

**Follow-up:** Could you find a solution with `O(n)` time complexity?

## Approach 1: Monotonic Stack

The range of a subarray is its largest value minus its smallest value. Summing that range over every subarray is the same as adding every subarray maximum and then subtracting every subarray minimum.

Instead of listing the subarrays, count how often each index is responsible for a maximum or a minimum. If $nums[j]$ is the maximum of $c$ subarrays, it contributes $nums[j] \cdot c$. If it is the minimum of $d$ subarrays, it contributes $-nums[j] \cdot d$.

For $nums[j]$ to be the maximum of a subarray, every value inside that subarray must be at most $nums[j]$. Let $L$ be the nearest index to the left of $j$ with a value greater than or equal to $nums[j]$, or $-1$ if no such index exists. Let $R$ be the nearest index to the right of $j$ with a strictly greater value, or $n$ if no such index exists. The subarray may start anywhere from $L + 1$ through $j$, and it may end anywhere from $j$ through $R - 1$. That gives $(j - L) \cdot (R - j)$ subarrays. Using greater-or-equal on the left and strictly greater on the right assigns each subarray maximum to exactly one index when equal values appear.

A monotonic stack finds those boundaries in one left-to-right scan. Store indices, and keep their values non-increasing from bottom to top. When the current value is strictly larger than the value at the top index $j$, $j$ cannot be the maximum of any subarray that reaches the current index. Pop $j$. The index now on top is $L$, and the current index is $R$, so the contribution of $j$ can be added immediately. After the last element, finish the scan with a value larger than every element so every remaining index is processed.

Repeat the same scan for minima. An index is a minimum when the surrounding values are greater than or equal to it, which is the maximum computation after reversing every comparison. Equivalently, replace every value by its negation and run the maximum scan again. Those negated contributions subtract the sum of all subarray minima.

For $nums = [1, 2, 3]$:

- $1$ is the maximum of $[1]$ only, so it adds $1$.
- $2$ is the maximum of $[2]$ and $[1, 2]$, so it adds $4$.
- $3$ is the maximum of $[3]$, $[2, 3]$, and $[1, 2, 3]$, so it adds $9$.
- $1$ is the minimum of $[1]$, $[1, 2]$, and $[1, 2, 3]$, so it subtracts $3$.
- $2$ is the minimum of $[2]$ and $[2, 3]$, so it subtracts $4$.
- $3$ is the minimum of $[3]$ only, so it subtracts $3$.

The sum of maxima is $14$ and the sum of minima is $10$, so the answer is $4$.

In Example 2, the two equal values $3$ must not both claim the same subarray. The left copy owns $[3]$ at that index, $[1, 3]$, $[3, 3]$, and $[1, 3, 3]$. The right copy owns only its own singleton $[3]$.

The time complexity is $O(n)$ and the space complexity is $O(n)$, where $n$ is $nums.length$.

<Tabs>
<TabItem value="py" label="Python">
<SolutionAuthor name="@wkw"/>

```py
class Solution:
    def subArrayRanges(self, nums: list[int]) -> int:
        res = 0
        for s in 1, -1:
            v = [s * x for x in nums] + [float('inf')]
            st = [-1]
            for i, x in enumerate(v):
                while len(st) > 1 and v[st[-1]] < x:
                    j = st.pop()
                    res += v[j] * (j - st[-1]) * (i - j)
                st.append(i)
        return res
```

</TabItem>
</Tabs>
