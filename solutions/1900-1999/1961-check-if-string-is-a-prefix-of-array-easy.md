---
title: 'LeetCode 1961 – Check If String Is a Prefix of Array'
description: 'Check whether a string equals the concatenation of the first k words for some positive k.'
tags: ['Array', 'Two Pointers', 'String']
rating: 1234
---

# 1961 - Check If String Is a Prefix of Array (Easy)

## Problem Link

https://leetcode.com/problems/check-if-string-is-a-prefix-of-array

## Problem Statement

Given a string `s` and an array of strings `words`, determine whether `s` is a **prefix string** of `words`.

A string `s` is a **prefix string** of `words` if `s` can be made by concatenating the first `k` strings in `words` for some **positive** `k` no larger than `words.length`.

Return `true` _if_ `s` _is a **prefix string** of_ `words`_, or_ `false` _otherwise_.

**Example 1:**

```
Input: s = "iloveleetcode", words = ["i","love","leetcode","apples"]
Output: true
Explanation:
s can be made by concatenating "i", "love", and "leetcode" together.
```

**Example 2:**

```
Input: s = "iloveleetcode", words = ["apples","i","love","leetcode"]
Output: false
Explanation:
It is impossible to make s using a prefix of arr.
```

**Constraints:**

- `1 <= words.length <= 100`
- `1 <= words[i].length <= 20`
- `1 <= s.length <= 1000`
- `words[i]` and `s` consist of only lowercase English letters.

## Approach 1: Prefix Concatenation

There are only $words.length$ candidate prefix strings. Concatenate the first $1$ word, the first $2$ words, and so on, up to the whole array. If $s$ equals any of those concatenations, then $s$ is a prefix string. Otherwise it is not.

A match must use whole words. For example, `"ilov"` is a prefix of `"iloveleetcode"`, but it does not equal any concatenation of complete words from the front of the array, so it is not a prefix string.

Start with an empty string $t$. Scan $words$ from left to right and append each word to $t$. After every append, compare $t$ with $s$. If they are equal, return true. If $t$ becomes longer than $s$, every later concatenation is even longer, so $s$ cannot match and we can return false. If the scan finishes without a match, return false.

For `words = ["i", "love", "leetcode", "apples"]`, the successive values of $t$ are:

- `"i"`
- `"ilove"`
- `"iloveleetcode"`
- `"iloveleetcodeapples"`

In Example 1, $t$ equals `"iloveleetcode"` after the first three words, so the answer is true. In Example 2, the successive concatenations are `"apples"`, `"applesi"`, `"applesilove"`, and `"applesiloveleetcode"`. None of them equals `"iloveleetcode"`, so the answer is false.

The time complexity is $O(L + n \cdot m)$ and the space complexity is $O(L)$, where $n$ is $words.length$, $L$ is the total length of all words, and $m$ is the length of $s$.

<Tabs>
<TabItem value="py" label="Python">
<SolutionAuthor name="@wkw"/>

```py
from itertools import accumulate

class Solution:
    def isPrefixString(self, s: str, words: list[str]) -> bool:
        return s in accumulate(words)
```

</TabItem>
</Tabs>
