---
title: 'Time Complexity'
description: 'How to estimate how many steps your solution takes as the input grows.'
hide_table_of_contents: false
keywords:
  - leetcode
  - tutorial
  - time complexity
---

<TutorialCredits authors="@wkw"/>

## Overview

Time complexity answers one question: if the input gets bigger, how many more steps does your code take?

We write the answer in Big O notation. $$n$$ is the input size. If the input is an array or a string, $$n$$ is its length.

Big O keeps the part that grows fastest and drops the rest.

- $$3n + 10$$ is $$O(n)$$. The $$3$$ and the $$+ 10$$ stop mattering once $$n$$ is large.
- $$n^2 + n$$ is $$O(n^2)$$. The $$n^2$$ term overtakes $$n$$.

We also talk about the worst case. If a search sometimes stops on the first item, the worst case is still "it might have to check every item".

<img width="840" alt="Chart of common Big O curves" src="https://user-images.githubusercontent.com/35857179/171774214-25ca6ee0-a108-482a-ade1-3bb0eacf93ad.png"/>

### The shapes you will see

| Notation | In plain words | A familiar example |
| --- | --- | --- |
| $$O(1)$$ | The step count stays the same when $$n$$ grows. | Read `a[0]`. |
| $$O(\log n)$$ | Each step throws away half of the remaining work. | Binary search. One million items takes about 20 steps. |
| $$O(n)$$ | You look at each item a constant number of times. | One loop from `0` to `n - 1`. |
| $$O(n \log n)$$ | You do a linear amount of work a logarithmic number of times. | A typical library sort. |
| $$O(n^2)$$ | A loop inside a loop, both running about $$n$$ times. | Check every pair. $$n = 1000$$ is about one million steps. |
| $$O(2^n)$$, $$O(n!)$$ | You try every subset, or every order. | Only safe for very small $$n$$. |

### What LeetCode usually allows

A solution that does more than about $$10^8$$ simple steps often gets Time Limit Exceeded. This table is a rule of thumb, not a proof.

| Input size | Complexity that usually passes |
| --- | --- |
| $$n \le 10$$ | $$O(n!)$$, $$O(n^6)$$, $$O(n^7)$$ |
| $$n \le 20$$ | $$O(2^n)$$ |
| $$n \le 80$$ | $$O(n^4)$$ |
| $$n \le 400$$ | $$O(n^3)$$ |
| $$n \le 7500$$ | $$O(n^2)$$ |
| $$n \le 10^6$$ | $$O(n)$$, $$O(n \log n)$$ |
| much larger | $$O(1)$$, $$O(\log n)$$ |

Read the constraints in the problem before you pick an approach. If $$n$$ can be $$10^5$$, a double loop over the whole array will not pass.

## Example 1: one loop is $$O(n)$$

The loop body runs once per item. Double the input, and you do about double the work.

<Tabs>
<TabItem value="py" label="Python">

```py
for i in range(n):
    # one constant-time step
    pass
```

</TabItem>

<TabItem value="cpp" label="C++">

```cpp
for (int i = 0; i < n; i++) {
    // one constant-time step
}
```

</TabItem>
</Tabs>

## Example 2: a loop inside a loop is $$O(n \cdot m)$$

The inner loop runs fully for every step of the outer loop. If both bounds are $$n$$, the total is $$O(n^2)$$.

<Tabs>
<TabItem value="py" label="Python">

```py
for i in range(n):
    for j in range(m):
        # this line runs n * m times
        pass
```

</TabItem>

<TabItem value="cpp" label="C++">

```cpp
for (int i = 0; i < n; i++) {
    for (int j = 0; j < m; j++) {
        // this line runs n * m times
    }
}
```

</TabItem>
</Tabs>

## Example 3: stop at the square root

This loop runs while $$i \cdot i \le n$$, which is the same as $$i \le \sqrt n$$. The step count is $$O(\sqrt n)$$.

`sqrt` returns a decimal, and comparing an integer with that decimal can be slightly off. Checking $$i \cdot i \le n$$ stays in integers.

<Tabs>
<TabItem value="py" label="Python">

```py
i = 2
while i * i <= n:
    # one step
    i += 1
```

</TabItem>

<TabItem value="cpp" label="C++">

```cpp
for (int i = 2; i * i <= n; i++) {
    // one step
}
```

</TabItem>
</Tabs>

## Useful Resources

- [Big-O_Cheat_Sheet-Letter.pdf](https://github.com/wingkwong/leetcode-the-hard-way/files/8829046/Big-O_Cheat_Sheet-Letter.pdf)
- [BIG-O.pdf](https://github.com/wingkwong/leetcode-the-hard-way/files/8829047/BIG-O.pdf)
