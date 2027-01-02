import React, { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { MobileBottomBar } from './components/MobileBottomBar';
import { Toast } from './components/Toast';
import { CORE_PRODUCTS } from './data/coreProducts';
import {
  normalizeAppRoute,
  ROUTE_SEO_META,
  SITE_ORIGIN,
  VALID_APP_ROUTES,
} from './data/routeMeta';
import { useLanguage } from './i18n/LanguageContext';
import { UI_TEXT } from './i18n/ui';
import { HomePage } from './pages/HomePage';
import type { AppRoute, CartItem, PlantCategory, Product } from './types';
import {
  DEFAULT_PAYMENT_CONFIG,
  fetchPaymentConfigApi,
  fetchSocialStatsApi,
  type PaymentConfig,
  type PublicSocialStats,
} from './utils/api';

const ShopPage = lazy(() => import('./pages/ShopPage').then((m) => ({ default: m.ShopPage })));
const PlantsPage = lazy(() => import('./pages/PlantsPage').then((m) => ({ default: m.PlantsPage })));
const ClinicPage = lazy(() => import('./pages/ClinicPage').then((m) => ({ default: m.ClinicPage })));
const ConsultPage = lazy(() =>
  import('./pages/ConsultPage').then((m) => ({ default: m.ConsultPage }))
);
const GuidesPage = lazy(() => import('./pages/GuidesPage').then((m) => ({ default: m.GuidesPage })));
const IndoreCarePage = lazy(() =>
  import('./pages/IndoreCarePage').then((m) => ({ default: m.IndoreCarePage }))
);
const LegalPage = lazy(() => import('./pages/LegalPage').then((m) => ({ default: m.LegalPage })));
const TrackOrderPage = lazy(() =>
  import('./pages/TrackOrderPage').then((m) => ({ default: m.TrackOrderPage }))
);
const AdminPage = lazy(() => import('./pages/AdminPage').then((m) => ({ default: m.AdminPage })));

const MaliAssistantWidget = lazy(() =>
  import('./components/MaliAssistantWidget').then((m) => ({ default: m.MaliAssistantWidget }))
);
const BookingModal = lazy(() =>
  import('./components/modals/BookingModal').then((m) => ({ default: m.BookingModal }))
);
const ProductModal = lazy(() =>
  import('./components/modals/ProductModal').then((m) => ({ default: m.ProductModal }))
);
const CartDrawer = lazy(() =>
  import('./components/modals/CartDrawer').then((m) => ({ default: m.CartDrawer }))
);
const CheckoutModal = lazy(() =>
  import('./components/modals/CheckoutModal').then((m) => ({ default: m.CheckoutModal }))
);

const RouteLoadingFallback: React.FC = () => (
  <div className="mx-auto flex min-h-[55vh] max-w-7xl items-center justify-center px-4 py-16">
    <div className="inline-flex items-center gap-2.5 rounded-full border border-[#DF9D26]/35 bg-[#072216] px-4 py-2 text-xs font-medium text-[#F3C25A] shadow-lg">
      <span className="h-2 w-2 rounded-full bg-[#DF9D26] animate-pulse" />
      <span>Loading Mali India...</span>
    </div>
  </div>
);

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

function readRouteFromLocation(): AppRoute {
  if (typeof window === 'undefined') return '/';
  const rawHash = window.location.hash;
  if (rawHash.startsWith('#/')) {
    const hashBody = rawHash.slice(1);
    const [hashPath, hashQuery] = hashBody.split('?');
    const normalized = normalizeAppRoute(hashPath);
    if (VALID_APP_ROUTES.has(normalized)) {
      const targetUrl = `${normalized}${hashQuery ? `?${hashQuery}` : ''}`;
      try {
        window.history.replaceState({}, '', targetUrl);
      } catch {
        // Ignore history restriction
      }
      return normalized;
    }
  }
  return normalizeAppRoute(window.location.pathname);
}

function readInitialPlantQuery(): string {
  if (typeof window === 'undefined') return '';
  const search = window.location.search || (window.location.hash.includes('?') ? `?${window.location.hash.split('?')[1]}` : '');
  return new URLSearchParams(search).get('q')?.trim() ?? '';
}

const PRODUCT_BY_ID = new Map(CORE_PRODUCTS.map((p) => [p.id, p]));

function readQueryId(param: string): string {
  const search = readSearchString();
  return search ? new URLSearchParams(search).get(param)?.trim() ?? '' : '';
}

function readSearchString(): string {
  if (typeof window === 'undefined') return '';
  return (
    window.location.search ||
    (window.location.hash.includes('?') ? `?${window.location.hash.split('?')[1]}` : '')
  );
}

function readInitialItemProduct(): Product | null {
  const search = readSearchString();
  if (!search) return null;
  const itemId = new URLSearchParams(search).get('item')?.trim() ?? '';
  return itemId ? PRODUCT_BY_ID.get(itemId) ?? null : null;
}

function readInitialCheckoutProduct(): Product | null {
  const search = readSearchString();
  if (!search) return null;
  const checkoutId = new URLSearchParams(search).get('checkout')?.trim() ?? '';
  return checkoutId ? PRODUCT_BY_ID.get(checkoutId) ?? null : null;
}

function loadSavedCartWithCheckout(): CartItem[] {
  let saved: CartItem[] = [];
  if (typeof window !== 'undefined') {
    try {
      const raw = window.localStorage.getItem(CART_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          // Reconcile persisted items against core catalog immediately; plant items preserve valid shape until full catalog loads lazily.
          saved = parsed.reduce<CartItem[]>((acc, entry) => {
            const id = entry?.product?.id;
            const qty = Number(entry?.quantity);
            if (typeof id === 'string' && Number.isFinite(qty) && qty >= 1) {
              const liveProduct = PRODUCT_BY_ID.get(id);
              if (liveProduct) {
                acc.push({ product: liveProduct, quantity: Math.floor(qty) });
              } else if (entry?.product && typeof entry.product.price === 'number' && typeof entry.product.name === 'string') {
                acc.push({ product: entry.product as Product, quantity: Math.floor(qty) });
              }
            }
            return acc;
          }, []);
        }
      }
    } catch {
      saved = [];
    }
  }
  const checkoutProduct = readInitialCheckoutProduct();
  if (checkoutProduct && !saved.some((entry) => entry.product.id === checkoutProduct.id)) {
    return [{ product: checkoutProduct, quantity: 1 }, ...saved];
  }
  return saved;
}

