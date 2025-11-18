
import React from 'react';
import { AppProvider, useAppContext } from './context/AppContext';
import Notification from './components/Notification';

// Import all page components
import SplashScreen from './pages/SplashScreen';
import WelcomeScreen from './pages/WelcomeScreen';
import LoginScreen from './pages/LoginScreen';
import RegisterScreen from './pages/RegisterScreen';
import RegisterSuccessScreen from './pages/RegisterSuccessScreen';
import HomeScreen from './pages/HomeScreen';
import FoodListScreen from './pages/FoodListScreen';
import RestaurantDetailScreen from './pages/RestaurantDetailScreen';
import RestaurantMenuScreen from './pages/RestaurantMenuScreen';
import ProductDetailScreen from './pages/ProductDetailScreen';
import CheckoutScreen from './pages/CheckoutScreen';
import OrderSuccessScreen from './pages/OrderSuccessScreen';
import LocationScreen from './pages/LocationScreen';
import MyStoreScreen from './pages/MyStoreScreen';
import AccountScreen from './pages/AccountScreen';
import OrderHistoryScreen from './pages/OrderHistoryScreen';
import ProfileScreen from './pages/ProfileScreen';
import SavedAddressesScreen from './pages/SavedAddressesScreen';
import AddAddressScreen from './pages/AddAddressScreen';
import SecurityScreen from './pages/SecurityScreen';
import CartScreen from './pages/CartScreen';
import OrderTrackingScreen from './pages/OrderTrackingScreen';
import SellerLoginScreen from './pages/SellerLoginScreen';

const PageRenderer: React.FC = () => {
    const { page } = useAppContext();

    switch (page.name) {
        case 'splash': return <SplashScreen />;
        case 'welcome': return <WelcomeScreen />;
        case 'login': return <LoginScreen />;
        case 'register': return <RegisterScreen />;
        case 'registerSuccess': return <RegisterSuccessScreen />;
        case 'home': return <HomeScreen />;
        case 'restaurantList': return <FoodListScreen {...page.props} />;
        case 'restaurantDetail': return <RestaurantDetailScreen restaurantId={page.props.id} />;
        case 'restaurantMenu': return <RestaurantMenuScreen restaurantId={page.props.id} />;
        case 'productDetail': return <ProductDetailScreen productId={page.props.id} />;
        case 'cart': return <CartScreen />;
        case 'checkout': return <CheckoutScreen />;
        case 'orderSuccess': return <OrderSuccessScreen />;
        case 'location': return <LocationScreen />;
        case 'myStore': return <MyStoreScreen />;
        case 'account': return <AccountScreen />;
        case 'orderHistory': return <OrderHistoryScreen />;
        case 'orderTracking': return <OrderTrackingScreen orderId={page.props.orderId} />;
        case 'profile': return <ProfileScreen />;
        case 'savedAddresses': return <SavedAddressesScreen />;
        case 'addAddress': return <AddAddressScreen />;
        case 'security': return <SecurityScreen />;
        case 'sellerLogin': return <SellerLoginScreen />;
        default: return <HomeScreen />;
    }
};

const App: React.FC = () => {
    return (
        <AppProvider>
            <div className="h-screen max-w-sm mx-auto shadow-lg bg-white dark:bg-gray-900 dark:text-white overflow-hidden flex flex-col transition-colors duration-300">
                <div className="flex-grow overflow-y-auto relative">
                    <PageRenderer />
                </div>
            </div>
            <Notification />
        </AppProvider>
    );
};

export default App;