---
title: 'LeetCode 3545 – Minimum Deletions for At Most K Distinct Characters'
description: 'Keep the k most frequent characters and delete every occurrence of the remaining characters.'
tags: ['Hash Table', 'String', 'Greedy', 'Sorting', 'Counting']
rating: 1211
---

# 3545 - Minimum Deletions for At Most K Distinct Characters (Easy)

## Problem Link

https://leetcode.com/problems/minimum-deletions-for-at-most-k-distinct-characters

## Problem Statement

You are given a string `s` consisting of lowercase English letters, and an integer `k`.

Your task is to delete some (possibly none) of the characters in the string so that the number of **distinct** characters in the resulting string is **at most** `k`.

Return the **minimum** number of deletions required to achieve this.

**Example 1:**

**Input:** s = "abc", k = 2

**Output:** 1

**Explanation:**

- `s` has three distinct characters: `'a'`, `'b'` and `'c'`, each with a frequency of 1.
- Since we can have at most `k = 2` distinct characters, remove all occurrences of any one character from the string.
- For example, removing all occurrences of `'c'` results in at most `k` distinct characters. Thus, the answer is 1.

**Example 2:**

**Input:** s = "aabb", k = 2

**Output:** 0

**Explanation:**

- `s` has two distinct characters (`'a'` and `'b'`) with frequencies of 2 and 2, respectively.
- Since we can have at most `k = 2` distinct characters, no deletions are required. Thus, the answer is 0.

**Example 3:**

**Input:** s = "yyyzz", k = 1

**Output:** 2

**Explanation:**

- `s` has two distinct characters (`'y'` and `'z'`) with frequencies of 3 and 2, respectively.
- Since we can have at most `k = 1` distinct character, remove all occurrences of any one character from the string.
- Removing all `'z'` results in at most `k` distinct characters. Thus, the answer is 2.

**Constraints:**

- `1 <= s.length <= 16`
- `1 <= k <= 16`
- `s` consists only of lowercase English letters.

## Approach 1: Counting and Greedy

A character still counts as distinct even if only one of its copies remains. Deleting some, but not all, copies of a character therefore never reduces the number of distinct characters. The only useful deletion is to remove every occurrence of a chosen character.

If $s$ already has at most $k$ distinct characters, no deletion is needed. Otherwise some characters must disappear completely. Each removed character costs exactly its frequency, so the cheapest choice is to keep the $k$ most frequent characters and delete every occurrence of the others.

Count the frequency of each distinct character, sort those frequencies in increasing order, and add up every frequency except the largest $k$. That sum is the minimum number of deletions.

In Example 1, the frequencies are $1, 1, 1$. Keeping any two characters leaves one deletion. In Example 2, there are already two distinct characters, so the answer is $0$. In Example 3, the frequencies are $2$ and $3$. Keeping `'y'` deletes the two copies of `'z'`.

The time complexity is $O(n + a \log a)$ and the space complexity is $O(a)$, where $n$ is the length of $s$ and $a$ is the number of distinct characters in $s$.

<Tabs>
<TabItem value="py" label="Python">
<SolutionAuthor name="@wkw"/>

```py
class Solution:
    def minDeletion(self, s: str, k: int) -> int:
        return sum(sorted(map(s.count, set(s)))[:-k])
```

</TabItem>
</Tabs>
