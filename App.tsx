import React, { useState, useEffect, useContext } from 'react';
import { CartContext, CartProvider } from './context/CartContext';
import Header from './components/Header';
import NavBar from './components/NavBar';
import HomePage from './pages/HomePage';
import CartPage from './pages/CartPage';
import OrdersPage from './pages/OrdersPage';
import ProfilePage from './pages/ProfilePage';
import SignUpModal from './components/SignUpModal';
import AIAssistantButton from './components/AIAssistantButton';
import AIAssistantChat from './components/AIAssistantChat';
import LoadingSpinner from './components/LoadingSpinner';
import { products as initialProducts } from './data/products';
import { orders as initialOrders } from './data/orders';
import { addresses } from './data/addresses';
import type { Product, SignUpStep, Order, Page, CartItem } from './types';
import { WishlistProvider } from './context/WishlistContext';
import WishlistPage from './pages/WishlistPage';
import AddressPage from './pages/AddressPage';
import OrderTrackingPage from './pages/OrderTrackingPage';
import ProductDetailPage from './pages/ProductDetailPage';
import AboutPage from './pages/AboutPage';
import ReturnPolicyPage from './pages/ReturnPolicyPage';
import BackToTopButton from './components/BackToTopButton';
import OrderConfirmationPage from './pages/OrderConfirmationPage';
import { RatingProvider } from './context/RatingContext';
import CheckoutPage from './pages/CheckoutPage';
import CategoryProductsPage from './pages/CategoryProductsPage';
import ControlPanelPage from './pages/ControlPanelPage';

