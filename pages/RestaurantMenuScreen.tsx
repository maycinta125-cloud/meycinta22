
import React from 'react';
import { useAppContext } from '../context/AppContext';
import { restaurants } from '../data/mockData';
import { ArrowLeftIcon } from '../components/Icons';
import FloatingCartButton from '../components/FloatingCartButton';
import type { Product } from '../types';

const RestaurantMenuScreen: React.FC<{ restaurantId: number }> = ({ restaurantId }) => {
    const { navigate, goBack, addToCart, cart, updateCartItemQuantity } = useAppContext();
    const restaurant = restaurants.find(r => r.id === restaurantId);

    if (!restaurant) {
        return <div>UMKM tidak ditemukan</div>;
    }

    // Helper to find if a basic version (no extra options) of the product is in the cart
    const getCartQuantity = (productId: number) => {
        // We check for empty options ({}) because adding from the menu list usually implies default options
        const item = cart.find(c => c.product.id === productId && Object.keys(c.options).length === 0);
        return item ? item.quantity : 0;
    };

    const handleAddItem = (product: Product) => {
        addToCart(product, 1, {});
    };
    
    const handleIncrease = (product: Product, currentQty: number) => {
        addToCart(product, 1, {});
    };

    const handleDecrease = (productId: number, currentQty: number) => {
        updateCartItemQuantity(productId, {}, currentQty - 1);
    };

    return (
        <div className="flex flex-col h-full bg-gray-50">
            <header className="relative">
                <img src={restaurant.imageUrl} alt={restaurant.name} className="w-full h-48 object-cover"/>
                <div className="absolute inset-0 bg-black/40"></div>
                <button onClick={goBack} className="absolute top-4 left-4 bg-white/80 backdrop-blur-sm rounded-full p-2 shadow-md">
                    <ArrowLeftIcon className="w-6 h-6 text-gray-800" />
                </button>
                <div className="absolute bottom-4 left-4 text-white">
                    <h1 className="text-3xl font-bold drop-shadow-lg">{restaurant.name}</h1>
                    <p className="drop-shadow-md">Menu Makanan</p>
                </div>
            </header>
            
            <main className="flex-grow overflow-y-auto p-4">
                <div className="space-y-3">
                    {restaurant.products.map(item => {
                        const qty = getCartQuantity(item.id);
                        
                        return (
                            <div 
                                key={item.id} 
                                className="bg-white rounded-lg shadow-sm flex items-start overflow-hidden p-3"
                            >
                                <img 
                                    src={item.imageUrl} 
                                    alt={item.name} 
                                    className="w-24 h-24 object-cover flex-shrink-0 rounded-md"
                                />
                                <div 
                                    className="cursor-pointer flex-grow pl-3 flex flex-col justify-between min-h-[6rem]"
                                    onClick={() => navigate('productDetail', { id: item.id })} 
                                >
                                    <div>
                                        <h3 className="font-bold text-gray-800 leading-tight mb-1">{item.name}</h3>
                                        {/* Description Snippet */}
                                        <p className="text-xs text-gray-500 line-clamp-2 mb-2 leading-relaxed">
                                            {item.description}
                                        </p>
                                    </div>
                                    
                                    <div className="flex justify-between items-end mt-auto">
                                        <div>
                                            <p className="text-[10px] text-gray-400">{item.sold}+ terjual</p>
                                            <p className="font-bold text-red-600">Rp{item.price.toLocaleString('id-ID')}</p>
                                        </div>

                                        <div className="flex-shrink-0" onClick={(e) => e.stopPropagation()}>
                                            {qty > 0 ? (
                                                <div className="flex items-center bg-red-50 rounded-lg border border-red-100 h-8">
                                                    <button 
                                                        onClick={() => handleDecrease(item.id, qty)}
                                                        className="px-2 h-full text-red-600 font-bold hover:bg-red-100 transition-colors"
                                                    >
                                                        -
                                                    </button>
                                                    <span className="text-xs font-bold text-gray-800 w-6 text-center">{qty}</span>
                                                    <button 
                                                        onClick={() => handleIncrease(item, qty)}
                                                        className="px-2 h-full text-red-600 font-bold hover:bg-red-100 transition-colors"
                                                    >
                                                        +
                                                    </button>
                                                </div>
                                            ) : (
                                                <button 
                                                    onClick={() => handleAddItem(item)}
                                                    className="bg-red-100 text-red-600 font-bold w-8 h-8 flex items-center justify-center rounded-lg text-xl hover:bg-red-200 transition-colors shadow-sm"
                                                >
                                                    +
                                                </button>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </main>
            <FloatingCartButton />
        </div>
    );
};

export default RestaurantMenuScreen;
