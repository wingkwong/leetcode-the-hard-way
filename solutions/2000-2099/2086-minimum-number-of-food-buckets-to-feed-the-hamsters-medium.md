---
title: 'LeetCode 2086 - Minimum Number of Food Buckets to Feed the Hamsters'
description: 'Minimize food buckets with a greedy solution that prioritizes right-side placement to feed adjacent hamsters.'
tags: ['String', 'Dynamic Programming', 'Greedy']
---

# 2086 - Minimum Number of Food Buckets to Feed the Hamsters (Medium)

## Problem Link

https://leetcode.com/problems/minimum-number-of-food-buckets-to-feed-the-hamsters

## Problem Statement

You are given a **0-indexed** string `hamsters` where `hamsters[i]` is either:

- `'H'` indicating that there is a hamster at index `i`, or
- `'.'` indicating that index `i` is empty.

You will add some number of food buckets at the empty indices in order to feed the hamsters. A hamster can be fed if there is at least one food bucket to its left or to its right. More formally, a hamster at index `i` can be fed if you place a food bucket at index `i - 1` **and/or** at index `i + 1`.

Return *the minimum number of food buckets you should **place at empty indices** to feed all the hamsters or*`-1`*if it is impossible to feed all of them*.

**Example 1:**

```
Input: hamsters = "H..H"
Output: 2
Explanation: We place two food buckets at indices 1 and 2.
It can be shown that if we place only one food bucket, one of the hamsters will not be fed.
```

**Example 2:**

```
Input: hamsters = ".H.H."
Output: 1
Explanation: We place one food bucket at index 2.
```

**Example 3:**

```
Input: hamsters = ".HHH."
Output: -1
Explanation: If we place a food bucket at every empty index as shown, the hamster at index 2 will not be able to eat.
```

**Constraints:**

- `1 <= hamsters.length <= 1e5`
- `hamsters[i]` is either`'H'` or `'.'`.

## Approach 1: Greedy

We go through the string from left to right. $res$ counts how many buckets we place and $b$ stores the position of the most recent bucket placed to the right of a hamster. Initially, $b$ is $-2$ which is outside the string.

If the current character is `.`, we skip it because there is no hamster to feed. If the current hamster is immediately to the right of the stored bucket, it is already fed, so we skip it too.

For a hamster that still needs food, we first try to place a bucket in the empty position immediately to its right. This is the best choice because that bucket feeds the current hamster and might also feed another hamster two positions ahead. We save its position in $b$.

If we cannot place a bucket on the right, we must place one on the left. If the hamster is at index $0$, or the position on its left is not empty, feeding it is impossible, so we return $-1$. Otherwise, we count a bucket on the left. We do not need to update $b$ in this case because this bucket cannot feed any hamster we have yet to visit. Each time we place a bucket, we increase $res$ by one. After checking every hamster, we return $res$.

The time complexity is $O(n)$ and the space complexity is $O(1)$.

<Tabs>
<TabItem value="py" label="Python">
<SolutionAuthor name="@wkw"/>

```py
class Solution:
    def minimumBuckets(self, hamsters: str) -> int:
        res, b = 0, -2
        for i, c in enumerate(hamsters):
            if c != 'H' or i == b + 1: continue
            if i + 1 < len(hamsters) and hamsters[i + 1] == '.': b = i + 1
            elif i == 0 or hamsters[i - 1] != '.': return -1
            res += 1
        return res
```

</TabItem>
</Tabs>