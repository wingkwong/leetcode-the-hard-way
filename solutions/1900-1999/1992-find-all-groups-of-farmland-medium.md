---
title: 'LeetCode 1992 – Find All Groups of Farmland'
description: 'Locate rectangular farmland groups by traversing connected cells and recording the corners of each group.'
tags: [Graphs, DFS, Matrix]
rating: 1539
---

# 1992 - Find All Groups of Farmland (Medium)

## Problem Link

https://leetcode.com/problems/find-all-groups-of-farmland/

## Problem Statement

You are given a 0-indexed m x n binary matrix land where a 0 represents a hectare of forested land and a 1 represents a hectare of farmland.

To keep the land organized, there are designated rectangular areas of hectares that consist entirely of farmland. These rectangular areas are called groups. No two groups are adjacent, meaning farmland in one group is not four-directionally adjacent to another farmland in a different group.

land can be represented by a coordinate system where the top left corner of land is (0, 0) and the bottom right corner of land is (m-1, n-1). Find the coordinates of the top left and bottom right corner of each group of farmland. A group of farmland with a top left corner at (r1, c1) and a bottom right corner at (r2, c2) is represented by the 4-length array [r1, c1, r2, c2].

Return a 2D array containing the 4-length arrays described above for each group of farmland in land. If there are no groups of farmland, return an empty array. You may return the answer in any order.

**Example 1:**: [](https://assets.leetcode.com/uploads/2021/07/27/screenshot-2021-07-27-at-12-23-15-copy-of-diagram-drawio-diagrams-net.png)

```
Input: land = [[1,0,0],[0,1,1],[0,1,1]]
Output: [[0,0,0,0],[1,1,2,2]]
Explanation:
The first group has a top left corner at land[0][0] and a bottom right corner at land[0][0].
The second group has a top left corner at land[1][1] and a bottom right corner at land[2][2].
```

**Example 2:** [](Input: land = [[1,0,0],[0,1,1],[0,1,1]] Output: [[0,0,0,0],[1,1,2,2]] Explanation: The first group has a top left corner at land[0][0] and a bottom right corner at land[0][0]. The second group has a top left corner at land[1][1] and a bottom right corner at land[2][2].)

```
Input: land = [[1,1],[1,1]]
Output: [[0,0,1,1]]
Explanation:
The first group has a top left corner at land[0][0] and a bottom right corner at land[1][1].
```

**Example 3:** [](https://assets.leetcode.com/uploads/2021/07/27/screenshot-2021-07-27-at-12-32-24-copy-of-diagram-drawio-diagrams-net.png)

```
Input: land = [[0]]
Output: []
Explanation:
There are no groups of farmland.
```

**Constraints:**

- m == land.length
- n == land[i].length
- $1 <= m, n <= 300$
- land consists of only 0's and 1's.
- Groups of farmland are rectangular in shape.

## Approach 1: Expand from the Top-Left

Every group of farmland is a solid rectangle, and two groups never touch. A rectangle has exactly one top-left cell. If we record a group only when we stand on that cell, each group is reported once.

A cell $(i, j)$ is the top-left of a group when all three of these are true:

1. $land[i][j]$ is farmland ($1$).
2. There is no farmland directly above it. That is true on the first row, and also when $land[i - 1][j]$ is forest.
3. There is no farmland directly to the left. That is true in the first column, and also when $land[i][j - 1]$ is forest.

In code, $i and land[i - 1][j]$ is true only when a row above exists **and** that cell is farmland. $not$ flips it, so the check means "no farmland above". The same idea applies to the cell on the left.

From that top-left cell, two short walks find the opposite corner:

- Move down column $j$ while the next cell is still farmland. The last farmland row is $r$.
- Move right along row $i$ while the next cell is still farmland. The last farmland column is $c$.

The group is a filled rectangle, so every row has the same width and every column has the same height. $(r, c)$ is the bottom-right corner. Append $[i, j, r, c]$.

Cells inside the rectangle are skipped later. Each of them has farmland above it or to its left, so they fail the top-left test.

Take $land = [[1,0,0],[0,1,1],[0,1,1]]$:

- $(0, 0)$ is farmland with nothing above or to the left. The cell below is forest, and the cell to the right is forest, so the group is $[0, 0, 0, 0]$.
- $(1, 1)$ is farmland. The cell above is forest, and the cell to the left is forest. Walking down reaches row $2$. Walking right reaches column $2$. The group is $[1, 1, 2, 2]$.
- $(1, 2)$, $(2, 1)$, and $(2, 2)$ are farmland too, but each has farmland above or to the left. They belong to the group already recorded.

No extra grid is needed. Groups never touch, and only a top-left cell starts a new answer.

The time complexity is $O(mn)$. Every cell is checked once, and the two walks only follow the top and left edges of each group. The space complexity is $O(1)$ besides the output.

<Tabs>
<TabItem value="py" label="Python">

<SolutionAuthor name="@wkw"/>

```py
class Solution:
    def findFarmland(self, land: list[list[int]]) -> list[list[int]]:
        m, n = len(land), len(land[0])
        res = []
        for i in range(m):
            for j in range(n):
                if land[i][j] and not (i and land[i - 1][j]) and not (j and land[i][j - 1]):
                    r, c = i, j
                    while r + 1 < m and land[r + 1][j]: r += 1
                    while c + 1 < n and land[i][c + 1]: c += 1
                    res.append([i, j, r, c])
        return res
```

</TabItem>
</Tabs>
