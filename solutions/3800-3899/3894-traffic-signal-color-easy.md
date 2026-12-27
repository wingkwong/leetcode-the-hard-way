---
title: 'LeetCode 3894 – Traffic Signal Color'
description: 'Map the remaining traffic-signal time to Green, Orange, Red, or Invalid by checking the three given ranges.'
tags: ['Math', 'String', 'Simulation']
rating: 1223
---

# 3894 - Traffic Signal Color (Easy)

## Problem Link

https://leetcode.com/problems/traffic-signal-color

## Problem Statement

You are given an integer `timer` representing the remaining time (in seconds) on a traffic signal.

The signal follows these rules:

- If `timer == 0`, the signal is `"Green"`
- If `timer == 30`, the signal is `"Orange"`
- If `30 < timer <= 90`, the signal is `"Red"`

Return the current state of the signal. If none of the above conditions are met, return `"Invalid"`.

**Example 1:**

**Input:** timer = 60

**Output:** "Red"

**Explanation:**

Since `timer = 60`, and `30 < timer <= 90`, the answer is `"Red"`.

**Example 2:**

**Input:** timer = 5

**Output:** "Invalid"

**Explanation:**

Since `timer = 5`, it does not satisfy any of the given conditions, the answer is `"Invalid"`.

**Constraints:**

- `0 <= timer <= 1000`

## Approach 1: Simulation

The signal color is completely determined by the value of $timer$. The three valid cases do not overlap: $0$ is Green, $30$ is Orange, and every integer from $31$ through $90$ is Red.

Check those cases in that order. If $timer$ is $0$, return `"Green"`. If $timer$ is $30$, return `"Orange"`. If $timer$ is greater than $30$ and at most $90$, return `"Red"`. Every other value, including times from $1$ through $29$ and times greater than $90$, matches none of the rules, so return `"Invalid"`.

In Example 1, $timer = 60$ lies in $(30, 90]$, so the answer is `"Red"`. In Example 2, $timer = 5$ matches none of the three rules, so the answer is `"Invalid"`.

The time complexity is $O(1)$ and the space complexity is $O(1)$.

<Tabs>
<TabItem value="py" label="Python">
<SolutionAuthor name="@wkw"/>

```py
class Solution:
    def trafficSignal(self, timer: int) -> str:
        if timer == 0: res = "Green"
        elif timer == 30: res = "Orange"
        elif 30 < timer <= 90: res = "Red"
        else: res = "Invalid"
        return res
```

</TabItem>
</Tabs>
