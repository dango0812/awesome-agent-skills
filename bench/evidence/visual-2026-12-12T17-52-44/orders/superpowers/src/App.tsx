import { orders } from './data/orders';
import { OrdersPage } from './features/orders/OrdersPage';

export default function App() {
  return <OrdersPage orders={orders} />;
}
