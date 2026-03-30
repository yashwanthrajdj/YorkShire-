import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import SplashScreen from './pages/SplashScreen';
import HomeScreen from './pages/HomeScreen';
import MenuScreen from './pages/MenuScreen';
import ProductDetailScreen from './pages/ProductDetailScreen';
import CartScreen from './pages/CartScreen';
import OrdersScreen from './pages/OrdersScreen';
import ProfileScreen from './pages/ProfileScreen';
import AdminDashboard from './pages/AdminDashboard';
import PageWrapper from './components/PageWrapper';
import { ProductProvider } from './context/ProductContext';

function AnimatedRoutes() {
  const location = useLocation();
  
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<PageWrapper><SplashScreen /></PageWrapper>} />
        <Route path="/home" element={<PageWrapper><HomeScreen /></PageWrapper>} />
        <Route path="/menu" element={<PageWrapper><MenuScreen /></PageWrapper>} />
        <Route path="/product/:id" element={<PageWrapper><ProductDetailScreen /></PageWrapper>} />
        <Route path="/cart" element={<PageWrapper><CartScreen /></PageWrapper>} />
        <Route path="/orders" element={<PageWrapper><OrdersScreen /></PageWrapper>} />
        <Route path="/profile" element={<PageWrapper><ProfileScreen /></PageWrapper>} />
        <Route path="/admin" element={<PageWrapper><AdminDashboard /></PageWrapper>} />
      </Routes>
    </AnimatePresence>
  );
}

function App() {
  return (
    <ProductProvider>
      <BrowserRouter>
        <AnimatedRoutes />
      </BrowserRouter>
    </ProductProvider>
  );
}

export default App;
