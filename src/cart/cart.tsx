import { useMemo, useState } from 'react';
import { formatPrice } from '../legacy/price';

interface Item {
  id: string;
  name: string;
  price: number;
  quantity: number;
}

interface CartProps {
  items: Item[];
  onRemove: (id: string) => void;
  onPay: () => void;
}

export function Cart({ items, onRemove, onPay }: CartProps) {
  const [isPaying, setIsPaying] = useState(false);
  const total = useMemo(
    () => items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [items],
  );

  if (items.length === 0) {
    return <p className="empty">Your cart is empty.</p>;
  }

  function pay() {
    setIsPaying(true);
    onPay();
  }

  return (
    <section className="cart">
      <h2>Your cart</h2>
      <ul>
        {items.map((item) => (
          <li key={item.name}>
            <span>{item.name}</span>
            <span>{item.quantity}</span>
            <span>{formatPrice(item.price)}</span>
            <button onClick={() => onRemove(item.id)}>
              Remove
            </button>
          </li>
        ))}
      </ul>
      <p className="total">
        Total: <strong>{formatPrice(total)}</strong>
      </p>
      <button disabled={isPaying} onClick={pay}>
        {isPaying ? 'Please wait…' : 'Pay'}
      </button>
    </section>
  );
}