export function App(): React.ReactElement {
  const { lang } = useLanguage();
  const [route, setRoute] = useState<AppRoute>(readRouteFromLocation);
  const [cartItems, setCartItems] = useState<CartItem[]>(loadSavedCartWithCheckout);

  // Cross-page navigation state
  const [plantSearchPrefill, setPlantSearchPrefill] = useState(readInitialPlantQuery);
  const [plantCategoryPrefill, setPlantCategoryPrefill] =
    useState<PlantCategory>('All Plants');
  const [bookingInitialIssue, setBookingInitialIssue] = useState('');

  // Quick overlays available from any page
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [assistantOpen, setAssistantOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(() => Boolean(readQueryId('checkout')));
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(readInitialItemProduct);
  const [mountedOverlays, setMountedOverlays] = useState({
    booking: false,
    cart: false,
    checkout: Boolean(readQueryId('checkout')),
    product: Boolean(readInitialItemProduct()),
  });

  useEffect(() => {
    if (bookingModalOpen && !mountedOverlays.booking) {
      setMountedOverlays((prev) => ({ ...prev, booking: true }));
    }
  }, [bookingModalOpen, mountedOverlays.booking]);

  useEffect(() => {
    if (cartOpen && !mountedOverlays.cart) {
      setMountedOverlays((prev) => ({ ...prev, cart: true }));
    }
  }, [cartOpen, mountedOverlays.cart]);

  useEffect(() => {
    if (checkoutOpen && !mountedOverlays.checkout) {
      setMountedOverlays((prev) => ({ ...prev, checkout: true }));
    }
  }, [checkoutOpen, mountedOverlays.checkout]);

  useEffect(() => {
    if (quickViewProduct && !mountedOverlays.product) {
      setMountedOverlays((prev) => ({ ...prev, product: true }));
    }
  }, [quickViewProduct, mountedOverlays.product]);

  // If URL deep-link (?item=/checkout=) or saved cart references a non-core plant SKU, resolve lazily without bloating initial bundle
  useEffect(() => {
    const itemQ = readQueryId('item');
    const checkoutQ = readQueryId('checkout');
    const needsFullCatalog =
      (itemQ && !PRODUCT_BY_ID.has(itemQ)) ||
      (checkoutQ && !PRODUCT_BY_ID.has(checkoutQ)) ||
      cartItems.some((entry) => !PRODUCT_BY_ID.has(entry.product.id));

    if (!needsFullCatalog) return;
    let active = true;
    void import('./data/products').then(({ PRODUCTS }) => {
      if (!active) return;
      const fullMap = new Map(PRODUCTS.map((p) => [p.id, p]));
      if (itemQ && !PRODUCT_BY_ID.has(itemQ)) {
        const match = fullMap.get(itemQ);
        if (match) setQuickViewProduct(match);
      }
      if (checkoutQ && !PRODUCT_BY_ID.has(checkoutQ)) {
        const checkoutMatch = fullMap.get(checkoutQ);
        if (checkoutMatch) {
          setCartItems((prev) =>
            prev.some((entry) => entry.product.id === checkoutMatch.id)
              ? prev
              : [{ product: checkoutMatch, quantity: 1 }, ...prev]
          );
          setCheckoutOpen(true);
        }
      }
      setCartItems((prev) =>
        prev.map((entry) => {
          const fresh = fullMap.get(entry.product.id);
          return fresh ? { product: fresh, quantity: entry.quantity } : entry;
        })
      );
    });
    return () => {
      active = false;
    };
  }, [route]);

  // Toast feedback
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const [socialStats, setSocialStats] = useState<PublicSocialStats>(loadCachedSocialStats);
  const [paymentConfig, setPaymentConfig] = useState<PaymentConfig>(loadCachedPaymentConfig);

  const socialFetchAtRef = useRef(0);
  const paymentFetchAtRef = useRef(0);

  const refreshPaymentConfig = useCallback((force = false) => {
    const now = Date.now();
    if (!force && now - paymentFetchAtRef.current < 60_000) return;
    paymentFetchAtRef.current = now;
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

  const refreshSocialStats = useCallback((force = false) => {
    const now = Date.now();
    if (!force && now - socialFetchAtRef.current < 60_000) return;
    socialFetchAtRef.current = now;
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
    refreshSocialStats(true);
    refreshPaymentConfig(true);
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
        refreshSocialStats(true);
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
        refreshPaymentConfig(true);
      }
    };
    const onVisible = () => {
      if (document.visibilityState === 'visible') {
        refreshSocialStats(false);
        refreshPaymentConfig(false);
      }
    };
    const onFocus = () => {
      refreshSocialStats(false);
      refreshPaymentConfig(false);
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
    if (route === '/about') {
      refreshSocialStats(false);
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
    const syncRoute = () => {
      setRoute(readRouteFromLocation());
      setQuickViewProduct(readInitialItemProduct());
      const nextCheckoutProduct = readInitialCheckoutProduct();
      if (nextCheckoutProduct) {
        setCartItems((prev) =>
          prev.some((entry) => entry.product.id === nextCheckoutProduct.id)
            ? prev
            : [{ product: nextCheckoutProduct, quantity: 1 }, ...prev]
        );
        setCheckoutOpen(true);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('popstate', syncRoute);
    window.addEventListener('hashchange', syncRoute);
    return () => {
      window.removeEventListener('popstate', syncRoute);
      window.removeEventListener('hashchange', syncRoute);
    };
  }, []);

  // Keep dynamic browser title, description & canonical synced when switching tabs or deep-linked items
  useEffect(() => {
    if (quickViewProduct) {
      document.title = `${quickViewProduct.name} | ₹${quickViewProduct.price} | Mali India`;
      const descEl = document.querySelector('meta[name="description"]');
      if (descEl) descEl.setAttribute('content', quickViewProduct.description.slice(0, 158));
      const canonEl = document.querySelector('link[rel="canonical"]');
      if (canonEl) {
        canonEl.setAttribute('href', `${SITE_ORIGIN}/shop?item=${encodeURIComponent(quickViewProduct.id)}`);
      }
      return;
    }
    const seo = ROUTE_SEO_META[route];
    document.title = seo.title;
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', seo.description);
    const canonEl = document.querySelector('link[rel="canonical"]');
    if (canonEl) {
      canonEl.setAttribute('href', `${SITE_ORIGIN}${route === '/' ? '/' : route}`);
    }
  }, [route, quickViewProduct]);

  const openQuickView = useCallback((product: Product) => {
    setQuickViewProduct(product);
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      url.searchParams.set('item', product.id);
      const nextRelative = `${url.pathname}${url.search}`;
      if (`${window.location.pathname}${window.location.search}` !== nextRelative) {
        window.history.replaceState({}, '', nextRelative);
      }
    }
  }, []);

  const closeQuickView = useCallback(() => {
    setQuickViewProduct(null);
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      if (url.searchParams.has('item')) {
        url.searchParams.delete('item');
        const searchStr = url.searchParams.toString();
        const nextRelative = `${url.pathname}${searchStr ? `?${searchStr}` : ''}`;
        window.history.replaceState({}, '', nextRelative);
      }
    }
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

      setQuickViewProduct(null);
      setRoute(nextRoute);
      if (typeof window !== 'undefined') {
        const cleanQuery =
          nextRoute === '/plants' && options?.searchQuery?.trim()
            ? `?q=${encodeURIComponent(options.searchQuery.trim())}`
            : '';
        const targetUrl = `${nextRoute}${cleanQuery}`;
        if (`${window.location.pathname}${window.location.search}` !== targetUrl || window.location.hash) {
          window.history.pushState({}, '', targetUrl);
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
      if (window.location.pathname !== '/consult' || window.location.hash) {
        window.history.pushState({}, '', '/consult');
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
    const itemName = lang === 'hi' ? product.hindiName || product.shortName : product.shortName;
    const toastT = UI_TEXT[lang].toast;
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

  const handleCloseCheckout = useCallback(() => {
    setCheckoutOpen(false);
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      if (url.searchParams.has('checkout')) {
        url.searchParams.delete('checkout');
        const searchStr = url.searchParams.toString();
        window.history.replaceState({}, '', `${url.pathname}${searchStr ? `?${searchStr}` : ''}`);
      }
    }
  }, []);

  const handleOrderConfirmed = () => {
    setCartItems([]);
  };

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const cartSubtotal = cartItems.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  const renderPage = () => {
    switch (route) {
      case '/':
        return (
          <HomePage
            socialStats={socialStats}
            onNavigate={navigate}
            onQuickView={openQuickView}
            onAddToCart={(product) => handleAddToCart(product, 1)}
            onBookCheckup={handleBookQuickModal}
          />
        );
      case '/plants':
        return (
          <PlantsPage
            initialSearch={plantSearchPrefill}
            initialCategory={plantCategoryPrefill}
            onQuickView={openQuickView}
            onAddToCart={(product) => handleAddToCart(product, 1)}
          />
        );
      case '/shop':
        return (
          <ShopPage
            onQuickView={openQuickView}
            onAddToCart={(product) => handleAddToCart(product, 1)}
            onNavigate={(r) => navigate(r)}
          />
        );
      case '/clinic':
        return (
          <ClinicPage
            onAddToCart={(product) => handleAddToCart(product, 1)}
            onQuickViewProduct={openQuickView}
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
    <div className="flex min-h-screen flex-col bg-[#04140D] text-[#F7F5EE]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-full focus:bg-[#0C472D] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-[#F7F5EE] focus:shadow-lg"
      >
        Skip to main content
      </a>
      <Header
        currentRoute={route}
        cartCount={cartCount}
        onNavigate={(r) => navigate(r)}
        onOpenCart={() => setCartOpen(true)}
      />

      <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
        <Suspense fallback={<RouteLoadingFallback />}>
          <div key={route}>{renderPage()}</div>
        </Suspense>
      </main>

      <Footer onNavigate={(r) => navigate(r)} />

      <MobileBottomBar
        currentRoute={route}
        cartCount={cartCount}
        onNavigate={(r) => navigate(r)}
        onOpenCart={() => setCartOpen(true)}
      />

      <Suspense fallback={null}>
        <MaliAssistantWidget
          currentRoute={route}
          cartSubtotal={cartSubtotal}
          hideTrigger={cartOpen || checkoutOpen || bookingModalOpen || quickViewProduct !== null}
          open={assistantOpen}
          onOpenChange={setAssistantOpen}
          onAddToCart={(product) => handleAddToCart(product, 1)}
          onQuickView={openQuickView}
          onNavigate={(r) => navigate(r)}
          onBookCheckup={(issue) => handleBookFromAnywhere(issue)}
        />
      </Suspense>

      <Toast
        message={toastMessage}
        topRight={assistantOpen}
        onDismiss={() => setToastMessage(null)}
        onAction={() => {
          setToastMessage(null);
          setAssistantOpen(false);
          setCartOpen(true);
        }}
      />

      {mountedOverlays.booking && (
        <Suspense fallback={null}>
          <BookingModal
            open={bookingModalOpen}
            initialIssue={bookingInitialIssue}
            paymentConfig={paymentConfig}
            onClose={() => setBookingModalOpen(false)}
          />
        </Suspense>
      )}

      {mountedOverlays.product && (
        <Suspense fallback={null}>
          <ProductModal
            product={quickViewProduct}
            onClose={closeQuickView}
            onAddToCart={(product, qty) => handleAddToCart(product, qty)}
            onBookForProduct={(productName) => {
              setQuickViewProduct(null);
              handleBookFromAnywhere(`Guidance & care checkup for: ${productName}`);
            }}
          />
        </Suspense>
      )}

      {mountedOverlays.cart && (
        <Suspense fallback={null}>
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
        </Suspense>
      )}

      {mountedOverlays.checkout && (
        <Suspense fallback={null}>
          <CheckoutModal
            open={checkoutOpen}
            items={cartItems}
            paymentConfig={paymentConfig}
            onClose={handleCloseCheckout}
            onOrderConfirmed={handleOrderConfirmed}
          />
        </Suspense>
      )}
    </div>
  );
}

export default App;
