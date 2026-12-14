---
title: 'LeetCode 2088 – Count Fertile Pyramids in a Land'
description: 'Count upright and inverse fertile pyramids by storing the tallest pyramid at each apex, then repeating the scan on the flipped grid.'
tags: ['Array', 'Dynamic Programming', 'Matrix']
rating: 2105
---

# 2088 - Count Fertile Pyramids in a Land (Hard)

## Problem Link

https://leetcode.com/problems/count-fertile-pyramids-in-a-land

## Problem Statement

A farmer has a **rectangular grid** of land with `m` rows and `n` columns that can be divided into unit cells. Each cell is either **fertile** (represented by a `1`) or **barren** (represented by a `0`). All cells outside the grid are considered barren.

A **pyramidal plot** of land can be defined as a set of cells with the following criteria:

1. The number of cells in the set has to be **greater than** `1` and all cells must be **fertile**.
2. The **apex** of a pyramid is the **topmost** cell of the pyramid. The **height** of a pyramid is the number of rows it covers. Let `(r, c)` be the apex of the pyramid, and its height be `h`. Then, the plot comprises of cells `(i, j)` where `r <= i <= r + h - 1` **and** `c - (i - r) <= j <= c + (i - r)`.

An **inverse pyramidal plot** of land can be defined as a set of cells with similar criteria:

1. The number of cells in the set has to be **greater than** `1` and all cells must be **fertile**.
2. The **apex** of an inverse pyramid is the **bottommost** cell of the inverse pyramid. The **height** of an inverse pyramid is the number of rows it covers. Let `(r, c)` be the apex of the pyramid, and its height be `h`. Then, the plot comprises of cells `(i, j)` where `r - h + 1 <= i <= r` **and** `c - (r - i) <= j <= c + (r - i)`.

Some examples of valid and invalid pyramidal (and inverse pyramidal) plots are shown below. Black cells indicate fertile cells.

Given a **0-indexed** `m x n` binary matrix `grid` representing the farmland, return _the **total number** of pyramidal and inverse pyramidal plots that can be found in_ `grid`.

**Example 1:**

```
Input: grid = [[0,1,1,0],[1,1,1,1]]
Output: 2
Explanation: The 2 possible pyramidal plots are shown in blue and red respectively.
There are no inverse pyramidal plots in this grid.
Hence total number of pyramidal and inverse pyramidal plots is 2 + 0 = 2.
```

**Example 2:**

```
Input: grid = [[1,1,1],[1,1,1]]
Output: 2
Explanation: The pyramidal plot is shown in blue, and the inverse pyramidal plot is shown in red.
Hence the total number of plots is 1 + 1 = 2.
```

**Example 3:**

```
Input: grid = [[1,1,1,1,0],[1,1,1,1,1],[1,1,1,1,1],[0,1,0,0,1]]
Output: 13
Explanation: There are 7 pyramidal plots, 3 of which are shown in the 2nd and 3rd figures.
There are 6 inverse pyramidal plots, 2 of which are shown in the last figure.
The total number of plots is 7 + 6 = 13.
```

**Constraints:**

- `m == grid.length`
- `n == grid[i].length`
- `1 <= m, n <= 1000`
- `1 <= m * n <= 1e5`
- `grid[i][j]` is either `0` or `1`.

## Approach 1: Dynamic Programming

A plot is fixed by its apex and its height. An upright pyramid with apex $(r, c)$ and height $h$ covers row $r + k$ from column $c - k$ to column $c + k$, for every $k$ from $0$ to $h - 1$. An inverse pyramid is the same shape with the apex on the bottom row. Height $1$ is a single fertile cell, and the problem counts plots with more than one cell, so a cell whose tallest pyramid has height $h$ contributes the $h - 1$ plots of heights $2, 3, \ldots, h$. Each plot has one apex, so adding these contributions over every cell counts each plot once.

The helper $f$ counts inverse pyramids. It walks the rows from top to bottom and keeps the heights of the previous row in $prev$. The entry $prev[j]$ is the tallest inverse pyramid whose apex is column $j$ of that row. The scan starts from a row of zeros, since every cell outside the grid is barren.

For the current cell $x$ in column $j$, the cells directly above it are columns $j - 1$, $j$, and $j + 1$. Zipping $x$ with $[0] + prev$, $prev$, and $prev[1:] + [0]$ lines those three neighbors up with $x$. The inserted zeros are the missing neighbor past the left or right border. A barren cell gets height $0$. A fertile cell gets height

$$1 + \min(prev[j - 1],\ prev[j],\ prev[j + 1])$$

Because every grid value is $0$ or $1$, the expression `x and 1 + min(a, b, c)` returns that height when `x` is fertile and returns $0$ when `x` is barren.

The minimum is the exact limit. An inverse pyramid of height $h$ with apex $(i, j)$ contains three inverse pyramids of height $h - 1$, with apexes $(i - 1, j - 1)$, $(i - 1, j)$, and $(i - 1, j + 1)$. On the row $d$ steps above $(i, j)$, those pyramids cover $[j - d,\ j + d - 2]$, $[j - d + 1,\ j + d - 1]$, and $[j - d + 2,\ j + d]$. The ranges meet or overlap, and together they fill $[j - d,\ j + d]$, the segment the larger pyramid needs. A shorter neighbor leaves a gap in that segment, so the height stops at the minimum. Every smaller height with the same apex is valid as well: it keeps the apex and uses only the rows closest to it, which the taller pyramid already requires to be fertile.

Once the row is updated, $\sum prev - \sum row$ is the number of plots whose apex lies on this row. A fertile cell of height $h$ contributes $h$ to the first sum and $1$ to the second. A barren cell contributes $0$ to both.

An upright pyramid is an inverse pyramid after the land is flipped upside down. The slice $grid[::-1]$ reverses the list of rows, and $f$ only reads those rows, so the second call counts the upright pyramids. The answer is the sum of the two calls.

For $grid = [[0, 1, 1, 0], [1, 1, 1, 1]]$, every fertile cell in the first pass is next to a zero above it, so every height stays $1$ and $f$ returns $0$. After flipping, the grid is $[[1, 1, 1, 1], [0, 1, 1, 0]]$. The first row is again all height $1$. Each of the two middle cells on the second row then has heights $1, 1, 1$ above it, so both heights become $2$. Each contributes one plot, and the total is $2$.

The time complexity is $O(mn)$. The extra space is $O(n)$ for $prev$ and $O(m)$ for the reversed list of row references.

<Tabs>
<TabItem value="py" label="Python">
<SolutionAuthor name="@wkw"/>

```py
class Solution:
    def countPyramids(self, grid: list[list[int]]) -> int:
        def f(g):
            res, prev = 0, [0] * len(g[0])
            for row in g:
                prev = [x and 1 + min(a, b, c) for x, a, b, c in zip(row, [0] + prev, prev, prev[1:] + [0])]
                res += sum(prev) - sum(row)
            return res
        return f(grid) + f(grid[::-1])
```

</TabItem>
</Tabs>