function AppContent() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [searchQuery, setSearchQuery] = useState('');
  const [showOnSaleOnly, setShowOnSaleOnly] = useState(false);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [isFiltered, setIsFiltered] = useState(false);
  const [signUpStep, setSignUpStep] = useState<SignUpStep>('closed');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [isAIChatOpen, setIsAIChatOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [allOrders, setAllOrders] = useState<Order[]>(initialOrders);
  const [allProducts, setAllProducts] = useState<Product[]>(initialProducts);
  const [confirmedOrder, setConfirmedOrder] = useState<Order | null>(null);

  const { cartItems, clearCart } = useContext(CartContext);
  
  const pageToTabMapping: Record<Page, string> = {
    home: 'الرئيسية',
    offers: 'العروض',
    cart: 'السلة',
    orders: 'الطلبات',
    profile: 'المزيد',
    wishlist: 'المزيد',
    addresses: 'المزيد',
    order_tracking: 'الطلبات',
    product_detail: 'الرئيسية',
    about: 'المزيد',
    return_policy: 'المزيد',
    order_confirmation: 'السلة',
    checkout: 'السلة',
    category_products: 'الرئيسية',
    control_panel: 'المزيد',
  };
  const activeTab = pageToTabMapping[currentPage] || 'الرئيسية';


  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowBackToTop(true);
      } else {
        setShowBackToTop(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  useEffect(() => {
    const query = searchQuery.toLowerCase();
    const isFiltering = query.length > 0 || showOnSaleOnly;
    setIsFiltered(isFiltering);

    if (isFiltering) {
      const results = allProducts.filter(product => {
        const nameMatches = product.name.toLowerCase().includes(query);
        const saleMatches = showOnSaleOnly ? product.onSale : true;
        return nameMatches && saleMatches;
      });
      setFilteredProducts(results);
      if (currentPage !== 'home') setCurrentPage('home');
    } else {
      setFilteredProducts([]);
    }
  }, [searchQuery, showOnSaleOnly, allProducts, currentPage]);

  const handlePhoneSubmit = (phone: string) => {
    setPhoneNumber(phone);
    setSignUpStep('otp');
  };

  const handleOtpSubmit = (otp: string) => {
    if (otp === '123456') {
      setSignUpStep('success');
    } else {
      alert('رمز التحقق غير صحيح.');
    }
  };

  const handleTabChange = (tab: string) => {
    setSelectedOrder(null);
    setSelectedProduct(null);
    setSelectedCategory(null);
    setConfirmedOrder(null);
    switch (tab) {
      case 'الرئيسية':
        setCurrentPage('home');
        break;
      case 'العروض':
        setShowOnSaleOnly(true);
        setCurrentPage('home');
        break;
      case 'السلة':
        setCurrentPage('cart');
        break;
      case 'الطلبات':
        setCurrentPage('orders');
        break;
      case 'المزيد':
        setCurrentPage('profile');
        break;
      default:
        setCurrentPage('home');
    }
  };
  
  const handleNavigate = (page: Page) => setCurrentPage(page);

  const handleCategorySelect = (categoryName: string) => {
    setSelectedCategory(categoryName);
    setCurrentPage('category_products');
    window.scrollTo(0, 0);
  };

  const handleConfirmOrder = (cartItemsForOrder: CartItem[], total: number, estimatedDelivery: string) => {
    const defaultShippingAddress = addresses.find(addr => addr.isDefault);

    if (!defaultShippingAddress) {
        console.error("Default shipping address not found!");
        // In a real app, you would prompt the user to add an address
        alert("الرجاء إضافة عنوان توصيل إفتراضي أولاً.");
        return;
    }
    
    const newOrder: Order = {
      id: `DHB-${Date.now().toString().slice(-4)}`,
      date: new Date().toISOString().split('T')[0],
      status: 'pending',
      total,
      items: cartItemsForOrder,
      trackingHistory: [{ status: 'pending', date: new Date().toISOString() }],
      shippingAddress: defaultShippingAddress,
      estimatedDelivery: estimatedDelivery,
    };

    setAllOrders(prevOrders => [newOrder, ...prevOrders]);
    setConfirmedOrder(newOrder);
    clearCart();
    setCurrentPage('order_confirmation');
    window.scrollTo(0, 0);
  };

  const handleAddProduct = (productData: Omit<Product, 'id' | 'rating' | 'ratingCount'>) => {
    const newProduct: Product = {
      id: Date.now(),
      rating: 0,
      ratingCount: 0,
      ...productData,
    };
    setAllProducts(prevProducts => [newProduct, ...prevProducts]);
  };

  const renderPage = () => {
    if (selectedProduct) {
      return <ProductDetailPage product={selectedProduct} onBack={() => setSelectedProduct(null)} />;
    }
    if (selectedOrder) {
      return <OrderTrackingPage order={selectedOrder} onBack={() => { setSelectedOrder(null); setCurrentPage('orders'); }} />;
    }
    if (selectedCategory && currentPage === 'category_products') {
      return <CategoryProductsPage products={allProducts} categoryName={selectedCategory} onBack={() => { setSelectedCategory(null); setCurrentPage('home'); }} onProductSelect={setSelectedProduct} />;
    }
    switch (currentPage) {
      case 'home':
        return <HomePage products={allProducts} filteredProducts={filteredProducts} isFiltered={isFiltered} onSignUpClick={() => setSignUpStep('form')} onProductSelect={setSelectedProduct} onCategorySelect={handleCategorySelect} />;
      case 'cart':
        return <CartPage onProceedToCheckout={() => setCurrentPage('checkout')} onStartShopping={() => handleTabChange('الرئيسية')} />;
      case 'orders':
        return <OrdersPage orders={allOrders} onOrderSelect={setSelectedOrder} />;
      case 'profile':
        return <ProfilePage onNavigate={handleNavigate} onOpenChat={() => setIsAIChatOpen(true)} currentPage={currentPage} />;
      case 'wishlist':
        return <WishlistPage products={allProducts} onBack={() => setCurrentPage('profile')} onProductSelect={setSelectedProduct} />;
      case 'addresses':
        return <AddressPage onBack={() => setCurrentPage('profile')} />;
      case 'about':
        return <AboutPage onBack={() => setCurrentPage('profile')} />;
      case 'return_policy':
        return <ReturnPolicyPage onBack={() => setCurrentPage('profile')} />;
      case 'control_panel':
        return <ControlPanelPage onBack={() => setCurrentPage('profile')} onAddProduct={handleAddProduct} />;
      case 'checkout': {
        const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
        const defaultShippingAddress = addresses.find(addr => addr.isDefault);

        if (!defaultShippingAddress) {
            alert("الرجاء تحديد عنوان توصيل إفتراضي أولاً.");
            setCurrentPage('addresses');
            return <AddressPage onBack={() => setCurrentPage('profile')} />;
        }

        if (cartItems.length === 0) {
            setCurrentPage('cart');
            return <CartPage onProceedToCheckout={() => setCurrentPage('checkout')} onStartShopping={() => handleTabChange('الرئيسية')} />;
        }

        return <CheckoutPage 
            cartItems={cartItems}
            totalPrice={total}
            shippingAddress={defaultShippingAddress}
            onConfirmOrder={(estimatedDelivery) => handleConfirmOrder(cartItems, total, estimatedDelivery)}
            onBackToCart={() => setCurrentPage('cart')} 
        />;
      }
      case 'order_confirmation':
        return confirmedOrder ? (
          <OrderConfirmationPage 
            order={confirmedOrder} 
            onTrackOrder={(order) => { 
              setSelectedOrder(order); 
              setCurrentPage('order_tracking'); 
            }}
            onGoHome={() => { 
              setConfirmedOrder(null); 
              setCurrentPage('home'); 
            }}
          />
        ) : <CartPage onProceedToCheckout={() => setCurrentPage('checkout')} onStartShopping={() => handleTabChange('الرئيسية')} />;
      default:
        return <HomePage products={allProducts} filteredProducts={filteredProducts} isFiltered={isFiltered} onSignUpClick={() => setSignUpStep('form')} onProductSelect={setSelectedProduct} onCategorySelect={handleCategorySelect} />;
    }
  };
  
  if (isLoading) {
    return <LoadingSpinner />;
  }

  const subPages: Page[] = ['wishlist', 'addresses', 'about', 'return_policy', 'order_confirmation', 'checkout', 'category_products', 'control_panel'];
  const showHeader = !selectedProduct && !selectedOrder && !subPages.includes(currentPage);

  return (
    <>
      <div className="bg-gray-50 min-h-screen font-sans">
        {showHeader && (
          <Header 
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            showOnSaleOnly={showOnSaleOnly}
            onSaleToggle={() => {
              const isTogglingOn = !showOnSaleOnly;
              setShowOnSaleOnly(isTogglingOn);
              if (isTogglingOn) setCurrentPage('home');
            }}
          />
        )}
        <main className={`${showHeader ? 'pt-28' : 'pt-4'} pb-24 container mx-auto px-2`}>
          {renderPage()}
        </main>
        <NavBar activeTab={activeTab} setActiveTab={handleTabChange} />
        <AIAssistantButton onClick={() => setIsAIChatOpen(true)} />
        <BackToTopButton isVisible={showBackToTop} />
      </div>
      
      <SignUpModal 
        step={signUpStep}
        phoneNumber={phoneNumber}
        onClose={() => setSignUpStep('closed')}
        onPhoneSubmit={handlePhoneSubmit}
        onOtpSubmit={handleOtpSubmit}
      />

      <AIAssistantChat 
        isOpen={isAIChatOpen}
        onClose={() => setIsAIChatOpen(false)}
      />
    </>
  );
}

function App() {
  return (
    <CartProvider>
      <WishlistProvider>
        <RatingProvider>
          <AppContent />
        </RatingProvider>
      </WishlistProvider>
    </CartProvider>
  );
}

export default App;
