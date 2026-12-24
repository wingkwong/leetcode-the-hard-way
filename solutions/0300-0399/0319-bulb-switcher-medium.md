---
title: 'LeetCode 319 – Bulb Switcher'
description: 'Count the bulbs that stay on after n toggle rounds by counting the perfect squares from 1 through n.'
tags: ['Math', 'Brainteaser']
---

# 319 - Bulb Switcher (Medium)

## Problem Link

https://leetcode.com/problems/bulb-switcher

## Problem Statement

There are `n` bulbs that are initially off. You first turn on all the bulbs, then you turn off every second bulb.

On the third round, you toggle every third bulb (turning on if it's off or turning off if it's on). For the `ith` round, you toggle every `i` bulb. For the `nth` round, you only toggle the last bulb.

Return _the number of bulbs that are on after n rounds_.

**Example 1:**

```
Input: n = 3
Output: 1
Explanation: At first, the three bulbs are [off, off, off].
After the first round, the three bulbs are [on, on, on].
After the second round, the three bulbs are [on, off, on].
After the third round, the three bulbs are [on, off, off].
So you should return 1 because there is only one bulb is on.
```

**Example 2:**

```
Input: n = 0
Output: 0
```

**Example 3:**

```
Input: n = 1
Output: 1
```

**Constraints:**

- `0 <= n <= 1e9`

## Approach 1: Perfect Squares

Number the bulbs from $1$ to $n$. Bulb $i$ is toggled on round $d$ exactly when $d$ divides $i$. It starts off, so it ends on if and only if it is toggled an odd number of times. That happens exactly when $i$ has an odd number of divisors.

Divisors usually come in pairs. If $d$ divides $i$, then $i / d$ also divides $i$, and those two divisors are different unless $d = i / d$. The only time a divisor pairs with itself is when $i = d^2$. Therefore only perfect squares have an odd number of divisors, and only those bulbs stay on.

The perfect squares between $1$ and $n$ are $1^2, 2^2, \ldots, k^2$, where $k$ is the largest integer with $k^2 \le n$. There are exactly $k$ such bulbs, so the answer is the integer square root of $n$. When $n = 0$, there are no bulbs and the answer is $0$.

For $n = 3$, the squares are only $1$, so one bulb stays on. For $n = 6$, the squares are $1$ and $4$, so two bulbs stay on.

The time complexity is $O(1)$ and the space complexity is $O(1)$.

<Tabs>
<TabItem value="py" label="Python">
<SolutionAuthor name="@wkw"/>

```py
from math import isqrt

class Solution:
    def bulbSwitch(self, n: int) -> int:
        return isqrt(n)
```

</TabItem>
</Tabs>
