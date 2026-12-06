import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { MobileBottomBar } from './components/MobileBottomBar';
import { Toast } from './components/Toast';
import { BookingModal } from './components/modals/BookingModal';
import { CartDrawer } from './components/modals/CartDrawer';
import { CheckoutModal } from './components/modals/CheckoutModal';
import { ProductModal } from './components/modals/ProductModal';
import { PRODUCTS } from './data/products';
import { localizeProduct } from './i18n/catalogHi';
import { useLanguage } from './i18n/LanguageContext';
import { UI_TEXT } from './i18n/ui';
import { AdminPage } from './pages/AdminPage';
import { ClinicPage } from './pages/ClinicPage';
import { ConsultPage } from './pages/ConsultPage';
import { GuidesPage } from './pages/GuidesPage';
import { HomePage } from './pages/HomePage';
import { IndoreCarePage } from './pages/IndoreCarePage';
import { LegalPage } from './pages/LegalPage';
import { PlantsPage } from './pages/PlantsPage';
import { ShopPage } from './pages/ShopPage';
import { TrackOrderPage } from './pages/TrackOrderPage';
import type { AppRoute, CartItem, PlantCategory, Product } from './types';
import {
  DEFAULT_PAYMENT_CONFIG,
  fetchPaymentConfigApi,
  fetchSocialStatsApi,
  type PaymentConfig,
  type PublicSocialStats,
} from './utils/api';

const SOCIAL_STATS_STORAGE_KEY = 'mali_india_social_stats_v1';
const PAYMENT_CONFIG_STORAGE_KEY = 'mali_india_payment_config_v1';

const DEFAULT_SOCIAL_STATS: PublicSocialStats = {
  username: 'mali_india777',
  followersCount: 72700,
  views90d: 0,
  source: 'fallback',
  apiConfigured: false,
  fetchedAt: null,
};

function loadCachedSocialStats(): PublicSocialStats {
  if (typeof window === 'undefined') return DEFAULT_SOCIAL_STATS;
  try {
    const raw = window.localStorage.getItem(SOCIAL_STATS_STORAGE_KEY);
    if (!raw) return DEFAULT_SOCIAL_STATS;
    const parsed = JSON.parse(raw) as Partial<PublicSocialStats>;
    if (typeof parsed.followersCount === 'number' && parsed.followersCount > 0) {
      return { ...DEFAULT_SOCIAL_STATS, ...parsed };
    }
  } catch {
    // Ignore storage issues
  }
  return DEFAULT_SOCIAL_STATS;
}

function loadCachedPaymentConfig(): PaymentConfig {
  if (typeof window === 'undefined') return DEFAULT_PAYMENT_CONFIG;
  try {
    const raw = window.localStorage.getItem(PAYMENT_CONFIG_STORAGE_KEY);
    if (!raw) return DEFAULT_PAYMENT_CONFIG;
    const parsed = JSON.parse(raw) as Partial<PaymentConfig>;
    if (parsed.upiId && parsed.payeeName) {
      return { ...DEFAULT_PAYMENT_CONFIG, ...parsed };
    }
  } catch {
    // Ignore storage issues
  }
  return DEFAULT_PAYMENT_CONFIG;
}

const CART_STORAGE_KEY = 'mali_india_cart_v1';

const VALID_ROUTES = new Set<AppRoute>([
  '/',
  '/plants',
  '/shop',
  '/clinic',
  '/consult',
  '/indore-care',
  '/guides',
  '/about',
  '/contact',
  '/privacy',
  '/terms',
  '/refund-shipping',
  '/track',
  '/admin',
]);

function parseHashRoute(): AppRoute {
  if (typeof window === 'undefined') return '/';
  const raw = window.location.hash.replace(/^#/, '').split('?')[0];
  const normalized = (raw.startsWith('/') ? raw : `/${raw}`) as AppRoute;
  return VALID_ROUTES.has(normalized) ? normalized : '/';
}

const PRODUCT_BY_ID = new Map(PRODUCTS.map((p) => [p.id, p]));

function loadSavedCart(): CartItem[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    // Reconcile persisted items against active catalog so removed SKUs drop and updated prices sync immediately.
    return parsed.reduce<CartItem[]>((acc, entry) => {
      const id = entry?.product?.id;
      const qty = Number(entry?.quantity);
      const liveProduct = typeof id === 'string' ? PRODUCT_BY_ID.get(id) : undefined;
      if (liveProduct && Number.isFinite(qty) && qty >= 1) {
        acc.push({ product: liveProduct, quantity: Math.floor(qty) });
      }
      return acc;
    }, []);
  } catch {
    return [];
  }
}

