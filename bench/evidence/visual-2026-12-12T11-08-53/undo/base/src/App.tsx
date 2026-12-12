import { ToastProvider } from './components/toast/ToastProvider';
import { ProductListPage } from './features/products/ProductListPage';

export default function App() {
  return (
    <ToastProvider>
      <ProductListPage />
    </ToastProvider>
  );
}
