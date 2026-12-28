# The cart

![A cup of tea](../public/tea.png)

The cart shows what the customer chose, and the **total to pay**.

## Taxes

The tax is always **20%**.

## How to use it

1. Give the items to [`Cart`](../src/cart/cart.tsx).
2. Wait for `onPay`.

```tsx
<Cart items={items} onPay={pay} />
```

See also the [guide](guide.md).
