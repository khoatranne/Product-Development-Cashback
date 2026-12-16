import { useEffect, useRef, useState } from 'react';
import { PhoneFrame } from './components/PhoneFrame';
import { DemoControls } from './components/DemoControls';
import { PushNotificationBanner } from './components/PushNotificationBanner';
import { BottomNav } from './components/BottomNav';
import { MoMoHomeBottomNav } from './components/MoMoHomeBottomNav';
import { RedirectSplash } from './components/RedirectSplash';
import { AppSwitchOverlay } from './components/AppSwitchOverlay';
import { MoMoHomeScreen } from './screens/MoMoHomeScreen';
import { ReceiptScreen } from './screens/ReceiptScreen';
import { HubScreen } from './screens/HubScreen';
import { ShopeeScreen } from './screens/ShopeeScreen';
import { BrandCheckoutScreen } from './screens/BrandCheckoutScreen';
import { HistoryScreen } from './screens/HistoryScreen';
import { InfoSettingsScreen } from './screens/InfoSettingsScreen';
import { CashbackReviewModal } from './components/CashbackReviewModal';
import { parseShopeeShareText } from './utils/parseShopeeShare';
import {
  INITIAL_ORDERS,
  LINK_MARKETPLACES,
  SHOPEE_PRODUCTS,
  formatVnd,
} from './data/mockData';
import {
  AppContext,
  AppSwitchTransition,
  CashbackOrder,
  MoMoScreen,
  PushNotification,
  Screen,
  ShopeeProduct,
  ShopeeView,
  StoreItem,
} from './types';

const SHOPEE_STORE = LINK_MARKETPLACES[0];
const DEFAULT_SHOPEE_PRODUCT = SHOPEE_PRODUCTS[4]; // Trimui Brick Game Pro
const BASE_MOMO_BALANCE = 2450000;
const BASE_TUI_THAN_TAI_BALANCE = 1280000;
const SEEDED_CONFIRMED_CASHBACK = INITIAL_ORDERS.filter(
  (o) => o.stage === 3
).reduce((sum, o) => sum + o.cashbackAmount, 0);

function getAppContext(screen: Screen): AppContext {
  if (screen === 'shopee') return 'shopee';
  if (screen === 'brand-checkout') return 'brand';
  return 'momo';
}

const ORDERS_STORAGE_KEY = 'momo_htms_orders_v1';

function formatNowTimeLabel(): string {
  const d = new Date();
  const hh = String(d.getHours()).padStart(2, '0');
  const mm = String(d.getMinutes()).padStart(2, '0');
  return `Hôm nay, ${hh}:${mm}`;
}

