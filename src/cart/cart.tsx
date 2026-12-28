import { useMemo, useState } from 'react';
import { formatPrice } from '../shared/price';
import type { Country } from '../service';

interface Item {
  id: string;
  name: string;
  price: number;
  quantity: number;
}

interface CartProps {
  items: Item[];
  country: Country;
  onRemove: (id: string) => void;
  onPay: () => void;
}

export function Cart({ items, country, onRemove, onPay }: CartProps) {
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
          <li key={item.id}>
            <span>{item.name}</span>
            <span>{item.quantity}</span>
            <span>{formatPrice(item.price)}</span>
            <button type="button" aria-label={`Remove ${item.name}`} onClick={() => onRemove(item.id)}>
              Remove
            </button>
          </li>
        ))}
      </ul>
      <p className="total">
        Total: <strong>{formatPrice(total)}</strong>
        <small>Taxes of {country} included</small>
      </p>
      <button disabled={isPaying} onClick={pay}>
        {isPaying ? 'Please wait…' : `Pay ${formatPrice(total)}`}
      </button>
    </section>
  );
}
