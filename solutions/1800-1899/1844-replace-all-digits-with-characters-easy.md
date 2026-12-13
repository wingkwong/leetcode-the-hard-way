---
title: 'LeetCode 1844 - Replace All Digits with Characters'
description: 'Replace digits with shifted letters using character codes and a single pass through the string.'
tags: ['String']
---

# 1844 - Replace All Digits with Characters (Easy)

## Problem Link

https://leetcode.com/problems/replace-all-digits-with-characters

## Problem Statement

You are given a **0-indexed** string `s` that has lowercase English letters in its **even** indices and digits in its **odd** indices.

You must perform an operation `shift(c, x)`, where `c` is a character and `x` is a digit, that returns the `xth` character after `c`.

- For example, `shift('a', 5) = 'f'` and `shift('x', 0) = 'x'`.

For every **odd** index `i`, you want to replace the digit `s[i]` with the result of the `shift(s[i-1], s[i])` operation.

Return `s`after replacing all digits. It is **guaranteed** that`shift(s[i-1], s[i])`will never exceed`'z'`.

**Note** that `shift(c, x)` is **not** a preloaded function, but an operation *to be implemented* as part of the solution.

**Example 1:**

```
Input: s = "a1c1e1"
Output: "abcdef"
Explanation: The digits are replaced as follows:
- s[1] -> shift('a',1) = 'b'
- s[3] -> shift('c',1) = 'd'
- s[5] -> shift('e',1) = 'f'
```

**Example 2:**

```
Input: s = "a1b2c3d4e"
Output: "abbdcfdhe"
Explanation: The digits are replaced as follows:
- s[1] -> shift('a',1) = 'b'
- s[3] -> shift('b',2) = 'd'
- s[5] -> shift('c',3) = 'f'
- s[7] -> shift('d',4) = 'h'
```

**Constraints:**

- `1 <= s.length <= 100`
- `s` consists only of lowercase English letters and digits.
- `shift(s[i-1], s[i]) <= 'z'` for all **odd** indices `i`.

## Approach 1: Simulation

We visit every odd index, starting at $1$ and moving forward by $2$. For each digit, we take the character code of the letter just before it and add the digit's value. We then convert the new code back into a letter and store it at the current index. For example, shifting $a$ by $1$ gives $b$. Once all digits have been replaced, we join the characters into a string and return it.

The time complexity is $O(n)$ and the space complexity is $O(n)$ where $n$ is the length of $s$.

<Tabs>
<TabItem value="py" label="Python">
<SolutionAuthor name="@wkw"/>

```py
class Solution:
    def replaceDigits(self, s: str) -> str:
        res = list(s)
        for i in range(1, len(res), 2):
            res[i] = chr(ord(res[i - 1]) + int(res[i]))
        return ''.join(res)
```

</TabItem>
</Tabs>