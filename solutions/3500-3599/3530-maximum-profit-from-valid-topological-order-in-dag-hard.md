---
title: 'LeetCode 3530 – Maximum Profit from Valid Topological Order in DAG'
description: 'Maximize the sum of score times position over topological orders by filling a bitmask DP over processed node sets.'
tags:
  [
    'Array',
    'Dynamic Programming',
    'Bit Manipulation',
    'Graph Theory',
    'Topological Sort',
    'Bitmask',
  ]
rating: 2353
---

# 3530 - Maximum Profit from Valid Topological Order in DAG (Hard)

## Problem Link

https://leetcode.com/problems/maximum-profit-from-valid-topological-order-in-dag

## Problem Statement

You are given a **Directed Acyclic Graph (DAG)** with `n` nodes labeled from `0` to `n - 1`, represented by a 2D array `edges`, where `edges[i] = [ui, vi]` indicates a directed edge from node `ui` to `vi`. Each node has an associated **score** given in an array `score`, where `score[i]` represents the score of node `i`.

You must process the nodes in a **valid topological order**. Each node is assigned a **1-based position** in the processing order.

The **profit** is calculated by summing up the product of each node's score and its position in the ordering.

Return the **maximum** possible profit achievable with an optimal topological order.

A **topological order** of a DAG is a linear ordering of its nodes such that for every directed edge `u → v`, node `u` comes before `v` in the ordering.

**Example 1:**

**Input:** n = 2, edges = [[0,1]], score = [2,3]

**Output:** 8

**Explanation:**

Node 1 depends on node 0, so a valid order is `[0, 1]`.

| Node | Processing Order | Score | Multiplier | Profit Calculation |
| ---- | ---------------- | ----- | ---------- | ------------------ |
| 0    | 1st              | 2     | 1          | 2 × 1 = 2          |
| 1    | 2nd              | 3     | 2          | 3 × 2 = 6          |

The maximum total profit achievable over all valid topological orders is `2 + 6 = 8`.

**Example 2:**

**Input:** n = 3, edges = [[0,1],[0,2]], score = [1,6,3]

**Output:** 25

**Explanation:**

Nodes 1 and 2 depend on node 0, so the most optimal valid order is `[0, 2, 1]`.

| Node | Processing Order | Score | Multiplier | Profit Calculation |
| ---- | ---------------- | ----- | ---------- | ------------------ |
| 0    | 1st              | 1     | 1          | 1 × 1 = 1          |
| 2    | 2nd              | 3     | 2          | 3 × 2 = 6          |
| 1    | 3rd              | 6     | 3          | 6 × 3 = 18         |

The maximum total profit achievable over all valid topological orders is `1 + 6 + 18 = 25`.

**Constraints:**

- `1 <= n == score.length <= 22`
- `1 <= score[i] <= 10^5`
- `0 <= edges.length <= n * (n - 1) / 2`
- `edges[i] == [ui, vi]` denotes a directed edge from `ui` to `vi`.
- `0 <= ui, vi < n`
- `ui != vi`
- The input graph is **guaranteed** to be a **DAG**.
- There are no duplicate edges.

## Approach 1: Bitmask Dynamic Programming

The profit of an order is the sum of $score[i]$ times the 1-based position of node $i$. A larger score is worth more in a later position, but every edge $u \to v$ forces $u$ to appear before $v$. Because $n \le 22$, every subset of processed nodes can be represented by a bitmask.

Let $dp[mask]$ be the maximum profit obtainable after processing exactly the nodes in $mask$, in some valid order. Unreachable masks stay at $-1$. The empty set has $dp[0] = 0$.

From a reachable mask, the next node occupies position $k = |mask| + 1$. A node $i$ can be placed next when $i$ is not already in $mask$ and every prerequisite of $i$ is already in $mask$. Placing $i$ adds $score[i] \cdot k$ and moves to $mask$ with bit $i$ set. Keep the larger profit for that new mask.

The answer is $dp$ of the full set, after every node has been placed.

In Example 2, node $0$ must come first. After $\{0\}$, nodes $1$ and $2$ are both available. Placing $2$ before $1$ gives positions $2$ and $3$ to scores $3$ and $6$, which is better than the reverse order. The profit is $1 + 6 + 18 = 25$.

The time complexity is $O(2^n \cdot n)$ and the space complexity is $O(2^n)$, where $n$ is the number of nodes.

<Tabs>
<TabItem value="py" label="Python">
<SolutionAuthor name="@wkw"/>

```py
class Solution:
    def maxProfit(self, n: int, edges: List[List[int]], score: List[int]) -> int:
        pre = [0] * n
        for u, v in edges: pre[v] |= 1 << u
        dp = [-1] * (1 << n)
        dp[0] = 0
        for m in range(1 << n):
            if dp[m] < 0: continue
            k = m.bit_count() + 1
            for i in range(n):
                if not m >> i & 1 and pre[i] & m == pre[i]:
                    v = dp[m] + score[i] * k
                    if v > dp[m | 1 << i]:
                        dp[m | 1 << i] = v
        return dp[-1]
```

</TabItem>
</Tabs>
