---
title: 'LeetCode 2301 - Match Substring After Replacement'
description: 'Build bitmasks for allowed characters at each pattern position, then scan the text with bitwise shifts and AND to detect a complete match.'
tags: ['Array', 'Hash Table', 'String', 'String Matching']
---

# 2301 - Match Substring After Replacement (Hard)

## Problem Link

https://leetcode.com/problems/match-substring-after-replacement

## Problem Statement

You are given two strings `s` and `sub`. You are also given a 2D character array `mappings` where `mappings[i] = [oldi, newi]` indicates that you may perform the following operation **any** number of times:

- **Replace** a character `oldi` of `sub` with `newi`.

Each character in `sub` **cannot** be replaced more than once.

Return `true`*if it is possible to make*`sub`*a substring of*`s`*by replacing zero or more characters according to*`mappings`. Otherwise, return `false`.

A **substring** is a contiguous non-empty sequence of characters within a string.

**Example 1:**

```
Input: s = "fool3e7bar", sub = "leet", mappings = [["e","3"],["t","7"],["t","8"]]
Output: true
Explanation: Replace the first 'e' in sub with '3' and 't' in sub with '7'.
Now sub = "l3e7" is a substring of s, so we return true.
```

**Example 2:**

```
Input: s = "fooleetbar", sub = "f00l", mappings = [["o","0"]]
Output: false
Explanation: The string "f00l" is not a substring of s and no replacements can be made.
Note that we cannot replace '0' with 'o'.
```

**Example 3:**

```
Input: s = "Fool33tbaR", sub = "leetd", mappings = [["e","3"],["t","7"],["t","8"],["d","b"],["p","b"]]
Output: true
Explanation: Replace the first and second 'e' in sub with '3' and 'd' in sub with 'b'.
Now sub = "l33tb" is a substring of s, so we return true.
```

**Constraints:**

- `1 <= sub.length <= s.length <= 5000`
- `0 <= mappings.length <= 1000`
- `mappings[i].length == 2`
- `oldi != newi`
- `s` and `sub` consist of uppercase and lowercase English letters and digits.
- `oldi` and `newi` are either uppercase or lowercase English letters or digits.

## Approach 1: Bit Manipulation

The idea is to track many possible matches at once using a bitmask, a sequence of bits where each bit represents a position in $sub$. Positions are numbered starting at $0$ from the rightmost bit. For example, the mask $0101$ has positions $0$ and $2$ set.

First, we build $msk$. For each character, its mask records the positions in $sub$ where that character is allowed. Initially, these masks include only the original characters. The expression $1 << i$ sets bit $i$, and bitwise OR adds that position to the character's mask. A character without any recorded positions has a mask of zero.

Next, we add the allowed replacements. For each mapping from $x$ to $y$, we add every position originally containing $x$ to the mask for $y$. We use a separate copy, $ori$, of the original masks so replacements cannot chain. For example, mappings $a → b$ and $b → c$ must not allow an original $a$ to become $c$.

As we scan $s$, $res$ records which prefixes of $sub$ match substrings ending at the current character. If bit $i$ is set, the first $i + 1$ characters of $sub$ have matched.

The update $res = ((res << 1) | 1) \& msk[c]$ combines three operations. Shifting left moves existing matches forward by one position. Setting the lowest bit allows a new match to start at the current character. Taking bitwise AND with $msk[c]$ keeps only matches where the current character is allowed.

Finally, $target$ has only the bit for the last position of $sub$ set. If $res \& target$ is nonzero, the entire pattern has matched, so we return true. If the scan ends without a complete match, we return false.

The time complexity is $O((n + m + k)\lceil m / w \rceil)$ and the space complexity is $O(\lceil m / w \rceil)$ integer words where $n = |s|$, $m = |sub|$, $k = |mappings|$ and $w$ is the number of bits per integer word.

<Tabs>
<TabItem value="py" label="Python">
<SolutionAuthor name="@wkw"/>

```py
from collections import defaultdict

class Solution:
    def matchReplacement(self, s: str, sub: str, mappings: list[list[str]]) -> bool:
        res = 0
        msk = defaultdict(int)
        for i, c in enumerate(sub): msk[c] |= 1 << i
        ori = msk.copy()
        for x, y in mappings: msk[y] |= ori[x]
        target = 1 << (len(sub) - 1)
        for c in s:
            res = ((res << 1) | 1) & msk[c]
            if res & target: return True
        return False
```

</TabItem>
</Tabs>