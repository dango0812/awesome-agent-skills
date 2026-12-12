import { ToastProvider } from './components/ui/toast';
import { products } from './data/products';
import { ProductList } from './features/products/ProductList';

export default function App() {
  return (
    <ToastProvider>
      <main className="min-h-dvh bg-zinc-50">
        <ProductList initialProducts={products} />
      </main>
    </ToastProvider>
  );
}
