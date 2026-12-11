---
title: 'LeetCode 3983 - Subsequence After One Replacement'
description: 'Check whether a string can become a subsequence of another with at most one character change using a greedy approach.'
tags: ['Two Pointers', 'String']
---

# 3983 - Subsequence After One Replacement (Medium)

## Problem Link

https://leetcode.com/problems/subsequence-after-one-replacement

## Problem Statement

You are given two strings `s` and `t` consisting of lowercase English letters.

You may choose **at most** one index in `s` and replace the character at that index with any lowercase English letter.

Return `true` if it is possible to make `s` a subsequence of `t`; otherwise, return `false`.

**Example 1:**

**Input:** s = "cat", t = "chat"

**Output:** true

**Explanation:**

- Replace `s[1]` from `'a'` to `'h'`. The resulting string is `"cht"`.
- `"cht"` is a subsequence of `"chat"` because we can match `'c'`, `'h'`, and `'t'` in order.

**Example 2:**

**Input:** s = "plane", t = "apple"

**Output:** false

**Explanation:**

- The characters `'p'`, `'l'`, and `'e'` can be matched in `t`, but the remaining characters cannot be matched while preserving the required order.
- Even after replacing any one character in `s`, it is impossible to make `s` a subsequence of `t`.

**Constraints:**

- `1 <= s.length, t.length <= 1e5`
- `s` and `t` consist only of lowercase English letters.

## Approach 1: Greedy

A subsequence keeps letters in the same order but allows gaps. For example, $cat$ is a subsequence of $chat$ because we can skip $h$. We scan $t$ from left to right and try to match the letters of $s$, with permission to change at most one letter in $s$.

We keep two counts. $i$ tells us how many letters from the start of $s$ we have matched without changing anything. $res$ tells us how many we have matched with at most one change.

For each letter $c$ in $t$, there are two ways to update $res$. If the next letter, $s[res]$, matches $c$, we can increase $res$ by one. Or we can take the $i$ letters matched without changes and change the next letter to $c$, giving us $i + 1$ matches. We keep the larger count. If neither option improves our progress, we simply skip $c$.

Then we update $i$ if its next letter matches $c$ normally. Updating $res$ before $i$ matters: it prevents us from using the same letter in $t$ twice. If $res$ reaches the length of $s$, we return $True$ because every letter has been matched. If we finish scanning $t$ first, we return $False$. 

The time complexity is $O(len(t))$ and the space complexity is $O(1)$.

<Tabs>
<TabItem value="py" label="Python">
<SolutionAuthor name="@wkw"/>

```py
class Solution:
    def canMakeSubsequence(self, s: str, t: str) -> bool:
        i = res = 0
        for c in t:
            res = max(res + (s[res] == c), i + 1)
            if res == len(s): return True
            i += s[i] == c
        return False
```

</TabItem>
</Tabs>