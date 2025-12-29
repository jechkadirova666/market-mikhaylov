import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Header } from '../widgets/header/ui/Header';
import { ProductList } from '../pages/products/ui/ProductList';
import { ProductDetailsPage } from '../pages/product-details/ui/ProductDetailsPage';
import { CreateProductPage } from '../pages/product-details/ui/CreateProductPage';
import { LoginPage } from '../pages/auth/ui/LoginPage';

function App() {
  return (
    <HashRouter>
      {/* Весь контент на черном фоне, но само окно логина будет белым как на скрине */}
      <div style={{ minHeight: '100vh', backgroundColor: '#000', color: 'white', fontFamily: 'sans-serif' }}>
        <Header />
        
        <main style={{ maxWidth: '1200px', margin: '0 auto', padding: '40px 20px' }}>
          <Routes>
            <Route path="/" element={<Navigate to="/products" />} />
            <Route path="/products" element={<ProductList />} />
            <Route path="/products/:id" element={<ProductDetailsPage />} />
            <Route path="/create" element={<CreateProductPage />} />
            {/* Путь к странице логина */}
            <Route path="/login" element={<LoginPage />} />
            <Route path="/create" element={<CreateProductPage />} />
            <Route path="/edit/:id" element={<CreateProductPage />} />
          </Routes>
        </main>
      </div>
    </HashRouter>
  );
}

export default App;