export function App(): React.ReactElement {
  const { lang } = useLanguage();
  const [route, setRoute] = useState<AppRoute>(parseHashRoute);
  const [cartItems, setCartItems] = useState<CartItem[]>(loadSavedCart);

  // Cross-page navigation state
  const [plantSearchPrefill, setPlantSearchPrefill] = useState('');
  const [plantCategoryPrefill, setPlantCategoryPrefill] =
    useState<PlantCategory>('All Plants');
  const [bookingInitialIssue, setBookingInitialIssue] = useState('');

  // Quick overlays available from any page
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  // Toast feedback
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const [socialStats, setSocialStats] = useState<PublicSocialStats>(loadCachedSocialStats);
  const [paymentConfig, setPaymentConfig] = useState<PaymentConfig>(loadCachedPaymentConfig);

  const refreshPaymentConfig = useCallback(() => {
    fetchPaymentConfigApi().then((res) => {
      if (res.ok && res.data?.payment) {
        setPaymentConfig(res.data.payment);
        try {
          window.localStorage.setItem(
            PAYMENT_CONFIG_STORAGE_KEY,
            JSON.stringify(res.data.payment)
          );
        } catch {
          // Ignore storage issues
        }
      }
    });
  }, []);

  const refreshSocialStats = useCallback(() => {
    fetchSocialStatsApi().then((res) => {
      if (res.ok && res.data?.social) {
        setSocialStats(res.data.social);
        try {
          window.localStorage.setItem(
            SOCIAL_STATS_STORAGE_KEY,
            JSON.stringify(res.data.social)
          );
        } catch {
          // Ignore storage issues
        }
      }
    });
  }, []);

  useEffect(() => {
    refreshSocialStats();
    refreshPaymentConfig();
    const onStatsUpdated = (event: Event) => {
      const detail = (event as CustomEvent<PublicSocialStats | undefined>).detail;
      if (detail && typeof detail.followersCount === 'number') {
        setSocialStats(detail);
        try {
          window.localStorage.setItem(SOCIAL_STATS_STORAGE_KEY, JSON.stringify(detail));
        } catch {
          // Ignore storage issues
        }
      } else {
        refreshSocialStats();
      }
    };
    const onPaymentUpdated = (event: Event) => {
      const detail = (event as CustomEvent<PaymentConfig | undefined>).detail;
      if (detail && detail.upiId) {
        setPaymentConfig(detail);
        try {
          window.localStorage.setItem(PAYMENT_CONFIG_STORAGE_KEY, JSON.stringify(detail));
        } catch {
          // Ignore storage issues
        }
      } else {
        refreshPaymentConfig();
      }
    };
    const onVisible = () => {
      if (document.visibilityState === 'visible') {
        refreshSocialStats();
        refreshPaymentConfig();
      }
    };
    const onFocus = () => {
      refreshSocialStats();
      refreshPaymentConfig();
    };
    window.addEventListener('mali-social-stats-updated', onStatsUpdated);
    window.addEventListener('mali-payment-updated', onPaymentUpdated);
    window.addEventListener('focus', onFocus);
    document.addEventListener('visibilitychange', onVisible);
    return () => {
      window.removeEventListener('mali-social-stats-updated', onStatsUpdated);
      window.removeEventListener('mali-payment-updated', onPaymentUpdated);
      window.removeEventListener('focus', onFocus);
      document.removeEventListener('visibilitychange', onVisible);
    };
  }, [refreshSocialStats, refreshPaymentConfig]);

  useEffect(() => {
    if (route === '/' || route === '/about') {
      refreshSocialStats();
    }
  }, [route, refreshSocialStats]);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // Ignore storage errors
    }
  }, [cartItems]);

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHashRoute());
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = useCallback(
    (
      nextRoute: AppRoute,
      options?: { searchQuery?: string; plantCategory?: PlantCategory }
    ) => {
      if (options?.searchQuery !== undefined) {
        setPlantSearchPrefill(options.searchQuery);
      } else if (nextRoute !== '/plants') {
        setPlantSearchPrefill('');
      }

      if (options?.plantCategory !== undefined) {
        setPlantCategoryPrefill(options.plantCategory);
      } else if (nextRoute !== '/plants') {
        setPlantCategoryPrefill('All Plants');
      }

      if (nextRoute === '/consult') {
        setBookingInitialIssue('');
      }

      setRoute(nextRoute);
      if (typeof window !== 'undefined') {
        const nextHash = `#${nextRoute}`;
        if (window.location.hash !== nextHash) {
          window.location.hash = nextHash;
        }
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    []
  );

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const handleBookFromAnywhere = (prefillIssue = '') => {
    setBookingInitialIssue(prefillIssue);
    setRoute('/consult');
    if (typeof window !== 'undefined') {
      if (window.location.hash !== '#/consult') {
        window.location.hash = '#/consult';
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleBookQuickModal = (prefillIssue = '') => {
    setBookingInitialIssue(prefillIssue);
    setBookingModalOpen(true);
  };

  const handleAddToCart = (product: Product, quantity = 1) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { product, quantity }];
    });
    const view = localizeProduct(product, lang);
    const toastT = UI_TEXT[lang].toast;
    const itemName = view.displayName;
    showToast(
      toastT.addedSuffix
        ? `${toastT.addedPrefix} ${itemName} ${toastT.addedSuffix}`
        : `${toastT.addedPrefix} ${itemName}`
    );
  };

  const handleUpdateCartQuantity = (productId: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.product.id === productId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveCartItem = (productId: string) => {
    setCartItems((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const handleProceedToCheckout = () => {
    setCartOpen(false);
    setCheckoutOpen(true);
  };

  const handleOrderConfirmed = () => {
    setCartItems([]);
  };

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const renderPage = () => {
    switch (route) {
      case '/':
        return (
          <HomePage
            socialStats={socialStats}
            onNavigate={navigate}
            onQuickView={(product) => setQuickViewProduct(product)}
            onAddToCart={(product) => handleAddToCart(product, 1)}
            onBookCheckup={handleBookQuickModal}
          />
        );
      case '/plants':
        return (
          <PlantsPage
            initialSearch={plantSearchPrefill}
            initialCategory={plantCategoryPrefill}
            onQuickView={(product) => setQuickViewProduct(product)}
            onAddToCart={(product) => handleAddToCart(product, 1)}
          />
        );
      case '/shop':
        return (
          <ShopPage
            onQuickView={(product) => setQuickViewProduct(product)}
            onAddToCart={(product) => handleAddToCart(product, 1)}
            onNavigate={(r) => navigate(r)}
          />
        );
      case '/clinic':
        return (
          <ClinicPage
            onAddToCart={(product) => handleAddToCart(product, 1)}
            onQuickViewProduct={(product) => setQuickViewProduct(product)}
            onBookWithSymptom={(issue) => handleBookFromAnywhere(issue)}
          />
        );
      case '/consult':
        return <ConsultPage initialIssue={bookingInitialIssue} paymentConfig={paymentConfig} />;
      case '/indore-care':
        return <IndoreCarePage />;
      case '/guides':
        return (
          <GuidesPage
            onAddToCart={(product) => handleAddToCart(product, 1)}
            onBookCheckup={(issue) => handleBookFromAnywhere(issue)}
          />
        );
      case '/about':
        return <LegalPage docKey="about" socialStats={socialStats} onNavigate={(r) => navigate(r)} />;
      case '/contact':
        return <LegalPage docKey="contact" onNavigate={(r) => navigate(r)} />;
      case '/privacy':
        return <LegalPage docKey="privacy" onNavigate={(r) => navigate(r)} />;
      case '/terms':
        return <LegalPage docKey="terms" onNavigate={(r) => navigate(r)} />;
      case '/refund-shipping':
        return <LegalPage docKey="refund-shipping" onNavigate={(r) => navigate(r)} />;
      case '/track':
        return <TrackOrderPage />;
      case '/admin':
        return <AdminPage />;
    }
  };

  return (
    <div className="flex min-h-screen flex-col text-[#1C2621]">
      <Header
        currentRoute={route}
        cartCount={cartCount}
        onNavigate={(r) => navigate(r)}
        onOpenCart={() => setCartOpen(true)}
      />

      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={route}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.18 }}
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer onNavigate={(r) => navigate(r)} />

      <MobileBottomBar
        currentRoute={route}
        cartCount={cartCount}
        onNavigate={(r) => navigate(r)}
        onOpenCart={() => setCartOpen(true)}
      />

      <Toast
        message={toastMessage}
        onDismiss={() => setToastMessage(null)}
        onAction={() => {
          setToastMessage(null);
          setCartOpen(true);
        }}
      />

      <BookingModal
        open={bookingModalOpen}
        initialIssue={bookingInitialIssue}
        paymentConfig={paymentConfig}
        onClose={() => setBookingModalOpen(false)}
      />

      <ProductModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={(product, qty) => handleAddToCart(product, qty)}
        onBookForProduct={(productName) => {
          setQuickViewProduct(null);
          handleBookFromAnywhere(`Guidance & care checkup for: ${productName}`);
        }}
      />

      <CartDrawer
        open={cartOpen}
        items={cartItems}
        onClose={() => setCartOpen(false)}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveCartItem}
        onAddProduct={(p) => handleAddToCart(p, 1)}
        onProceedToCheckout={handleProceedToCheckout}
        onBrowseShop={() => navigate('/plants')}
      />

      <CheckoutModal
        open={checkoutOpen}
        items={cartItems}
        paymentConfig={paymentConfig}
        onClose={() => setCheckoutOpen(false)}
        onOrderConfirmed={handleOrderConfirmed}
      />
    </div>
  );
}

export default App;
