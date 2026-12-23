---
title: 'LeetCode 2262 – Total Appeal of A String'
description: "Sum the number of distinct characters over all substrings by tracking each character's contribution from its occurrence positions."
rating: 2033
---

# 2262 - Total Appeal of A String (Hard)

## Problem Link

https://leetcode.com/problems/total-appeal-of-a-string/

## Problem Statement

The **appeal** of a string is the number of **distinct** characters found in the string.

- For example, the appeal of `"abbca"` is `3` because it has `3` distinct characters: `'a'`, `'b'`, and `'c'`.

Given a string `s`, return _the **total appeal of all of its substrings.**_

A **substring** is a contiguous sequence of characters within a string.

**Example 1:**

```
Input: s = "abbca"
Output: 28
Explanation: The following are the substrings of "abbca":
- Substrings of length 1: "a", "b", "b", "c", "a" have an appeal of 1, 1, 1, 1, and 1 respectively. The sum is 5.
- Substrings of length 2: "ab", "bb", "bc", "ca" have an appeal of 2, 1, 2, and 2 respectively. The sum is 7.
- Substrings of length 3: "abb", "bbc", "bca" have an appeal of 2, 2, and 3 respectively. The sum is 7.
- Substrings of length 4: "abbc", "bbca" have an appeal of 3 and 3 respectively. The sum is 6.
- Substrings of length 5: "abbca" has an appeal of 3. The sum is 3.
The total sum is 5 + 7 + 7 + 6 + 3 = 28.
```

**Example 2:**

```
Input: s = "code"
Output: 20
Explanation: The following are the substrings of "code":
- Substrings of length 1: "c", "o", "d", "e" have an appeal of 1, 1, 1, and 1 respectively. The sum is 4.
- Substrings of length 2: "co", "od", "de" have an appeal of 2, 2, and 2 respectively. The sum is 6.
- Substrings of length 3: "cod", "ode" have an appeal of 3 and 3 respectively. The sum is 6.
- Substrings of length 4: "code" has an appeal of 4. The sum is 4.
The total sum is 4 + 6 + 6 + 4 = 20.
```

**Constraints:**

- `1 <= s.length <= 10^5`
- `s` consists of lowercase English letters.

## Approach 1: Last Occurrence

The appeal of a substring is the number of distinct characters in it. Instead of listing every substring, count how many substrings each character occurrence contributes to.

Consider the character $s[i]$. Let $p$ be the previous index where the same character appears, or $-1$ if $s[i]$ is the first occurrence. This occurrence is the first copy of that character in a substring exactly when the substring starts after $p$ and ends at or after $i$. There are $i - p$ choices for the start and $n - i$ choices for the end, where $n$ is the length of $s$. So $s[i]$ adds $(i - p) \cdot (n - i)$ to the total appeal.

Every substring counts each of its distinct characters once, at the leftmost occurrence of that character inside the substring. Adding these contributions over every index therefore gives the sum of appeals of all substrings.

The same count can be accumulated by ending index. Let $f(i)$ be the total appeal of all substrings that end at $i$. Those substrings are the substrings that end at $i - 1$, each extended by $s[i]$, plus the singleton $s[i]$. Extending a substring increases its appeal by $1$ only when $s[i]$ is new to it, which happens for exactly $i - p$ substrings. Therefore $f(i) = f(i - 1) + (i - p)$, and the answer is the sum of every $f(i)$. Each occurrence at index $k$ adds $k - p_k$ to every $f(i)$ with $i \ge k$, which is again $(k - p_k) \cdot (n - k)$.

Scan $s$ from left to right and remember the last index of each character. One form adds the full contribution of $s[i]$ immediately. The other updates $f(i)$ and adds that value to the answer.

For $s =$ `"abbca"`:

- Index $0$, `'a'`: previous index $-1$, contribution $(0 - (-1)) \cdot (5 - 0) = 5$.
- Index $1$, `'b'`: previous index $-1$, contribution $(1 - (-1)) \cdot (5 - 1) = 8$.
- Index $2$, `'b'`: previous index $1$, contribution $(2 - 1) \cdot (5 - 2) = 3$.
- Index $3$, `'c'`: previous index $-1$, contribution $(3 - (-1)) \cdot (5 - 3) = 8$.
- Index $4$, `'a'`: previous index $0$, contribution $(4 - 0) \cdot (5 - 4) = 4$.

The total is $5 + 8 + 3 + 8 + 4 = 28$. The ending appeals are $1, 3, 4, 8, 12$, and their sum is also $28$.

The time complexity is $O(n)$ and the space complexity is $O(1)$, where $n$ is the length of $s$.

<Tabs>
<TabItem value="py" label="Python">
<SolutionAuthor name="@wkw"/>

```py
class Solution:
    def appealSum(self, s: str) -> int:
        res, last = 0, {}
        for i, c in enumerate(s):
            res += (i - last.get(c, -1)) * (len(s) - i)
            last[c] = i
        return res
```

</TabItem>
<TabItem value="cpp" label="C++">
<SolutionAuthor name="@wkw"/>

```cpp
class Solution {
public:
    long long appealSum(string s) {
        long long ans = 0, cnt = 1, n = s.size();
        unordered_map<int, int> last;
        last[s[0]] = 1;
        for (int i = 0; i < n; i++) {
            cnt += i - last[s[i]] + 1;
            last[s[i]] = i + 1;
            ans += cnt;
        }
        return ans;
    }
};
```

</TabItem>
</Tabs>
