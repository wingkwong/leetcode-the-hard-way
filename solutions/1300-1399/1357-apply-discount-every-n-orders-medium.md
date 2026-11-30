---
title: 'LeetCode 1357 – Apply Discount Every n Orders'
description: 'Implement the Cashier class using a product price map and customer counter to calculate bills and apply a percentage discount to every nth customer.'
tags: ['Array', 'Hash Table']
---

# 1357 - Apply Discount Every n Orders (Medium)

## Problem Link

https://leetcode.com/problems/apply-discount-every-n-orders

## Problem Statement

There is a supermarket that is frequented by many customers. The products sold at the supermarket are represented as two parallel integer arrays `products` and `prices`, where the `ith` product has an ID of `products[i]` and a price of `prices[i]`.

When a customer is paying, their bill is represented as two parallel integer arrays `product` and `amount`, where the `jth` product they purchased has an ID of `product[j]`, and `amount[j]` is how much of the product they bought. Their subtotal is calculated as the sum of each `amount[j] * (price of the jth product)`.

The supermarket decided to have a sale. Every `nth` customer paying for their groceries will be given a **percentage discount**. The discount amount is given by `discount`, where they will be given `discount` percent off their subtotal. More formally, if their subtotal is `bill`, then they would actually pay `bill * ((100 - discount) / 100)`.

Implement the `Cashier` class:

- `Cashier(int n, int discount, int[] products, int[] prices)` Initializes the object with `n`, the `discount`, and the `products` and their `prices`.
- `double getBill(int[] product, int[] amount)` Returns the final total of the bill with the discount applied (if any). Answers within `10-5` of the actual value will be accepted.

**Example 1:**

```
Input
["Cashier","getBill","getBill","getBill","getBill","getBill","getBill","getBill"]
[[3,50,[1,2,3,4,5,6,7],[100,200,300,400,300,200,100]],[[1,2],[1,2]],[[3,7],[10,10]],[[1,2,3,4,5,6,7],[1,1,1,1,1,1,1]],[[4],[10]],[[7,3],[10,10]],[[7,5,3,1,6,4,2],[10,10,10,9,9,9,7]],[[2,3,5],[5,3,2]]]
Output
[null,500.0,4000.0,800.0,4000.0,4000.0,7350.0,2500.0]
Explanation
Cashier cashier = new Cashier(3,50,[1,2,3,4,5,6,7],[100,200,300,400,300,200,100]);
cashier.getBill([1,2],[1,2]);                        // return 500.0. 1st customer, no discount.
                                                     // bill = 1 * 100 + 2 * 200 = 500.
cashier.getBill([3,7],[10,10]);                      // return 4000.0. 2nd customer, no discount.
                                                     // bill = 10 * 300 + 10 * 100 = 4000.
cashier.getBill([1,2,3,4,5,6,7],[1,1,1,1,1,1,1]);    // return 800.0. 3rd customer, 50% discount.
                                                     // Original bill = 1600
                                                     // Actual bill = 1600 * ((100 - 50) / 100) = 800.
cashier.getBill([4],[10]);                           // return 4000.0. 4th customer, no discount.
cashier.getBill([7,3],[10,10]);                      // return 4000.0. 5th customer, no discount.
cashier.getBill([7,5,3,1,6,4,2],[10,10,10,9,9,9,7]); // return 7350.0. 6th customer, 50% discount.
                                                     // Original bill = 14700, but with
                                                     // Actual bill = 14700 * ((100 - 50) / 100) = 7350.
cashier.getBill([2,3,5],[5,3,2]);                    // return 2500.0.  7th customer, no discount.
```

**Constraints:**

- `1 <= n <= 104`
- `0 <= discount <= 100`
- `1 <= products.length <= 200`
- `prices.length == products.length`
- `1 <= products[i] <= 200`
- `1 <= prices[i] <= 1000`
- The elements in `products` are **unique**.
- `1 <= product.length <= products.length`
- `amount.length == product.length`
- `product[j]` exists in `products`.
- `1 <= amount[j] <= 1000`
- The elements of `product` are **unique**.
- At most `1000` calls will be made to `getBill`.
- Answers within `10-5` of the actual value will be accepted.

## Approach 1: Simulation

Store the product prices in a map, with the product ID as the key and its price as the value. For example, if product $4$ costs $300$, the map stores $4 → 300$. This is useful because each product's price can be found directly from its ID. There is no need to search through the original product list whenever a bill is calculated.

The cashier also keeps three values: $n$, the discount percentage, and the number of customers served. The customer count starts at $0$. Each call to the billing method represents a new customer, so the count is increased by one at the start of the method.

To calculate the subtotal, go through the purchased product IDs and their amounts at the same time. For each product, use its ID to find its price in the map. Multiply that price by the amount purchased, then add the result to the subtotal. For example, if a product costs $200$ and the customer buys $3$, that product adds $600$ to the subtotal. After calculating the subtotal, check whether the current customer should receive the discount. Every $n$th customer gets it, so the discount applies when the customer count is divisible by $n$. In other words, the remainder of customer count / n must be $0$. If $n$ is $3$, the discount is applied to customers $3$, $6$, $9$, and so on.

To apply a percentage discount, multiply the subtotal by the percentage the customer still has to pay. This percentage is $(100 - discount) / 100$. For example, if the discount is $20$, the customer pays $(100 - 20) / 100 = 0.8$ of the subtotal. A subtotal of $500$ would therefore become $400$. If the customer is not eligible for a discount, return the original subtotal. The customer count must remain stored after the method finishes because the next call represents the next customer. The product price map should also be created only once in the constructor and reused for every bill.

Let $m$ be the number of products sold by the store and $k$ be the number of different products on a customer's bill. The time complexity is $O(m)$ for the constructor and $O(k)$ for $getBill$. The space complexity is $O(m)$. 

<Tabs>
<TabItem value="py" label="Python">
<SolutionAuthor name="@wkw"/>

```py
class Cashier:
    def __init__(self, n, discount, products, prices):
        self.n = n
        self.d = discount 
        self.p = dict(zip(products, prices))
        self.c = 0

    def getBill(self, product, amount):
        self.c = (self.c + 1) % self.n
        res = sum(self.p[x] * y for x, y in zip(product, amount))
        return res * (1 - self.d / 100) if not self.c else res
        


# Your Cashier object will be instantiated and called as such:
# obj = Cashier(n, discount, products, prices)
# param_1 = obj.getBill(product,amount)
```

</TabItem>
</Tabs>