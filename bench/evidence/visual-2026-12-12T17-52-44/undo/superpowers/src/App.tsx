import { ToastProvider } from './components/toast';
import { ProductList } from './features/products/product-list';

export default function App() {
  return (
    <ToastProvider>
      <main className="min-h-screen bg-gray-50">
        <ProductList />
      </main>
    </ToastProvider>
  );
}
