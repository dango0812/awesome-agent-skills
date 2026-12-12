import { orders } from './data/orders';
import { OrdersPage } from './orders/OrdersPage';

export default function App() {
  return <OrdersPage orders={orders} />;
}
