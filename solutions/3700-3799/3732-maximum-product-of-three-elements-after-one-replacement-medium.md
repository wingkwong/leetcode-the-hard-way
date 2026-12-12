---
title: 'LeetCode 3732 - Maximum Product of Three Elements After One Replacement'
description: 'Find the maximum possible product of three elements after replacing exactly one array value within the allowed range.'
tags: ['Array', 'Math', 'Greedy', 'Sorting']
---

# 3732 - Maximum Product of Three Elements After One Replacement (Medium) 

## Problem Link

https://leetcode.com/problems/maximum-product-of-three-elements-after-one-replacement

## Problem Statement

You are given an integer array `nums`.

You **must** replace **exactly one** element in the array with **any** integer value in the range `[-105, 105]` (inclusive).

After performing this single replacement, determine the **maximum possible product** of **any three** elements at **distinct indices** from the modified array.

Return an integer denoting the **maximum product** achievable.

**Example 1:**

**Input:** nums = [-5,7,0]

**Output:** 3500000

**Explanation:**

Replacing 0 with -105 gives the array `[-5, 7, -105]`, which has a product `(-5) * 7 * (-105) = 3500000`. The maximum product is 3500000.

**Example 2:**

**Input:** nums = [-4,-2,-1,-3]

**Output:** 1200000

**Explanation:**

Two ways to achieve the maximum product include:

- `[-4, -2, -3]` → replace -2 with 105 → product = `(-4) * 105 * (-3) = 1200000`.
- `[-4, -1, -3]` → replace -1 with 105 → product = `(-4) * 105 * (-3) = 1200000`.

The maximum product is 1200000.

**Example 3:**

**Input:** nums = [0,10,0]

**Output:** 0

**Explanation:**

There is no way to replace an element with another integer and not have a 0 in the array. Hence, the product of all three elements will always be 0, and the maximum product is 0.

**Constraints:**

- `3 <= nums.length <= 1e5`
- `-1e5 <= nums[i] <= 1e5`

## Approach 1: Greedy

We can always use the replaced element as one of the three chosen elements. Its value can be either $100000$ or $-100000$, so we choose its sign to make the final product non-negative. This means we only need to choose two original elements. To get the largest product, we want the two elements with the largest absolute values. The replacement's sign can handle whether those two numbers have the same or different signs.

We convert every number to its absolute value, sorts them, and takes the two largest values. Their product is then multiplied by $100000$. If one of those values is $0$, the result is correctly $0$, since there are not enough non-zero elements to form a larger product.

The time complexity is $O(n log n)$ and the space complexity is $O(n)$.

<Tabs>
<TabItem value="py" label="Python">
<SolutionAuthor name="@wkw"/>

```py
class Solution:
    def maxProduct(self, nums: List[int]) -> int:
        res = sorted(map(abs, nums))[-2:]
        return 100000 * res[0] * res[1]
```

</TabItem>
</Tabs>