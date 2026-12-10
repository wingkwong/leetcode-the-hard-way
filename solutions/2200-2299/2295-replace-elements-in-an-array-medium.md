---
title: 'LeetCode 2295 - Replace Elements in an Array'
description: 'Solve Array Change efficiently using a hash map to track indices and apply replacements'
tags: ['Array', 'Hash Table', 'Simulation']
---

# 2295 - Replace Elements in an Array (Medium)

## Problem Link

https://leetcode.com/problems/replace-elements-in-an-array

## Problem Statement

You are given a **0-indexed** array `nums` that consists of `n` **distinct** positive integers. Apply `m` operations to this array, where in the `ith` operation you replace the number `operations[i][0]` with `operations[i][1]`.

It is guaranteed that in the `ith` operation:

- `operations[i][0]` **exists** in `nums`.
- `operations[i][1]` does **not** exist in `nums`.

Return *the array obtained after applying all the operations*.

**Example 1:**

```
Input: nums = [1,2,4,6], operations = [[1,3],[4,7],[6,1]]
Output: [3,2,7,1]
Explanation: We perform the following operations on nums:
- Replace the number 1 with 3. nums becomes [3,2,4,6].
- Replace the number 4 with 7. nums becomes [3,2,7,6].
- Replace the number 6 with 1. nums becomes [3,2,7,1].
We return the final array [3,2,7,1].
```

**Example 2:**

```
Input: nums = [1,2], operations = [[1,3],[2,1],[3,2]]
Output: [2,1]
Explanation: We perform the following operations to nums:
- Replace the number 1 with 3. nums becomes [3,2].
- Replace the number 2 with 1. nums becomes [3,1].
- Replace the number 3 with 2. nums becomes [2,1].
We return the array [2,1].
```

**Constraints:**

- `n == nums.length`
- `m == operations.length`
- `1 <= n, m <= 1e5`
- All the values of `nums` are **distinct**.
- `operations[i].length == 2`
- `1 <= nums[i], operations[i][0], operations[i][1] <= 1e6`
- `operations[i][0]` will exist in `nums` when applying the `ith` operation.
- `operations[i][1]` will not exist in `nums` when applying the `ith` operation.

## Approach 1: Hash Table

For each operation, we need to find the old number and replace it with the new number at the same index. Searching the entire array for every replacement could take $O(n)$ time per operation, leading to $O(nm)$ time overall.

We can avoid repeated searches by maintaining a **hash map from each number to its current index**. For example, for the array $[1, 2, 4, 6]$, the map records that $1$ is at index $0$, $2$ is at index $1$, $4$ is at index $2$, and $6$ is at index $3$. Since every number is distinct, each number maps to exactly one position.

For an operation that replaces $x$ with $y$, we first retrieve the index of $x$ from the map. We replace the array element at that index with $y$. We also remove the mapping for $x$ and add a mapping from $y$ to the same index. This keeps the map consistent with the updated array.

For example, replacing $4$ with $7$ in $[1, 2, 4, 6]$ gives $[1, 2, 7, 6]$. The map tells us immediately that $4$ is at index $2$, so no search is needed. After the replacement, the map records that $7$ is at index $2$ instead.

Initially, the map correctly describes every element's position. Each operation updates both the array and the corresponding map entry, so the map remains correct after every replacement. Therefore, every operation changes the intended element, and the final array is the required answer.

The time complexity is $O(n + m)$ and the space complexity is $O(n)$.


<Tabs>
<TabItem value="py" label="Python">
<SolutionAuthor name="@wkw"/>

```py
class Solution:
    def arrayChange(self, nums: list[int], operations: list[list[int]]) -> list[int]:
        pos = {x: i for i, x in enumerate(nums)}
        for x, y in operations:
            pos[y] = pos.pop(x)
            nums[pos[y]] = y
        return nums
```

</TabItem>
</Tabs>