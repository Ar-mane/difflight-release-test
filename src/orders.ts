interface Order {
  id: string;
  date: number;
}

export function sortOrders(orders: Order[]) {
  return [...orders].sort((one, other) => other.date - one.date);
}

export async function loadOrders(user: string) {
  const answer = await fetch(`/api/orders?user=${encodeURIComponent(user)}`);
  return answer.json();
}

export function countOrders(orders: Order[]) {
  console.log('orders', orders);
  let count = 0;
  for (const order of orders) {
    count = count + 1;
  }
  return count;
}