export function App() {
  const [screen, setScreen] = useState<Screen>('home');
  const [lastMoMoScreen, setLastMoMoScreen] = useState<MoMoScreen>('home');
  const [isPinned, setIsPinned] = useState(false);
  const [hasTuiThanTai, setHasTuiThanTai] = useState(true);

  // Dynamic clipboard & multi-product Shopee state
  const [clipboardProduct, setClipboardProduct] =
    useState<ShopeeProduct | null>(null);
  const [autoOpenLinkPreview, setAutoOpenLinkPreview] = useState(false);
  const [attachedProductIds, setAttachedProductIds] = useState<string[]>([]);
  const [shopeeView, setShopeeView] = useState<ShopeeView>('feed');
  const [selectedShopeeProduct, setSelectedShopeeProduct] =
    useState<ShopeeProduct>(DEFAULT_SHOPEE_PRODUCT);

  const [activeStore, setActiveStore] = useState<StoreItem>(SHOPEE_STORE);
  const [redirectingStore, setRedirectingStore] = useState<StoreItem | null>(
    null
  );
  const [appSwitch, setAppSwitch] = useState<AppSwitchTransition | null>(null);

  const [showShopeeToast, setShowShopeeToast] = useState(false);
  const [shopeeOverlayText, setShopeeOverlayText] = useState(
    '✅ Đã gắn link hoàn tiền! (Ước tính ~12.000đ). Lưu ý: Không áp dụng Livestream.'
  );
  const [shopeeNativeToast, setShopeeNativeToast] = useState<string | null>(
    null
  );

  const [orders, setOrders] = useState<CashbackOrder[]>(() => {
    try {
      const saved = localStorage.getItem(ORDERS_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // Ignore storage errors
    }
    return INITIAL_ORDERS;
  });

  useEffect(() => {
    try {
      localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
    } catch {
      // Ignore storage errors
    }
  }, [orders]);
  const [reviewPopupOrder, setReviewPopupOrder] =
    useState<CashbackOrder | null>(null);
  const [pushNotification, setPushNotification] =
    useState<PushNotification | null>(null);

  const redirectTimerRef = useRef<number | null>(null);
  const switchTimerRef = useRef<number | null>(null);
  const shopeeToastTimerRef = useRef<number | null>(null);
  const shopeeNativeTimerRef = useRef<number | null>(null);
  const pushTimerRef = useRef<number | null>(null);

  const clearTimers = () => {
    if (redirectTimerRef.current) window.clearTimeout(redirectTimerRef.current);
    if (switchTimerRef.current) window.clearTimeout(switchTimerRef.current);
    if (shopeeToastTimerRef.current)
      window.clearTimeout(shopeeToastTimerRef.current);
    if (shopeeNativeTimerRef.current)
      window.clearTimeout(shopeeNativeTimerRef.current);
    if (pushTimerRef.current) window.clearTimeout(pushTimerRef.current);
  };

  useEffect(() => {
    return () => clearTimers();
  }, []);

  const currentApp = getAppContext(screen);

  useEffect(() => {
    const win = window as unknown as {
      __pendingAndroidShare?: string | null;
      __receiveAndroidShare?: (text: string) => void;
      __pendingAndroidTargetScreen?: string | null;
      __navigateFromAndroidNotification?: (target: string) => void;
    };

    const handleAndroidShare = (sharedText: string) => {
      if (!sharedText || !sharedText.trim()) return;
      const parsed = parseShopeeShareText(sharedText);
      setClipboardProduct(parsed);
      setActiveStore(SHOPEE_STORE);
      setAttachedProductIds((prev) =>
        prev.includes(parsed.id) ? prev : [...prev, parsed.id]
      );
      setSelectedShopeeProduct(parsed);
      setShopeeView('pdp');
      setScreen('shopee');
    };

    const handleAndroidNotificationNav = (target: string) => {
      const valid: Screen[] = [
        'home',
        'receipt',
        'hub',
        'htms-info',
        'history',
        'shopee',
        'brand-checkout',
      ];
      const next: Screen = valid.includes(target as Screen)
        ? (target as Screen)
        : 'history';
      if (
        next === 'home' ||
        next === 'receipt' ||
        next === 'hub' ||
        next === 'htms-info' ||
        next === 'history'
      ) {
        setLastMoMoScreen(next);
      }
      setScreen(next);
    };

    win.__receiveAndroidShare = handleAndroidShare;
    win.__navigateFromAndroidNotification = handleAndroidNotificationNav;

    if (win.__pendingAndroidShare) {
      const pending = win.__pendingAndroidShare;
      win.__pendingAndroidShare = null;
      handleAndroidShare(pending);
    }
    if (win.__pendingAndroidTargetScreen) {
      const pendingTarget = win.__pendingAndroidTargetScreen;
      win.__pendingAndroidTargetScreen = null;
      handleAndroidNotificationNav(pendingTarget);
    }

    return () => {
      delete win.__receiveAndroidShare;
      delete win.__navigateFromAndroidNotification;
    };
  }, []);

  const navigateWithTransition = (
    nextScreen: Screen,
    options?: { afterSwitch?: () => void; label?: string }
  ) => {
    const fromApp = getAppContext(screen);
    const toApp = getAppContext(nextScreen);

    if (
      nextScreen === 'home' ||
      nextScreen === 'receipt' ||
      nextScreen === 'hub' ||
      nextScreen === 'htms-info' ||
      nextScreen === 'history'
    ) {
      setLastMoMoScreen(nextScreen);
    }

    if (fromApp === toApp) {
      setScreen(nextScreen);
      options?.afterSwitch?.();
      return;
    }

    if (switchTimerRef.current) window.clearTimeout(switchTimerRef.current);

    const defaultLabel =
      toApp === 'shopee'
        ? 'Đang chuyển sang ứng dụng Shopee...'
        : 'Đang quay lại ứng dụng MoMo...';

    setAppSwitch({
      from: fromApp,
      to: toApp,
      label: options?.label ?? defaultLabel,
      brandColor: activeStore.brandColor,
    });

    switchTimerRef.current = window.setTimeout(() => {
      setAppSwitch(null);
      setScreen(nextScreen);
      options?.afterSwitch?.();
    }, 550);
  };

  const triggerPush = (notif: Omit<PushNotification, 'id'>) => {
    const bridge = (
      window as unknown as {
        AndroidBridge?: {
          showOsNotification?: (title: string, body: string, targetScreen: string) => void;
        };
      }
    ).AndroidBridge;

    if (typeof bridge?.showOsNotification === 'function') {
      bridge.showOsNotification(
        notif.title,
        notif.body,
        notif.targetScreen ?? 'history'
      );
      return;
    }

    if (pushTimerRef.current) window.clearTimeout(pushTimerRef.current);
    setPushNotification({ ...notif, id: `notif-${Date.now()}` });
    pushTimerRef.current = window.setTimeout(() => {
      setPushNotification(null);
    }, 5500);
  };

  const triggerShopeeOverlayToast = (product: ShopeeProduct) => {
    if (shopeeToastTimerRef.current)
      window.clearTimeout(shopeeToastTimerRef.current);
    setShopeeOverlayText(
      `✅ Đã gắn link hoàn tiền! (Ước tính ${product.estimatedToastLabel}). Lưu ý: Không áp dụng Livestream.`
    );
    setShowShopeeToast(true);
    shopeeToastTimerRef.current = window.setTimeout(() => {
      setShowShopeeToast(false);
    }, 5000);
  };

  const triggerShopeeNativeToast = (message: string) => {
    if (shopeeNativeTimerRef.current)
      window.clearTimeout(shopeeNativeTimerRef.current);
    setShopeeNativeToast(message);
    shopeeNativeTimerRef.current = window.setTimeout(() => {
      setShopeeNativeToast(null);
    }, 3200);
  };

  const attachCashbackForProduct = (productId: string) => {
    setAttachedProductIds((prev) =>
      prev.includes(productId) ? prev : [...prev, productId]
    );
  };

  const handleSwitchAppPill = (target: 'momo' | 'shopee') => {
    if (target === 'shopee') {
      if (currentApp === 'shopee') return;
      setActiveStore(SHOPEE_STORE);
      navigateWithTransition('shopee', {
        label: 'Đang chuyển sang ứng dụng Shopee...',
      });
      return;
    }

    if (currentApp === 'momo') {
      if (screen !== 'home') {
        navigateWithTransition('home');
      }
      return;
    }
    navigateWithTransition(lastMoMoScreen, {
      label: 'Đang quay lại ứng dụng MoMo...',
    });
  };

  const handlePinAndOpenHub = () => {
    setIsPinned(true);
    navigateWithTransition('hub');
    triggerPush({
      title: 'Đã ghim HTMS',
      body: 'Hoàn Tiền Mua Sắm đã được ghim lên Trang chủ MoMo.',
      timeLabel: 'Bây giờ',
      tone: 'success',
    });
  };

  const handleSelectStore = (store: StoreItem) => {
    if (store.id === 'shopee') {
      setActiveStore(store);
      setShopeeView('feed');
      navigateWithTransition('shopee', {
        label: 'Đang mở ứng dụng Shopee...',
      });
      return;
    }

    // Direct Brands & other marketplaces trigger 0-popup 1.5s Redirect Splash
    if (redirectTimerRef.current) window.clearTimeout(redirectTimerRef.current);
    setRedirectingStore(store);
    redirectTimerRef.current = window.setTimeout(() => {
      setRedirectingStore(null);
      setActiveStore(store);
      setScreen('brand-checkout');
    }, 1500);
  };

  const handleActivateClipboardBanner = () => {
    if (!clipboardProduct) return;
    const product = clipboardProduct;
    setClipboardProduct(null);
    setActiveStore(SHOPEE_STORE);
    attachCashbackForProduct(product.id);
    setSelectedShopeeProduct(product);
    setShopeeView('pdp');

    navigateWithTransition('shopee', {
      label: 'Đang mở Shopee kèm link hoàn tiền...',
      afterSwitch: () => triggerShopeeOverlayToast(product),
    });
  };

  // Original HTMS behavior: paste a product link straight into MoMo search bar -> redirect straight back to Shopee
  const handleConfirmSearchLink = (product: ShopeeProduct) => {
    if (clipboardProduct?.id === product.id) {
      setClipboardProduct(null);
    }
    setActiveStore(SHOPEE_STORE);
    attachCashbackForProduct(product.id);
    setSelectedShopeeProduct(product);
    setShopeeView('pdp');

    navigateWithTransition('shopee', {
      label: 'Đã xác nhận link • Đang mở Shopee...',
      afterSwitch: () => triggerShopeeOverlayToast(product),
    });
  };

  const sendToSimulatedCheckout = (
    product: ShopeeProduct,
    withTransition = true
  ) => {
    setClipboardProduct(product);
    setActiveStore(SHOPEE_STORE);
    attachCashbackForProduct(product.id);
    setSelectedShopeeProduct(product);
    setShopeeView('pdp');

    if (withTransition) {
      navigateWithTransition('shopee', {
        label: 'Đang mở sản phẩm trên Shopee...',
        afterSwitch: () => triggerShopeeOverlayToast(product),
      });
    } else {
      setScreen('shopee');
    }
  };

  const handleAttachViaShareSheet = (product: ShopeeProduct) => {
    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(product.shortUrl).catch(() => {});
    }
    sendToSimulatedCheckout(product, true);
  };

  const handleBuyFromLinkPreview = (product: ShopeeProduct) => {
    sendToSimulatedCheckout(product, true);
  };

  const handleCopyProductLink = (product: ShopeeProduct) => {
    setClipboardProduct(product);
    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(product.shortUrl).catch(() => {});
    }
  };

  // Checkout inside Shopee STAYS in Shopee and returns to Shopping Feed!
  const handleShopeeCheckout = (product: ShopeeProduct) => {
    const isTracked = attachedProductIds.includes(product.id);

    setShopeeView('feed');
    setShowShopeeToast(false);
    triggerShopeeNativeToast(
      '✅ Đặt hàng thành công! Cảm ơn bạn đã mua sắm tại Shopee'
    );

    if (isTracked) {
      setAttachedProductIds((prev) => prev.filter((id) => id !== product.id));
      const randomSuffix = Math.floor(1000 + Math.random() * 8999);
      const newOrder: CashbackOrder = {
        id: `ord-${Date.now()}`,
        storeId: 'shopee',
        storeName: 'Shopee',
        storeColor: '#EE4D2D',
        productName: product.shortTitle,
        orderAmount: product.price,
        cashbackAmount: product.cashbackAmount,
        stage: 1,
        createdAtLabel: formatNowTimeLabel(),
        orderCode: `SP-${randomSuffix}`,
      };
      setOrders((prev) => [newOrder, ...prev]);

      // Non-blocking OS push notification on top of Shopee (optional tap -> History)
      triggerPush({
        title: 'MoMo • Hoàn Tiền Mua Sắm',
        body: `Đang ghi nhận từ Shopee (Chờ đối soát 48–72h). Dự kiến +${formatVnd(
          product.cashbackAmount
        )}.`,
        timeLabel: 'Bây giờ',
        tone: 'info',
        targetScreen: 'history',
      });
    }
  };

  const handleBrandCheckout = (store: StoreItem) => {
    const randomSuffix = Math.floor(1000 + Math.random() * 8999);
    const newOrder: CashbackOrder = {
      id: `ord-${Date.now()}`,
      storeId: store.id,
      storeName: store.name,
      storeColor: store.brandColor,
      productName: store.sampleProduct,
      orderAmount: store.samplePrice,
      cashbackAmount: store.sampleCashback,
      stage: 1,
      createdAtLabel: 'Vừa xong',
      orderCode: `${store.shortLabel}-${randomSuffix}`,
    };

    setOrders((prev) => [newOrder, ...prev]);
    navigateWithTransition('history', {
      label: 'Thanh toán xong • Quay lại MoMo...',
      afterSwitch: () => {
        triggerPush({
          title: `Đã ghi nhận đơn ${store.name}`,
          body: `Đang ghi nhận từ ${store.name} (Chờ đối soát 48–72h). Dự kiến +${formatVnd(
            store.sampleCashback
          )}.`,
          timeLabel: 'Bây giờ',
          tone: 'info',
          targetScreen: 'history',
        });
      },
    });
  };

  const handleFastForward48h = () => {
    const stage1Order = orders.find((o) => o.stage === 1);
    const syncedAmount = stage1Order?.cashbackAmount ?? 12400;
    const syncedStoreName = stage1Order?.storeName ?? 'Shopee';

    if (stage1Order) {
      setOrders((prev) =>
        prev.map((o) =>
          o.stage === 1
            ? {
                ...o,
                stage: 2,
                createdAtLabel: '48 giờ trước',
                payoutDaysLeft: '30–60 ngày',
              }
            : o
        )
      );
    } else {
      const syncedOrder: CashbackOrder = {
        id: `ord-sync-${Date.now()}`,
        storeId: SHOPEE_STORE.id,
        storeName: SHOPEE_STORE.name,
        storeColor: SHOPEE_STORE.brandColor,
        productName: DEFAULT_SHOPEE_PRODUCT.shortTitle,
        orderAmount: DEFAULT_SHOPEE_PRODUCT.price,
        cashbackAmount: DEFAULT_SHOPEE_PRODUCT.cashbackAmount,
        stage: 2,
        createdAtLabel: '48 giờ trước',
        payoutDaysLeft: '30–60 ngày',
        orderCode: 'SP-4821',
      };
      setOrders((prev) => [syncedOrder, ...prev]);
    }

    const pushBody = `🎉 ${syncedStoreName} đã xác nhận đơn hàng! +${formatVnd(
      syncedAmount
    )} đang chờ về ${payoutDestination}.`;

    if (currentApp === 'momo') {
      navigateWithTransition('history', {
        afterSwitch: () => {
          triggerPush({
            title: 'Hoàn Tiền Mua Sắm • MoMo',
            body: pushBody,
            timeLabel: 'Bây giờ',
            tone: 'success',
            targetScreen: 'history',
          });
        },
      });
    } else {
      // Stay in Shopee/Brand without forcing an app jump
      triggerPush({
        title: 'Hoàn Tiền Mua Sắm • MoMo',
        body: pushBody,
        timeLabel: 'Bây giờ',
        tone: 'success',
        targetScreen: 'history',
      });
    }
  };

  const handleFastForwardPayout = () => {
    const stage2Orders = orders.filter((o) => o.stage === 2);
    if (stage2Orders.length === 0) return;

    const settledTotal = stage2Orders.reduce(
      (sum, o) => sum + o.cashbackAmount,
      0
    );

    setOrders((prev) =>
      prev.map((o) =>
        o.stage === 2
          ? {
              ...o,
              stage: 3,
              createdAtLabel: 'Vừa chi trả',
              payoutDaysLeft: undefined,
            }
          : o
      )
    );

    triggerPush({
      title: 'Hoàn Tiền Mua Sắm • MoMo',
      body: hasTuiThanTai
        ? `💰 +${formatVnd(settledTotal)} tiền hoàn đã tự động cộng vào Túi Thần Tài!`
        : `💰 +${formatVnd(settledTotal)} tiền hoàn đã cộng vào Ví MoMo!`,
      timeLabel: 'Bây giờ',
      tone: 'success',
      targetScreen: 'history',
    });
  };

  const handleReportMissing = (orderId: string, orderCode: string) => {
    setOrders((prev) =>
      prev.map((o) =>
        o.id === orderId ? { ...o, isReportedMissing: true, orderCode } : o
      )
    );
    triggerPush({
      title: 'Đã tiếp nhận tra soát',
      body: `MoMo đang kiểm tra mã đơn ${orderCode} và sẽ phản hồi trong 24–48h.`,
      timeLabel: 'Bây giờ',
      tone: 'info',
    });
  };

  const handleReset = () => {
    clearTimers();
    setScreen('home');
    setLastMoMoScreen('home');
    setIsPinned(false);
    setHasTuiThanTai(true);
    setClipboardProduct(null);
    setAttachedProductIds([]);
    setShopeeView('feed');
    setSelectedShopeeProduct(DEFAULT_SHOPEE_PRODUCT);
    setActiveStore(SHOPEE_STORE);
    setRedirectingStore(null);
    setAppSwitch(null);
    setShowShopeeToast(false);
    setShopeeNativeToast(null);
    setOrders(INITIAL_ORDERS);
    setPushNotification(null);
  };

  const pendingCashbackTotal = orders
    .filter((o) => o.stage < 3)
    .reduce((sum, o) => sum + o.cashbackAmount, 0);

  const confirmedCashbackTotal = orders
    .filter((o) => o.stage === 3)
    .reduce((sum, o) => sum + o.cashbackAmount, 0);

  const payoutDestination = hasTuiThanTai ? 'Túi Thần Tài' : 'Ví MoMo';
  const newlySettledCashback = Math.max(
    0,
    confirmedCashbackTotal - SEEDED_CONFIRMED_CASHBACK
  );
  const momoBalance =
    BASE_MOMO_BALANCE + (hasTuiThanTai ? 0 : newlySettledCashback);
  const tuiThanTaiBalance =
    BASE_TUI_THAN_TAI_BALANCE + (hasTuiThanTai ? newlySettledCashback : 0);

  const stage1Count = orders.filter((o) => o.stage === 1).length;
  const stage2Count = orders.filter((o) => o.stage === 2).length;
  const pendingCount = orders.filter((o) => o.stage < 3).length;

  const showHtmsMiniBottomNav =
    screen === 'hub' || screen === 'history' || screen === 'htms-info';

  return (
    <PhoneFrame>
      {/* Dedicated OS App-Switcher Bar + Collapsible Demo Drawer */}
      <DemoControls
        currentScreen={screen}
        currentApp={currentApp}
        activeBrandName={activeStore.name}
        onSwitchApp={handleSwitchAppPill}
        onNavigate={(next) => {
          if (next === 'shopee') setActiveStore(SHOPEE_STORE);
          navigateWithTransition(next);
        }}
        clipboardActive={clipboardProduct !== null}
        clipboardProductLabel={clipboardProduct?.shortTitle}
        onToggleClipboard={() =>
          setClipboardProduct((prev) =>
            prev ? null : SHOPEE_PRODUCTS[1]
          )
        }
        onFastForward48h={handleFastForward48h}
        onFastForwardPayout={handleFastForwardPayout}
        onReset={handleReset}
        stage1Count={stage1Count}
        stage2Count={stage2Count}
        hasTuiThanTai={hasTuiThanTai}
        onToggleTuiThanTai={() => setHasTuiThanTai((v) => !v)}
      />

      {/* App Canvas Container */}
      <div className="relative flex-1 flex flex-col overflow-hidden">
        {/* Simulated In-App / OS Push Notification */}
        <PushNotificationBanner
          notification={pushNotification}
          onDismiss={() => setPushNotification(null)}
          onTap={(target) => {
            setPushNotification(null);
            if (target) navigateWithTransition(target);
          }}
        />

        {/* MoMo Main Menu (Default Start) */}
        {screen === 'home' && (
          <MoMoHomeScreen
            isPinned={isPinned}
            clipboardProduct={clipboardProduct}
            hasTuiThanTai={hasTuiThanTai}
            momoBalance={momoBalance}
            tuiThanTaiBalance={tuiThanTaiBalance}
            confirmedCashbackTotal={confirmedCashbackTotal}
            pendingCashbackTotal={pendingCashbackTotal}
            onConfirmSearchLink={handleConfirmSearchLink}
            onDismissClipboard={() => setClipboardProduct(null)}
            onPinAndOpenHub={handlePinAndOpenHub}
            onOpenHub={() => navigateWithTransition('hub')}
            onOpenReceipt={() => navigateWithTransition('receipt')}
            onOpenHistory={() => navigateWithTransition('history')}
            onOpenShopee={() => {
              setActiveStore(SHOPEE_STORE);
              setShopeeView('feed');
              navigateWithTransition('shopee', {
                label: 'Đang mở ứng dụng Shopee...',
              });
            }}
          />
        )}

        {/* Flow 1: Contextual Receipt */}
        {screen === 'receipt' && (
          <ReceiptScreen
            isPinned={isPinned}
            hasTuiThanTai={hasTuiThanTai}
            onPinAndOpenHub={handlePinAndOpenHub}
            onJumpToHub={() => navigateWithTransition('hub')}
            onBackHome={() => navigateWithTransition('home')}
          />
        )}

        {/* Flow 2: HTMS Hub */}
        {screen === 'hub' && (
          <HubScreen
            isPinned={isPinned}
            clipboardProduct={clipboardProduct}
            autoOpenPreview={autoOpenLinkPreview}
            onConsumedAutoOpen={() => setAutoOpenLinkPreview(false)}
            onBuyFromPreview={handleBuyFromLinkPreview}
            attachedCount={attachedProductIds.length}
            onSimulateClipboard={() =>
              setClipboardProduct((prev) =>
                prev ? null : SHOPEE_PRODUCTS[1]
              )
            }
            onActivateClipboardBanner={handleActivateClipboardBanner}
            onSelectStore={handleSelectStore}
            onOpenHistory={() => navigateWithTransition('history')}
            pendingCashbackTotal={pendingCashbackTotal}
            confirmedCashbackTotal={confirmedCashbackTotal}
            hasTuiThanTai={hasTuiThanTai}
            onBackHome={() => navigateWithTransition('home')}
          />
        )}

        {/* Flow 3: Pure Simulated Shopee App (Feed + PDP, Stays in Shopee on Checkout) */}
        {screen === 'shopee' && (
          <ShopeeScreen
            view={shopeeView}
            selectedProduct={selectedShopeeProduct}
            showOverlayToast={showShopeeToast}
            overlayToastText={shopeeOverlayText}
            shopeeNativeToast={shopeeNativeToast}
            onDismissToast={() => setShowShopeeToast(false)}
            onSelectProduct={(product) => {
              setSelectedShopeeProduct(product);
              setShopeeView('pdp');
            }}
            onBackToFeed={() => setShopeeView('feed')}
            onOpenCheckout={() => setShopeeView('checkout')}
            onBackFromCheckout={() => setShopeeView('pdp')}
            onAttachLinkViaMoMo={handleAttachViaShareSheet}
            onCopyLinkFromShareSheet={handleCopyProductLink}
            onCheckout={handleShopeeCheckout}
          />
        )}

        {/* Direct Brand Checkout */}
        {screen === 'brand-checkout' && (
          <BrandCheckoutScreen
            store={activeStore}
            onCheckout={() => handleBrandCheckout(activeStore)}
            onBackToHub={() => navigateWithTransition('hub')}
          />
        )}

        {/* Flow 4: Cashback History */}
        {screen === 'history' && (
          <HistoryScreen
            orders={orders}
            hasTuiThanTai={hasTuiThanTai}
            onReportMissing={handleReportMissing}
            onFastForward48h={handleFastForward48h}
            onGoToHub={() => navigateWithTransition('hub')}
            onBackHome={() => navigateWithTransition('home')}
          />
        )}

        {/* Flow 5: HTMS General Info & Settings */}
        {screen === 'htms-info' && (
          <InfoSettingsScreen
            hasTuiThanTai={hasTuiThanTai}
            onGoToHub={() => navigateWithTransition('hub')}
            onBackHome={() => navigateWithTransition('home')}
            onOpenShopee={() => {
              setActiveStore(SHOPEE_STORE);
              setShopeeView('feed');
              navigateWithTransition('shopee', {
                label: 'Đang mở ứng dụng Shopee...',
              });
            }}
          />
        )}

        {/* Authentic 5-Tab Bottom Bar on MoMo Main Menu */}
        {screen === 'home' && (
          <MoMoHomeBottomNav
            onOpenHome={() => navigateWithTransition('home')}
            onOpenHub={() => navigateWithTransition('hub')}
            onOpenReceipt={() => navigateWithTransition('receipt')}
            onOpenHistory={() => navigateWithTransition('history')}
            pendingCount={pendingCount}
          />
        )}

        {/* Clean 3-Tab Mini-App Bottom Bar inside HTMS */}
        {showHtmsMiniBottomNav && (
          <BottomNav
            currentScreen={screen}
            onNavigate={(next) => navigateWithTransition(next)}
            pendingCount={pendingCount}
          />
        )}

        {/* Cashback Under Review Modal (after returning from Shopee) */}
        <CashbackReviewModal
          order={reviewPopupOrder}
          onClose={() => setReviewPopupOrder(null)}
          onViewHistory={() => {
            setReviewPopupOrder(null);
            navigateWithTransition('history');
          }}
        />

        {/* 0-Popup 1.5s Direct Brand Redirect Splash */}
        <RedirectSplash store={redirectingStore} />

        {/* Clear OS App-Switch Overlay between MoMo and Shopee */}
        <AppSwitchOverlay transition={appSwitch} />
      </div>
    </PhoneFrame>
  );
}

export default App;
