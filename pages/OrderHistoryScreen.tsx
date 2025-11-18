
import React from 'react';
import { useAppContext } from '../context/AppContext';
import { ArrowLeftIcon, ShoppingCartIcon } from '../components/Icons';
import type { Order } from '../types';

const OrderHistoryScreen: React.FC = () => {
    const { goBack, navigate, orders, clearCart, addToCart, showNotification } = useAppContext();

    const handleReorder = (e: React.MouseEvent, order: Order) => {
        e.stopPropagation(); // Prevent navigation to tracking detail
        
        // Confirm reorder if needed, for now we just clear and fill
        clearCart();
        
        order.items.forEach(item => {
            addToCart(item.product, item.quantity, item.options);
        });
        
        showNotification('Pesanan lama telah dimasukkan ke keranjang!');
        navigate('cart');
    };

    return (
        <div className="flex flex-col h-full bg-gray-50">
            <header className="flex items-center p-4 bg-white border-b shadow-sm sticky top-0 z-10">
                <button onClick={goBack} className="p-2 -ml-2 mr-4">
                    <ArrowLeftIcon className="w-6 h-6 text-gray-700" />
                </button>
                <h1 className="text-xl font-bold text-gray-800">Riwayat Pesanan</h1>
            </header>

            <main className="flex-grow overflow-y-auto p-4">
                {orders.length > 0 ? (
                    <div className="space-y-4">
                        {orders.slice().sort((a, b) => b.id - a.id).map(order => (
                            <div 
                                key={order.id} 
                                className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-all relative group"
                            >
                                {/* Main Click Area for Tracking */}
                                <div 
                                    onClick={() => navigate('orderTracking', { orderId: order.id })}
                                    className="cursor-pointer"
                                >
                                    <div className="flex justify-between items-start mb-3">
                                        <div className="flex items-center">
                                            <div className="bg-red-100 p-2 rounded-lg mr-3">
                                                <ShoppingCartIcon className="w-5 h-5 text-red-600" />
                                            </div>
                                            <div>
                                                <p className="font-bold text-gray-800 text-base">{order.restaurantName}</p>
                                                <p className="text-xs text-gray-500 mt-0.5">
                                                    {order.date} &bull; #{order.id}
                                                </p>
                                            </div>
                                        </div>
                                        <span 
                                            className={`px-3 py-1 text-xs font-bold rounded-full border ${
                                                order.status === 'Selesai' ? 'bg-green-50 text-green-700 border-green-100' :
                                                order.status === 'Diantar' ? 'bg-blue-50 text-blue-700 border-blue-100' :
                                                'bg-yellow-50 text-yellow-700 border-yellow-100'
                                            }`}
                                        >
                                            {order.status}
                                        </span>
                                    </div>
                                    
                                    <div className="pl-[3.25rem]">
                                        <div className="text-sm text-gray-600 mb-3 line-clamp-1">
                                            {order.items.map(i => `${i.quantity}x ${i.product.name}`).join(', ')}
                                            {order.items.length > 2 && '...'}
                                        </div>
                                        
                                        <div className="border-t border-dashed border-gray-200 my-3"></div>
                                    </div>
                                </div>

                                {/* Footer Actions */}
                                <div className="flex justify-between items-center pl-[3.25rem]">
                                    <div>
                                        <p className="text-xs text-gray-500 mb-0.5">Total Harga</p>
                                        <p className="font-bold text-gray-900 text-lg">Rp{order.total.toLocaleString('id-ID')}</p>
                                    </div>
                                    
                                    <button 
                                        onClick={(e) => handleReorder(e, order)}
                                        className="bg-red-600 text-white text-sm font-bold px-5 py-2.5 rounded-lg shadow-sm hover:bg-red-700 active:scale-95 transition-all flex items-center"
                                    >
                                        Pesan Lagi
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="flex flex-col items-center justify-center h-3/4 text-center px-6">
                        <div className="bg-gray-100 p-6 rounded-full mb-4">
                            <ShoppingCartIcon className="w-12 h-12 text-gray-300" />
                        </div>
                        <h3 className="text-lg font-bold text-gray-800 mb-2">Belum ada pesanan</h3>
                        <p className="text-gray-500 text-sm leading-relaxed">
                            Anda belum pernah melakukan pemesanan. Yuk, mulai cari makanan favoritmu sekarang!
                        </p>
                        <button 
                            onClick={() => navigate('home')}
                            className="mt-6 bg-red-600 text-white font-bold py-3 px-8 rounded-full shadow-lg hover:bg-red-700 transition-colors"
                        >
                            Mulai Pesan
                        </button>
                    </div>
                )}
            </main>
        </div>
    );
};

export default OrderHistoryScreen;
