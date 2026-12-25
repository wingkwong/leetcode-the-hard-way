---
title: 'LeetCode 672 – Bulb Switcher II'
description: 'Count reachable bulb states after exactly presses flips by reducing the room to the first three bulbs and using the small press cases.'
tags: ['Math', 'Bit Manipulation', 'Depth-First Search', 'Breadth-First Search']
---

# 672 - Bulb Switcher II (Medium)

## Problem Link

https://leetcode.com/problems/bulb-switcher-ii

## Problem Statement

There is a room with `n` bulbs labeled from `1` to `n` that all are turned on initially, and **four buttons** on the wall. Each of the four buttons has a different functionality where:

- **Button 1:** Flips the status of all the bulbs.
- **Button 2:** Flips the status of all the bulbs with even labels (i.e., `2, 4, ...`).
- **Button 3:** Flips the status of all the bulbs with odd labels (i.e., `1, 3, ...`).
- **Button 4:** Flips the status of all the bulbs with a label `j = 3k + 1` where `k = 0, 1, 2, ...` (i.e., `1, 4, 7, 10, ...`).

You must make **exactly** `presses` button presses in total. For each press, you may pick **any** of the four buttons to press.

Given the two integers `n` and `presses`, return _the number of **different possible statuses** after performing all_ `presses` _button presses_.

**Example 1:**

```
Input: n = 1, presses = 1
Output: 2
Explanation: Status can be:
- [off] by pressing button 1
- [on] by pressing button 2
```

**Example 2:**

```
Input: n = 2, presses = 1
Output: 3
Explanation: Status can be:
- [off, off] by pressing button 1
- [on, off] by pressing button 2
- [off, on] by pressing button 3
```

**Example 3:**

```
Input: n = 3, presses = 1
Output: 4
Explanation: Status can be:
- [off, off, off] by pressing button 1
- [on, off, on] by pressing button 2
- [off, on, off] by pressing button 3
- [off, on, on] by pressing button 4
```

**Constraints:**

- `1 <= n <= 1000`
- `0 <= presses <= 1000`

## Approach 1: Case Analysis

Pressing the same button twice restores every bulb, and the order of presses does not matter. Only the parity of each button matters, together with whether the unused presses can be spent in pairs.

The bulbs also repeat. Button 1 flips every bulb, button 2 flips even labels, button 3 flips odd labels, and button 4 flips labels congruent to $1$ modulo $3$. Those rules depend only on the label modulo $6$. Moreover, the final states of bulbs $1$, $2$, and $3$ determine every later bulb. Bulb $4$ flips exactly when bulbs $1$, $2$, and $3$ have an odd number of flips among them. Bulb $5$ always matches bulb $3$, and bulb $6$ always matches bulb $2$. Therefore two rooms with the same first $\min(n, 3)$ bulbs have the same number of reachable statuses, and it is enough to treat $n$ as $\min(n, 3)$.

If $presses = 0$, no button is pressed, so only the initial all-on status is possible.

If $n = 1$, buttons $1$, $3$, and $4$ all flip the only bulb, while button $2$ does nothing. After at least one press the bulb can be on or off, so there are $2$ statuses.

If $n = 2$, one press produces three statuses: both off from button $1$, `[on, off]` from button $2$, and `[off, on]` from button $3$ or button $4$. With two or more presses, the remaining status `[on, on]` is also reachable, for example by pressing button $2$ and then button $3$. There are only four possible statuses of two bulbs, so the answer is $4$.

If $n \ge 3$, the four buttons produce four different statuses after one press. After two presses, pressing the same button twice returns to all on, and the six pairs of different buttons produce six more statuses, for $7$ statuses in total. After three or more presses, every combination of the independent flips is reachable. Button $1$ has the same effect as pressing buttons $2$ and $3$ together, so three independent choices remain and there are $2^3 = 8$ statuses.

The time complexity is $O(1)$ and the space complexity is $O(1)$.

<Tabs>
<TabItem value="py" label="Python">
<SolutionAuthor name="@wkw"/>

```py
class Solution:
    def flipLights(self, n: int, presses: int) -> int:
        n = min(n, 3)
        if presses == 0: res = 1
        elif n == 1: res = 2
        elif n == 2: res = 3 if presses == 1 else 4
        else: res = 4 if presses == 1 else 7 if presses == 2 else 8
        return res
```

</TabItem>
</Tabs>
