export type Screen =
  | 'home'
  | 'receipt'
  | 'hub'
  | 'htms-info'
  | 'shopee'
  | 'brand-checkout'
  | 'history';

export type MoMoScreen = 'home' | 'receipt' | 'hub' | 'htms-info' | 'history';

export type AppContext = 'momo' | 'shopee' | 'brand';

export interface AppSwitchTransition {
  from: AppContext;
  to: AppContext;
  label: string;
  brandColor?: string;
}

export type ShopeeView = 'feed' | 'pdp' | 'checkout';

export type ShopeeVisualKey =
  | 'wd-hdd'
  | 'ariel'
  | 'nail-kit'
  | 'gao-st25'
  | 'trimui'
  | 'natrol'
  | 'shared-tinted';

export interface ShopeeProduct {
  id: string;
  title: string;
  shortTitle: string;
  shopName: string;
  price: number;
  originalPrice: number;
  discountLabel?: string;
  rating: string;
  soldLabel: string;
  deliveryLabel: string;
  location: string;
  shortUrl: string;
  cashbackAmount: number;
  estimatedToastLabel: string;
  tagLabel?: string;
  promoLabel?: string;
  visualKey: ShopeeVisualKey;
}

export type StoreCategory = 'marketplace' | 'brand';

export interface StoreItem {
  id: string;
  name: string;
  shortLabel: string;
  category: StoreCategory;
  cashbackRate: string;
  brandColor: string;
  accentBg: string;
  supportsShareLink: boolean;
  sampleProduct: string;
  samplePrice: number;
  sampleCashback: number;
  estimatedToastLabel: string;
  note?: string;
}

export type OrderStage = 1 | 2 | 3;

export interface CashbackOrder {
  id: string;
  storeId: string;
  storeName: string;
  storeColor: string;
  productName: string;
  orderAmount: number;
  cashbackAmount: number;
  stage: OrderStage;
  createdAtLabel: string;
  payoutDaysLeft?: string;
  isReportedMissing?: boolean;
  orderCode: string;
}

export interface PushNotification {
  id: string;
  title: string;
  body: string;
  timeLabel: string;
  tone: 'info' | 'success';
  targetScreen?: Screen;
}
