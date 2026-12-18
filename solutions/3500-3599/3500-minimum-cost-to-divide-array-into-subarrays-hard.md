---
title: 'LeetCode 3500 – Minimum Cost to Divide Array Into Subarrays'
description: 'Bill every opened subarray for the unused cost suffix so the segment index drops out of the DP, then take the minimum with a convex hull of lines.'
tags: ['Array', 'Dynamic Programming', 'Prefix Sum', 'Li Chao Tree']
---

# 3500 - Minimum Cost to Divide Array Into Subarrays (Hard)

## Problem Link

https://leetcode.com/problems/minimum-cost-to-divide-array-into-subarrays

## Problem Statement

You are given two integer arrays, `nums` and `cost`, of the same size, and an integer `k`.

You can divide `nums` into subarrays. The cost of the `ith` subarray consisting of elements `nums[l..r]` is:

- `(nums[0] + nums[1] + ... + nums[r] + k * i) * (cost[l] + cost[l + 1] + ... + cost[r])`.

**Note** that `i` represents the order of the subarray: 1 for the first subarray, 2 for the second, and so on.

Return the **minimum** total cost possible from any valid division.

**Example 1:**

**Input:** nums = [3,1,4], cost = [4,6,6], k = 1

**Output:** 110

**Explanation:**

The minimum total cost possible can be achieved by dividing `nums` into subarrays `[3, 1]` and `[4]`.

- The cost of the first subarray `[3,1]` is `(3 + 1 + 1 * 1) * (4 + 6) = 50`.
- The cost of the second subarray `[4]` is `(3 + 1 + 4 + 1 * 2) * 6 = 60`.

**Example 2:**

**Input:** nums = [4,8,5,1,14,2,2,12,1], cost = [7,2,8,4,2,2,1,1,2], k = 7

**Output:** 985

**Explanation:**

The minimum total cost possible can be achieved by dividing `nums` into subarrays `[4, 8, 5, 1]`, `[14, 2, 2]`, and `[12, 1]`.

- The cost of the first subarray `[4, 8, 5, 1]` is `(4 + 8 + 5 + 1 + 7 * 1) * (7 + 2 + 8 + 4) = 525`.
- The cost of the second subarray `[14, 2, 2]` is `(4 + 8 + 5 + 1 + 14 + 2 + 2 + 7 * 2) * (2 + 2 + 1) = 250`.
- The cost of the third subarray `[12, 1]` is `(4 + 8 + 5 + 1 + 14 + 2 + 2 + 12 + 1 + 7 * 3) * (1 + 2) = 210`.

**Constraints:**

- `1 <= nums.length <= 1000`
- `cost.length == nums.length`
- `1 <= nums[i], cost[i] <= 1000`
- `1 <= k <= 1000`

## Approach 1: Dynamic Programming + Convex Hull Trick

Let $n$ be the length of `nums`. Write $S_i$ for the sum of the first $i$ entries of `nums` and $C_i$ for the sum of the first $i$ entries of `cost`, with $S_0 = C_0 = 0$.

The $j$-th subarray, ending at prefix $i$ and starting after prefix $p$, costs $(S_i + k \cdot j)(C_i - C_p)$. The index $j$ is the part that usually forces a second DP dimension. It drops out if every open subarray is also billed for the `cost` values still outside the prefix.

Let $dp[i]$ be the minimum, over every division of `nums[0..i)` into $m$ subarrays, of the true cost of that division plus $k \cdot m \cdot (C_n - C_i)$. Each subarray pays an extra $k$ times the sum of `cost` on $[i, n)$. On the full array that suffix is empty, so $dp[n]$ is the answer. The empty prefix has $dp[0] = 0$.

Extending a division of prefix $p$ by the subarray $(p, i]$ gives $dp[i] = \min_{0 \le p < i}\left(dp[p] + (S_i + k)(C_i - C_p) + k(C_n - C_i)\right)$. $dp[p]$ still contains $k(C_i - C_p)$ for each earlier subarray, because those subarrays were billed through $C_p$ and this piece's `cost` sum was included. The transition prices the new piece with index $1$. Its true index is $m$, which costs an extra $k(m - 1)(C_i - C_p)$. Those two amounts are equal, so the best previous prefix is enough and $m$ never becomes a state.

For `nums = [3, 1, 4]`, `cost = [4, 6, 6]`, and `k = 1`, the prefixes are $S = [0, 3, 4, 8]$ and $C = [0, 4, 10, 16]$. Then $dp[1] = 28$, $dp[2] = 56$, and $dp[3] = \min(144, 136, 110) = 110$. The three candidates are `[3, 1, 4]`, `[3] + [1, 4]`, and `[3, 1] + [4]`.

Expanding the minimum turns each previous prefix into a line queried at $x = S_i$:

$$dp[i] = S_i C_i + k C_n + \min_{p < i}\left(-C_p \cdot S_i + dp[p] - k C_p\right)$$

Prefix $p$ is the line of slope $-C_p$ and intercept $dp[p] - k C_p$. LeetCode tags the lower envelope of these lines as a Li Chao tree. Every `cost` entry is positive, so the slopes strictly decrease, and every `nums` entry is positive, so $S_i$ strictly increases. The hull is then an array `h` of lines plus an index `j` that only moves forward.

`h` starts as $(0, 0)$, the empty prefix. After reading one more element, advance `j` while the next line is smaller at the current $S_i$, and store $dp[i]$ in `res`. The new line is $(-C_i,\ dp[i] - k C_i)$. Before appending it, remove any line that has fallen off the hull. For slopes $m_1 > m_2 > m_3$ and intercepts $q_1, q_2, q_3$, the middle line sits above the other two when $(q_3 - q_1)(m_1 - m_2) \le (q_2 - q_1)(m_1 - m_3)$.

The cross product keeps the comparison integral. Lines at index `j` or earlier stay on the hull: they are still best for the current $S_i$, and every later query is larger. In the code, `t` is $C_n$, `x` is $S_i$, and `c` is $C_i$.

The time complexity is $O(n)$ and the space complexity is $O(n)$.

<Tabs>
<TabItem value="py" label="Python">
<SolutionAuthor name="@wkw"/>

```py
class Solution:
    def minimumCost(self, nums: List[int], cost: List[int], k: int) -> int:
        t = sum(cost)
        h = [(0, 0)]
        x = c = j = res = 0
        for a, b in zip(nums, cost):
            x += a
            c += b
            while j + 1 < len(h) and h[j + 1][0] * x + h[j + 1][1] <= h[j][0] * x + h[j][1]:
                j += 1
            res = x * c + k * t + h[j][0] * x + h[j][1]
            m, q = -c, res - k * c
            while len(h) - j >= 2 and (q - h[-2][1]) * (h[-2][0] - h[-1][0]) <= (h[-1][1] - h[-2][1]) * (h[-2][0] - m):
                h.pop()
            h.append((m, q))
        return res
```

</TabItem>
</Tabs>
