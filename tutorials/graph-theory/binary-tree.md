---
title: 'Binary Tree'
description: 'A tree in which each node has at most two children, called the left child and the right child.'
keywords:
  - leetcode
  - tutorial
  - binary tree
  - data structure
---

<TutorialCredits authors="@wkw"/>

## Overview

A binary tree is a tree data structure in which each node has at most two children, which are referred to as the left child and the right child. The root node is the topmost node in the tree and the leaf nodes are the nodes at the bottom with no children. Binary trees are commonly used to implement data structures such as binary search trees, which are used for efficient searching and sorting. The height of the binary tree is the number of edges from the root to the deepest leaf node. The depth of a node is the number of edges from the root to that node.

## Properties

- Level $$l$$ has at most $$2^l$$ nodes. Level $$0$$ is the root, so that level has $$1$$ node. A level reaches $$2^l$$ only when every slot on that level exists.
- Height here means the number of edges on the longest path from the root to a leaf. A binary tree of height $$h$$ has at most $$2^{h+1} - 1$$ nodes. A single root has height $$0$$ and $$1$$ node.

## Traversal

There are different ways to traverse trees - In-order, Pre-order, and Post-order. Supposing we have a binary tree with $5$ nodes,

![image](https://user-images.githubusercontent.com/35857179/180000691-7634f6e6-1c2b-4e6e-a52a-83f3218e2d6b.png)

### Pre-order

- Visit the root
- Traverse the left sub-tree
- Traverse the right sub-tree

<Tabs>
<TabItem value="cpp" label="C++">

```cpp
void preorder(TreeNode* node) {
    if (node == NULL) return;
    s.push_back(node->val);
    preorder(node->left);
    preorder(node->right);
}
```

</TabItem>

<TabItem value="py" label="Python">

```py
def preorder(node):
    if (node == None): return
    s.append(node.val)
    preorder(node.left)
    preorder(node.right)
```

</TabItem>
</Tabs>

### In-order

- Traverse the left sub-tree
- Visit the root
- Traverse the right sub-tree

<Tabs>
<TabItem value="cpp" label="C++">

```cpp
void inorder(TreeNode* node) {
    if (node == NULL) return;
    inorder(node->left);
    s.push_back(node->val);
    inorder(node->right);
}
```

</TabItem>

<TabItem value="py" label="Python">

```py
def inorder(node):
    if (node == None): return
    inorder(node.left)
    s.append(node.val)
    inorder(node.right)
```

</TabItem>
</Tabs>

### Post-order

- Traverse the left sub-tree
- Traverse the right sub-tree
- Visit the root

<Tabs>
<TabItem value="cpp" label="C++">

```cpp
void postorder(TreeNode* node) {
    if (node == NULL) return;
    postorder(node->left);
    postorder(node->right);
    s.push_back(node->val);
}
```

</TabItem>

<TabItem value="py" label="Python">

```py
def postorder(node):
    if (node == None): return
    postorder(node.left)
    postorder(node.right)
    s.append(node.val)
```

</TabItem>
</Tabs>

## Summary

| Traversal  | Path                  | Order                 |
| ---------- | --------------------- | --------------------- |
| Pre-order  | 1 -> 2 -> 4 -> 5 -> 3 | Root -> Left -> Right |
| In-order   | 4 -> 2 -> 5 -> 1 -> 3 | Left -> Root -> Right |
| Post-order | 4 -> 5 -> 2 -> 3 -> 1 | Left -> Right -> Root |
