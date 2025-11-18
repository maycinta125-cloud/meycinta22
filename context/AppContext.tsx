
import React, { createContext, useContext, useState, useCallback, ReactNode, useEffect } from 'react';
import type { AppContextType, Page, PageName, User, CartItem, Order, Address, Product, OrderStatus, PaymentMethod, Restaurant, Review, Promotion } from '../types';
import { products as initialProducts, restaurants as initialRestaurants } from '../data/mockData';

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [pageHistory, setPageHistory] = useState<Page[]>([{ name: 'splash' }]);
    const [user, setUser] = useState<User>({ name: 'Guest', email: '', phone: '' });
    const [location, setLocation] = useState('Pontianak Kota');
    const [cart, setCart] = useState<CartItem[]>([]);
    const [orders, setOrders] = useState<Order[]>([]);
    const [addresses, setAddresses] = useState<Address[]>([]);
    const [notification, setNotification] = useState<string | null>(null);
    const [eWalletBalance, setEWalletBalance] = useState<number>(150000);
    const [pin, setPin] = useState('');
    const [isPinEnabled, setIsPinEnabled] = useState(false);
    
    // Theme State
    const [theme, setTheme] = useState<'light' | 'dark'>('light');
    
    // Data State (Lifted from mockData to be mutable)
    const [restaurants, setRestaurants] = useState<Restaurant[]>(initialRestaurants);
    
    // Seller State
    const [isSellerLoggedIn, setIsSellerLoggedIn] = useState(false);
    const [isSellerVerified, setIsSellerVerified] = useState(false);
    
    // Initialize as empty array for new seller experience (User Request)
    const [sellerProducts, setSellerProducts] = useState<Product[]>([]);
    
    const [sellerPromotions, setSellerPromotions] = useState<Promotion[]>([
        { id: 1, title: 'Diskon Spesial 10%', type: 'PERCENTAGE', value: 10, description: 'Potongan 10% untuk semua menu' },
        { id: 2, title: 'Gratis Ongkir Hemat', type: 'SHIPPING', value: 5000, description: 'Potongan ongkir Rp5.000' }
    ]);

    const navigate = useCallback((pageName: PageName, props?: any) => {
        setPageHistory(prev => [...prev, { name: pageName, props }]);
    }, []);

    const goBack = useCallback(() => {
        setPageHistory(prev => {
            if (prev.length > 1) {
                return prev.slice(0, -1);
            }
            return prev;
        });
    }, []);

    const updateUser = useCallback((newUser: Partial<User>) => {
        setUser(prev => ({ ...prev, ...newUser }));
    }, []);

    const showNotification = useCallback((message: string) => {
        setNotification(message);
    }, []);

    const addToCart = useCallback((product: Product, quantity: number, options: { [key: string]: any }) => {
        setCart(prevCart => {
            const existingItemIndex = prevCart.findIndex(item => item.product.id === product.id && JSON.stringify(item.options) === JSON.stringify(options));
            if (existingItemIndex > -1) {
                const updatedCart = [...prevCart];
                updatedCart[existingItemIndex].quantity += quantity;
                return updatedCart;
            } else {
                return [...prevCart, { product, quantity, options }];
            }
        });
        showNotification(`${product.name} ditambahkan ke keranjang!`);
    }, [showNotification]);

    const removeFromCart = useCallback((productId: number, options: { [key: string]: any }) => {
        setCart(prevCart => prevCart.filter(item => 
            !(item.product.id === productId && JSON.stringify(item.options) === JSON.stringify(options))
        ));
    }, []);

    const updateCartItemQuantity = useCallback((productId: number, options: { [key: string]: any }, quantity: number) => {
        if (quantity <= 0) {
            removeFromCart(productId, options);
            return;
        }
        setCart(prevCart => prevCart.map(item => {
            if (item.product.id === productId && JSON.stringify(item.options) === JSON.stringify(options)) {
                return { ...item, quantity };
            }
            return item;
        }));
    }, [removeFromCart]);

    const clearCart = useCallback(() => {
        setCart([]);
    }, []);
    

    const addOrder = useCallback((newOrder: Omit<Order, 'id' | 'date' | 'status'>): boolean => {
        const eWalletMethods: PaymentMethod[] = ['Dana', 'GoPay', 'OVO'];
        if (eWalletMethods.includes(newOrder.paymentMethod)) {
            if (eWalletBalance < newOrder.total) {
                showNotification('Saldo E-wallet tidak mencukupi!');
                return false;
            }
            setEWalletBalance(prev => prev - newOrder.total);
        }

        setOrders(prev => [
            { 
                ...newOrder, 
                id: prev.length + 1, 
                date: new Date().toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric' }),
                status: 'Menunggu Konfirmasi'
            },
            ...prev,
        ]);
        return true;
    }, [eWalletBalance, showNotification]);

    const updateOrderStatus = useCallback((orderId: number, status: OrderStatus) => {
        setOrders(prev => prev.map(order => order.id === orderId ? { ...order, status } : order));
        
        // Trigger Customer Notification based on Status
        let message = '';
        switch (status) {
            case 'Sedang Dipersiapkan':
                message = `Pesanan #${orderId} sedang dipersiapkan oleh restoran.`;
                break;
            case 'Diantar':
                message = `Kurir sedang mengantar pesanan #${orderId}. Siap-siap ya!`;
                break;
            case 'Selesai':
                message = `Pesanan #${orderId} telah tiba. Selamat menikmati!`;
                break;
            default:
                return;
        }
        showNotification(message);
    }, [showNotification]);

    const addAddress = useCallback((newAddress: Omit<Address, 'id'>) => {
        setAddresses(prev => [...prev, { ...newAddress, id: prev.length + 1 }]);
    }, []);

    const togglePinEnabled = useCallback(() => {
        if (pin) {
            setIsPinEnabled(prev => !prev);
        } else {
            showNotification('Harap atur PIN terlebih dahulu.');
        }
    }, [pin, showNotification]);

    // Seller Functions
    const loginSeller = useCallback(() => {
        setIsSellerLoggedIn(true);
    }, []);

    const logoutSeller = useCallback(() => {
        setIsSellerLoggedIn(false);
        setIsSellerVerified(false);
    }, []);

    const verifySeller = useCallback(() => {
        setIsSellerVerified(true);
    }, []);

    const addSellerProduct = useCallback((product: Omit<Product, 'id' | 'restaurantId' | 'sold'>) => {
        setSellerProducts(prev => [
            ...prev,
            {
                ...product,
                id: Date.now(),
                restaurantId: 1,
                sold: 0
            }
        ]);
        showNotification('Menu berhasil ditambahkan!');
    }, [showNotification]);

    const updateSellerProduct = useCallback((id: number, updates: Partial<Product>) => {
        setSellerProducts(prev => prev.map(p => p.id === id ? { ...p, ...updates } : p));
        showNotification('Menu berhasil diperbarui!');
    }, [showNotification]);

    const deleteSellerProduct = useCallback((id: number) => {
        setSellerProducts(prev => prev.filter(p => p.id !== id));
        showNotification('Menu berhasil dihapus!');
    }, [showNotification]);

    // Promotion Functions
    const addSellerPromotion = useCallback((promo: Omit<Promotion, 'id'>) => {
        setSellerPromotions(prev => [...prev, { ...promo, id: Date.now() }]);
        showNotification('Promo berhasil dibuat!');
    }, [showNotification]);

    const deleteSellerPromotion = useCallback((id: number) => {
        setSellerPromotions(prev => prev.filter(p => p.id !== id));
        showNotification('Promo berhasil dihapus!');
    }, [showNotification]);

    // Review System
    const addReview = useCallback((restaurantId: number, reviewData: Omit<Review, 'id'>) => {
        setRestaurants(prev => prev.map(r => {
            if (r.id === restaurantId) {
                const newReview = { ...reviewData, id: Date.now() };
                const updatedReviews = [newReview, ...r.reviews];
                
                // Recalculate rating
                const totalRating = updatedReviews.reduce((sum, rev) => sum + rev.rating, 0);
                const newRating = totalRating / updatedReviews.length;

                return {
                    ...r,
                    reviews: updatedReviews,
                    rating: parseFloat(newRating.toFixed(1))
                };
            }
            return r;
        }));
        showNotification('Ulasan berhasil dikirim!');
    }, [showNotification]);
    
    const toggleTheme = useCallback(() => {
        setTheme(prev => prev === 'light' ? 'dark' : 'light');
    }, []);

    // Theme Effect
    useEffect(() => {
        if (theme === 'dark') {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }, [theme]);


    useEffect(() => {
        if (notification) {
            const timer = setTimeout(() => {
                setNotification(null);
            }, 3000);
            return () => clearTimeout(timer);
        }
    }, [notification]);

    const page = pageHistory[pageHistory.length - 1];

    const value: AppContextType = {
        page,
        navigate,
        goBack,
        user,
        updateUser,
        location,
        setLocation,
        cart,
        addToCart,
        removeFromCart,
        updateCartItemQuantity,
        clearCart,
        orders,
        addOrder,
        updateOrderStatus,
        addresses,
        addAddress,
        notification,
        showNotification,
        eWalletBalance,
        pin,
        setPin,
        isPinEnabled,
        togglePinEnabled,
        isSellerLoggedIn,
        isSellerVerified,
        loginSeller,
        logoutSeller,
        verifySeller,
        sellerProducts,
        addSellerProduct,
        updateSellerProduct,
        deleteSellerProduct,
        restaurants,
        addReview,
        sellerPromotions,
        addSellerPromotion,
        deleteSellerPromotion,
        theme,
        toggleTheme
    };

    return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useAppContext = () => {
    const context = useContext(AppContext);
    if (context === undefined) {
        throw new Error('useAppContext must be used within an AppProvider');
    }
    return context;
};