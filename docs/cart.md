# The cart

![A cup of tea](../public/tea.png)

The cart shows what the customer chose, and the **total to pay**, *taxes included*.

## Taxes by country

| Country | Rate | Since |
| --- | ---: | --- |
| France | 20% | 2014 |
| Germany | 19% | 2007 |
| Spain | 21% | 2012 |

> An unknown country is an error, never a tax of 0%.

## How to use it

1. Give the items to [`Cart`](../src/cart/cart.tsx).
2. Give the country of the customer.
3. Wait for `onPay`.

```tsx
<Cart items={items} country="FR" onPay={pay} />
```

## Still to do

- [x] Show the amount on the button
- [ ] ~~Accept coupons~~ Ask the team about coupons
- [ ] Read the [guide](guide.md)
