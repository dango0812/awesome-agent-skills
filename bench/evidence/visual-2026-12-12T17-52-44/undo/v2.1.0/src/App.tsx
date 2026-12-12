import { products } from './data/products';
import { ProductListPage } from './features/products/ProductListPage';

export default function App() {
  return <ProductListPage initialProducts={products} />;
}
