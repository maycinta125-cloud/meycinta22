
export interface VariationOption {
    name: string;
    price: number;
}

export interface ProductVariation {
    name: string;
    required: boolean;
    options: VariationOption[];
}

export interface Product {
    id: number;
    name: string;
    description: string;
    price: number;
    imageUrl: string;
    restaurantId: number;
    tags: string[];
    category: string;
    sold: number;
    stock: number;
    variations?: ProductVariation[];
}

export interface Review {
    id: number;
    author: string;
    rating: number;
    comment: string;
    date?: string;
}

export interface Restaurant {
    id: number;
    name: string;
    imageUrl: string;
    distance: number;
    time: number;
    rating: number;
    address: string;
    hours: string;
    reviews: Review[];
    products: Product[];
}

export interface Category {
    id: number;
    name: string;
    imageUrl: string;
}

export interface User {
    name: string;
    email: string;
    phone: string;
}

export interface Address {
    id: number;
    label: string;
    address: string;
    details?: string;
}

export interface CartItem {
    product: Product;
    quantity: number;
    options: { [key: string]: any };
}

export type OrderStatus = 'Menunggu Konfirmasi' | 'Sedang Dipersiapkan' | 'Diantar' | 'Selesai';
export type PaymentMethod = 'COD' | 'Dana' | 'GoPay' | 'OVO' | 'Credit Card';

export interface Order {
    id: number;
    items: CartItem[];
    total: number;
    date: string;
    restaurantName: string;
    status: OrderStatus;
    paymentMethod: PaymentMethod;
}

export type PromotionType = 'PERCENTAGE' | 'BUY_X_GET_Y' | 'SHIPPING';

export interface Promotion {
    id: number;
    title: string;
    type: PromotionType;
    value: number; // Percentage amount, or Shipping discount amount
    minOrder?: number;
    description: string;
}

export type PageName = 
    | 'splash' | 'welcome' | 'login' | 'register' | 'registerSuccess' | 'home'
    | 'restaurantList' | 'restaurantDetail' | 'restaurantMenu' | 'productDetail'
    | 'checkout' | 'orderSuccess' | 'location' | 'myStore' | 'account'
    | 'orderHistory' | 'profile' | 'savedAddresses' | 'addAddress' | 'security' | 'cart'
    | 'orderTracking' | 'sellerLogin';

export interface Page {
    name: PageName;
    props?: any;
}

export interface AppContextType {
    page: Page;
    navigate: (pageName: PageName, props?: any) => void;
    goBack: () => void;
    user: User;
    updateUser: (newUser: Partial<User>) => void;
    location: string;
    setLocation: (newLocation: string) => void;
    cart: CartItem[];
    addToCart: (product: Product, quantity: number, options: { [key: string]: any }) => void;
    removeFromCart: (productId: number, options: { [key: string]: any }) => void;
    updateCartItemQuantity: (productId: number, options: { [key: string]: any }, quantity: number) => void;
    clearCart: () => void;
    orders: Order[];
    addOrder: (newOrder: Omit<Order, 'id' | 'date' | 'status'>) => boolean;
    updateOrderStatus: (orderId: number, status: OrderStatus) => void;
    addresses: Address[];
    addAddress: (newAddress: Omit<Address, 'id'>) => void;
    notification: string | null;
    showNotification: (message: string) => void;
    eWalletBalance: number;
    pin: string;
    setPin: (pin: string) => void;
    isPinEnabled: boolean;
    togglePinEnabled: () => void;
    // Seller specific
    isSellerLoggedIn: boolean;
    isSellerVerified: boolean;
    loginSeller: () => void;
    logoutSeller: () => void;
    verifySeller: () => void;
    sellerProducts: Product[];
    addSellerProduct: (product: Omit<Product, 'id' | 'restaurantId' | 'sold'>) => void;
    updateSellerProduct: (id: number, updates: Partial<Product>) => void;
    deleteSellerProduct: (id: number) => void;
    // Seller Promotions
    sellerPromotions: Promotion[];
    addSellerPromotion: (promo: Omit<Promotion, 'id'>) => void;
    deleteSellerPromotion: (id: number) => void;
    // Review System
    restaurants: Restaurant[];
    addReview: (restaurantId: number, review: Omit<Review, 'id'>) => void;
    // Theme
    theme: 'light' | 'dark';
    toggleTheme: () => void;
}