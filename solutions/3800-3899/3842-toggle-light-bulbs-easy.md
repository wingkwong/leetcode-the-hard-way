---
title: 'LeetCode 3842 – Toggle Light Bulbs'
description: 'Find the bulbs that stay on by keeping only the bulb numbers that appear an odd number of times.'
tags: ['Array', 'Hash Table', 'Sorting', 'Simulation']
rating: 1161
---

# 3842 - Toggle Light Bulbs (Easy)

## Problem Link

https://leetcode.com/problems/toggle-light-bulbs

## Problem Statement

You are given an array `bulbs` of integers between 1 and 100.

There are 100 light bulbs numbered from 1 to 100. All of them are switched off initially.

For each element `bulbs[i]` in the array `bulbs`:

- If the `bulbs[i]th` light bulb is currently off, switch it on.
- Otherwise, switch it off.

Return the list of integers denoting the light bulbs that are on in the end, **sorted** in **ascending** order. If no bulb is on, return an empty list.

**Example 1:**

**Input:** bulbs = [10,30,20,10]

**Output:** [20,30]

**Explanation:**

- The `bulbs[0] = 10th` light bulb is currently off. We switch it on.
- The `bulbs[1] = 30th` light bulb is currently off. We switch it on.
- The `bulbs[2] = 20th` light bulb is currently off. We switch it on.
- The `bulbs[3] = 10th` light bulb is currently on. We switch it off.
- In the end, the 20th and the 30th light bulbs are on.

**Example 2:**

**Input:** bulbs = [100,100]

**Output:** []

**Explanation:**

- The `bulbs[0] = 100th` light bulb is currently off. We switch it on.
- The `bulbs[1] = 100th` light bulb is currently on. We switch it off.
- In the end, no light bulb is on.

**Constraints:**

- `1 <= bulbs.length <= 100`
- `1 <= bulbs[i] <= 100`

## Approach 1: Parity Counting

Every bulb starts off. Each time its number appears in $bulbs$, that bulb is toggled. Two toggles cancel, so the final state of a bulb depends only on how many times its number appears.

If a number appears an even number of times, the bulb ends off. If it appears an odd number of times, the bulb ends on. A number that never appears stays off and is ignored.

Collect the distinct numbers in $bulbs$, keep those whose occurrence count is odd, and sort the kept numbers in ascending order. If no count is odd, the result is empty.

In Example 1, $10$ appears twice, while $20$ and $30$ appear once. The bulbs that stay on are $20$ and $30$. In Example 2, $100$ appears twice, so no bulb stays on.

The time complexity is $O(n \cdot u + u \log u)$ and the space complexity is $O(u)$, where $n$ is $bulbs.length$ and $u$ is the number of distinct values in $bulbs$.

<Tabs>
<TabItem value="py" label="Python">
<SolutionAuthor name="@wkw"/>

```py
class Solution:
    def toggleLightBulbs(self, bulbs: list[int]) -> list[int]:
        return sorted(b for b in set(bulbs) if bulbs.count(b) % 2)
```

</TabItem>
</Tabs>
