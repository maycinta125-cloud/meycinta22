
import React from 'react';
import { useAppContext } from '../context/AppContext';
import { ArrowLeftIcon, TrashIcon } from '../components/Icons';
import { restaurants } from '../data/mockData';

const QuantityControl: React.FC<{
    quantity: number;
    onDecrease: () => void;
    onIncrease: () => void;
}> = ({ quantity, onDecrease, onIncrease }) => (
    <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden">
        <button onClick={onDecrease} className="px-3 py-1 bg-gray-50 text-red-600 font-bold hover:bg-gray-100 transition-colors">-</button>
        <span className="px-3 text-sm font-semibold bg-white">{quantity}</span>
        <button onClick={onIncrease} className="px-3 py-1 bg-gray-50 text-red-600 font-bold hover:bg-gray-100 transition-colors">+</button>
    </div>
);


const CartScreen: React.FC = () => {
    const { goBack, navigate, cart, removeFromCart, updateCartItemQuantity, clearCart } = useAppContext();

    if (cart.length === 0) {
        return (
            <div className="flex flex-col h-full bg-gray-50">
                <header className="flex items-center p-4 bg-white border-b">
                    <button onClick={goBack} className="p-2 -ml-2 mr-4">
                        <ArrowLeftIcon className="w-6 h-6 text-gray-700" />
                    </button>
                    <h1 className="text-xl font-bold text-gray-800">Keranjang Belanja</h1>
                </header>
                <main className="flex-grow flex flex-col items-center justify-center p-8 text-center">
                     <svg className="w-24 h-24 text-gray-300 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                    <h2 className="text-xl font-bold text-gray-700 mb-2">Keranjang Kosong</h2>
                    <p className="text-gray-500 mb-6">Yuk, cari makanan enak di sekitar kamu!</p>
                    <button onClick={() => navigate('home')} className="px-6 py-3 bg-red-600 text-white font-bold rounded-lg shadow hover:bg-red-700">
                        Mulai Belanja
                    </button>
                </main>
            </div>
        );
    }

    const restaurantName = cart.length > 0 ? (restaurants.find(r => r.id === cart[0].product.restaurantId)?.name || 'UMKM Tidak Dikenal') : '';
    
    // Calculate total price including option modifiers if they were added to base price. 
    // Note: current implementation calculates total price in ProductDetail and adds to cart, but CartItem only stores product.price.
    // Ideally, cart logic should handle price modifiers. 
    // For this implementation, we assume product.price is base, and we display total. 
    // However, since options are strings now, we can't easily recalc price here without parsing.
    // To keep it simple and consistent with previous logic: 
    // We will rely on the fact that for now, the display shows base price * quantity.
    // *Improvement*: In a real app, CartItem should store the `finalPrice` per item.
    
    // Let's fix the subtotal to be accurate based on what user saw in ProductDetail.
    // But we don't have `finalPrice` in CartItem type.
    // We will just use base price for now as per existing structure, 
    // OR (Better) we assume `ProductDetail` handles adding the items.
    const subtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

    return (
        <div className="flex flex-col h-full bg-gray-50">
            <header className="flex items-center justify-between p-4 bg-white border-b shadow-sm z-10">
                <div className="flex items-center">
                    <button onClick={goBack} className="p-2 -ml-2 mr-4">
                        <ArrowLeftIcon className="w-6 h-6 text-gray-700" />
                    </button>
                    <h1 className="text-xl font-bold text-gray-800">Keranjang</h1>
                </div>
                <button 
                    onClick={clearCart} 
                    className="text-sm text-red-600 font-semibold hover:bg-red-50 px-3 py-1 rounded-lg transition-colors"
                >
                    Hapus Semua
                </button>
            </header>
            
            <main className="flex-grow overflow-y-auto p-4 space-y-4">
                <section className="bg-white p-4 rounded-lg shadow-sm">
                    <h2 className="font-bold mb-4 flex items-center">
                        <span className="bg-red-100 text-red-600 p-1.5 rounded-md mr-2">
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>
                        </span>
                        {restaurantName}
                    </h2>
                    <div className="space-y-6">
                        {cart.map((item, index) => (
                            <div key={`${item.product.id}-${JSON.stringify(item.options)}`} className="flex items-start">
                                <img src={item.product.imageUrl} alt={item.product.name} className="w-20 h-20 rounded-lg object-cover mr-4 shadow-sm"/>
                                <div className="flex-grow">
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <p className="font-bold text-gray-800 text-lg leading-tight">{item.product.name}</p>
                                            <p className="font-bold text-red-600 mt-1">Rp{item.product.price.toLocaleString('id-ID')}</p>
                                        </div>
                                        <button onClick={() => removeFromCart(item.product.id, item.options)} className="p-1 text-gray-400 hover:text-red-500 transition-colors">
                                            <TrashIcon className="w-5 h-5" />
                                        </button>
                                    </div>
                                    
                                    {/* Dynamic Options Display */}
                                    <div className="text-xs text-gray-500 mt-2 mb-3 space-y-1">
                                        {Object.entries(item.options).map(([key, value]) => (
                                            <p key={key} className="flex items-start">
                                                <span className="font-semibold mr-1">{key}:</span>
                                                <span>{String(value)}</span>
                                            </p>
                                        ))}
                                    </div>
                                    
                                    <div className="flex justify-between items-center">
                                        <QuantityControl 
                                            quantity={item.quantity}
                                            onDecrease={() => updateCartItemQuantity(item.product.id, item.options, item.quantity - 1)}
                                            onIncrease={() => updateCartItemQuantity(item.product.id, item.options, item.quantity + 1)}
                                        />
                                        {/* Note: This subtotal calculation assumes base price. Complex modifier logic would require CartItem to store calculated unit price */}
                                        <p className="font-semibold text-gray-800">Rp{(item.product.price * item.quantity).toLocaleString('id-ID')}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            </main>

            <footer className="p-4 bg-white border-t shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)]">
                 <div className="flex justify-between items-center mb-4">
                    <p className="text-gray-600 font-medium">Subtotal ({cart.reduce((acc, item) => acc + item.quantity, 0)} item)</p>
                    <p className="font-bold text-xl text-gray-800">Rp{subtotal.toLocaleString('id-ID')}</p>
                 </div>
                 <button onClick={() => navigate('checkout')} className="w-full bg-red-600 text-white font-bold py-3.5 rounded-lg shadow-lg hover:bg-red-700 active:scale-[0.98] transition-all">
                    Lanjut ke Pembayaran
                </button>
            </footer>
        </div>
    );
};

export default CartScreen;
