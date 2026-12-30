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
