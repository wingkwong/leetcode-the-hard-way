---
title: 'LeetCode 1796 – Second Largest Digit in a String'
description: 'Collect the distinct digits in the string, then return the second largest one or -1 if fewer than two digits appear.'
tags: ['Hash Table', 'String']
rating: 1342
---

# 1796 - Second Largest Digit in a String (Easy)

## Problem Link

https://leetcode.com/problems/second-largest-digit-in-a-string

## Problem Statement

Given an alphanumeric string `s`, return the **second largest** numerical digit that appears in `s`, or `-1` if it does not exist.

An **alphanumeric** string is a string consisting of lowercase English letters and digits.

**Example 1:**

**Input:** s = "dfa12321afd"

**Output:** 2

**Explanation:** The digits that appear in `s` are `[1, 2, 3]`. The second largest digit is `2`.

**Example 2:**

**Input:** s = "abc1111"

**Output:** -1

**Explanation:** The digits that appear in `s` are `[1]`. There is no second largest digit.

**Constraints:**

- `1 <= s.length <= 500`
- `s` consists of only lowercase English letters and digits.

## Approach 1: Distinct Digits

Letters do not affect the answer, and a digit that appears more than once still counts as one value. Only the distinct digits in $s$ matter.

Scan $s$ and keep every digit that appears. After the scan, if fewer than two distinct digits remain, there is no second largest digit, so return $-1$. Otherwise sort those digits in increasing order and return the second-to-last value, which is the second largest.

In Example 1, the distinct digits are $1$, $2$, and $3$, so the second largest is $2$. In Example 2, the only distinct digit is $1$, so the answer is $-1$.

The time complexity is $O(n)$ and the space complexity is $O(1)$, where $n$ is the length of $s$. There are at most $10$ distinct digits, so sorting them takes constant time.

<Tabs>
<TabItem value="py" label="Python">
<SolutionAuthor name="@wkw"/>

```py
class Solution:
    def secondHighest(self, s: str) -> int:
        d = sorted({int(c) for c in s if c.isdigit()})
        return d[-2] if len(d) > 1 else -1
```

</TabItem>
</Tabs>
