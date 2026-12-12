import { ToastProvider } from './components/toast/toast-provider';
import { ProductListPage } from './features/products/product-list-page';

export default function App() {
  return (
    <ToastProvider>
      <ProductListPage />
    </ToastProvider>
  );
}
