import { render, screen } from '@testing-library/react';
import { Cart } from './cart';

const item = { id: '1', name: 'Tea', price: 4, quantity: 2 };

test('shows the total', () => {
  render(<Cart items={[item]} onRemove={() => {}} onPay={() => {}} />);
  expect(screen.getByText('€8.00')).toBeVisible();
});
