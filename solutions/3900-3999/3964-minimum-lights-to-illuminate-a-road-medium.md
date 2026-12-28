---
title: 'LeetCode 3964 – Minimum Lights to Illuminate a Road'
description: 'Cover every dark road position by marking existing illumination, then placing a new bulb whenever the scan reaches an uncovered position.'
tags: ['Array', 'Prefix Sum', 'Greedy']
rating: 1572
---

# 3964 - Minimum Lights to Illuminate a Road (Medium)

## Problem Link

https://leetcode.com/problems/minimum-lights-to-illuminate-a-road

## Problem Statement

You are given an integer array `lights` of length `n`, representing positions 0 through `n - 1` on a road.

For each position `i`:

- If `lights[i] = v`, where `v > 0`, there is a working bulb at position `i` that **illuminates** every position from `max(0, i - v)` to `min(n - 1, i + v)`, inclusive.
- If `lights[i] = 0`, there is no working bulb at position `i`.

A position is **visible** if it is illuminated by **at least** one working bulb.

You may install **additional** bulbs at **any** positions. Each additional bulb installed at position `j` **illuminates** positions from `max(0, j - 1)` to `min(n - 1, j + 1)`, inclusive.

Return the minimum number of additional bulbs required to make **every** position on the road visible.

**Example 1:**

**Input:** lights = [0,0,0,0]

**Output:** 2

**Explanation:**

One optimal placement is:

- Install an additional bulb at position 1, illuminating positions `[0, 1, 2]`.
- Install an additional bulb at position 3, illuminating positions `[2, 3]`.

Therefore, the minimum number of additional bulbs required is 2.

**Example 2:**

**Input:** lights = [0,0,0,2,0]

**Output:** 1

**Explanation:**

- Since `lights[3] = 2`, the working bulb at position 3 illuminates positions `[1, 2, 3, 4]`.
- Installing an additional bulb at position 1 illuminates positions `[0, 1, 2]`, making every position visible.
- Therefore, the minimum number of additional bulbs required is 1.

**Constraints:**

- `1 <= n == lights.length <= 10^5`
- `0 <= lights[i] <= n`

## Approach 1: Greedy Placement

First mark every position that an existing bulb already illuminates. A working bulb at position $i$ with value $v$ covers $[\max(0, i - v), \min(n - 1, i + v)]$. A difference array records each such range: add $1$ at the left end and subtract $1$ just after the right end. A running sum $c$ then tells whether the current position is already visible.

The remaining dark positions are covered by new bulbs. Scan from left to right and keep $t$, the first position that is not yet covered by a newly placed bulb. Initially $t = 0$.

When the scan reaches position $i$, that position still needs a new bulb only if both of these are true:

- $c = 0$, so no existing bulb illuminates $i$.
- $i \ge t$, so no earlier new bulb illuminates $i$.

In that case, place one bulb and set $t = i + 3$. The best placement for a dark position $i$ is $i + 1$ when that index exists, because a bulb there covers $i$, $i + 1$, and $i + 2$. If $i$ is the last position, the bulb is placed at $i$ and still covers $i$. Either way, the next position that might still be dark is $i + 3$. Positions already lit by existing bulbs do not change this jump: the new bulb itself covers those three positions.

In Example 1, every position starts dark. At index $0$ a bulb is placed and $t$ becomes $3$. Indices $1$ and $2$ are then skipped, and index $3$ needs a second bulb. The answer is $2$.

In Example 2, the existing bulb at position $3$ covers $[1, 2, 3, 4]$. Index $0$ is dark, so one bulb is placed and $t$ becomes $3$. The remaining positions are already visible, so the answer is $1$.

The time complexity is $O(n)$ and the space complexity is $O(n)$, where $n$ is $lights.length$.

<Tabs>
<TabItem value="py" label="Python">
<SolutionAuthor name="@wkw"/>

```py
class Solution:
    def minLights(self, lights: list[int]) -> int:
        n = len(lights)
        d = [0] * (n + 1)
        for i, v in enumerate(lights):
            if v:
                d[max(0, i - v)] += 1
                d[min(n, i + v + 1)] -= 1
        res = c = t = 0
        for i in range(n):
            c += d[i]
            if c == 0 and i >= t:
                res += 1
                t = i + 3
        return res
```

</TabItem>
</Tabs>
