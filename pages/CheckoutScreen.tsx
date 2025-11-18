
import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { ArrowLeftIcon, MapPinIcon, CashIcon, CreditCardIcon, DanaIcon, GoPayIcon, OVOIcon, ShoppingBagIcon, ChevronRightIcon } from '../components/Icons';
import type { Order, PaymentMethod, Promotion } from '../types';
import { restaurants } from '../data/mockData';

const CheckoutScreen: React.FC = () => {
    const { goBack, navigate, cart, user, addresses, clearCart, addOrder, eWalletBalance, sellerPromotions } = useAppContext();
    const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('COD');
    const [selectedPromo, setSelectedPromo] = useState<Promotion | null>(null);
    const [showPromoModal, setShowPromoModal] = useState(false);

    if (cart.length === 0) {
        return (
            <div className="flex flex-col h-full bg-gray-50">
                <header className="flex items-center p-4 bg-white border-b">
                    <button onClick={goBack} className="p-2 -ml-2 mr-4">
                        <ArrowLeftIcon className="w-6 h-6 text-gray-700" />
                    </button>
                    <h1 className="text-xl font-bold text-gray-800">Checkout</h1>
                </header>
                <main className="flex-grow flex items-center justify-center">
                    <p className="text-gray-500">Keranjang Anda kosong.</p>
                </main>
            </div>
        );
    }
    
    const restaurantName = cart.length > 0 ? (restaurants.find(r => r.id === cart[0].product.restaurantId)?.name || 'UMKM Tidak Dikenal') : '';
    const subtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
    const deliveryFee = 5000;

    // --- Promo Calculation Logic ---
    let discountAmount = 0;
    let discountLabel = '';

    if (selectedPromo) {
        if (selectedPromo.type === 'PERCENTAGE') {
            discountAmount = subtotal * (selectedPromo.value / 100);
            discountLabel = `Diskon ${selectedPromo.value}%`;
        } else if (selectedPromo.type === 'SHIPPING') {
            discountAmount = Math.min(deliveryFee, selectedPromo.value);
            discountLabel = 'Potongan Ongkir';
        } else if (selectedPromo.type === 'BUY_X_GET_Y') {
            // Logic: Buy 2 Get 1 Free -> If total qty >= 3, discount the price of the cheapest item in cart
            const totalQty = cart.reduce((sum, item) => sum + item.quantity, 0);
            if (totalQty >= 3) {
                const cheapestItemPrice = Math.min(...cart.map(item => item.product.price));
                discountAmount = cheapestItemPrice;
                discountLabel = 'Promo Beli 2 Gratis 1';
            }
        }
    }

    const total = Math.max(0, subtotal + deliveryFee - discountAmount);

    const handlePlaceOrder = () => {
        if (cart.length === 0) return;
        
        const newOrder: Omit<Order, 'id' | 'date' | 'status'> = {
            items: cart,
            total,
            restaurantName,
            paymentMethod,
        };
        const success = addOrder(newOrder);
        if (success) {
            clearCart();
            navigate('orderSuccess');
        }
    };

    const primaryAddress = addresses[0];

    return (
        <div className="flex flex-col h-full bg-gray-50 relative">
            <header className="flex items-center p-4 bg-white border-b">
                <button onClick={goBack} className="p-2 -ml-2 mr-4">
                    <ArrowLeftIcon className="w-6 h-6 text-gray-700" />
                </button>
                <h1 className="text-xl font-bold text-gray-800">Checkout</h1>
            </header>
            
            <main className="flex-grow overflow-y-auto p-4 space-y-4 pb-20">
                <section className="bg-white p-4 rounded-lg shadow-sm">
                    <h2 className="font-bold mb-3">Alamat Pengiriman</h2>
                    <div className="flex items-start space-x-3">
                        <MapPinIcon className="w-5 h-5 text-red-600 mt-1 flex-shrink-0" />
                        <div>
                            <p className="font-semibold">{primaryAddress?.label || 'Alamat Utama'} - {user.name}</p>
                            <p className="text-sm text-gray-600">{user.phone}</p>
                            <p className="text-sm text-gray-600">{primaryAddress?.address || 'Mohon tambahkan alamat'}</p>
                        </div>
                    </div>
                </section>

                <section className="bg-white p-4 rounded-lg shadow-sm">
                    <h2 className="font-bold mb-3">Ringkasan Pesanan dari <span className="text-red-600">{restaurantName}</span></h2>
                    <div className="space-y-2 divide-y">
                        {cart.map((item, index) => (
                            <div key={index} className="flex justify-between items-start pt-2 first:pt-0">
                                <div className="flex-grow">
                                    <p className="font-semibold">{item.quantity}x {item.product.name}</p>
                                    <div className="text-xs text-gray-500 mt-1">
                                        {Object.entries(item.options).map(([key, value]) => (
                                            <p key={key}>{key}: {String(value)}</p>
                                        ))}
                                    </div>
                                </div>
                                <p className="text-gray-800 flex-shrink-0 ml-2">Rp{(item.product.price * item.quantity).toLocaleString('id-ID')}</p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Promo Section */}
                <section className="bg-white p-4 rounded-lg shadow-sm">
                    <button 
                        onClick={() => setShowPromoModal(true)}
                        className="w-full flex items-center justify-between border border-gray-300 rounded-lg p-3 hover:border-red-500 hover:bg-red-50 transition-colors"
                    >
                        <div className="flex items-center text-gray-800">
                            <ShoppingBagIcon className="w-5 h-5 mr-3 text-red-600" />
                            <span className="font-semibold">{selectedPromo ? selectedPromo.title : 'Makin hemat pakai promo'}</span>
                        </div>
                        <div className="flex items-center">
                            {selectedPromo && <span className="text-red-600 text-sm font-bold mr-2">Hemat Rp{discountAmount.toLocaleString('id-ID')}</span>}
                            <ChevronRightIcon className="w-5 h-5 text-gray-400" />
                        </div>
                    </button>
                </section>

                <section className="bg-white p-4 rounded-lg shadow-sm">
                    <h2 className="font-bold mb-3">Metode Pembayaran</h2>
                    <div className="space-y-3">
                        <div
                            onClick={() => setPaymentMethod('COD')}
                            className={`p-4 border-2 rounded-lg flex items-center cursor-pointer transition-all ${paymentMethod === 'COD' ? 'border-red-500 bg-red-50' : 'border-gray-200 hover:border-gray-300'}`}
                        >
                            <CashIcon className="w-8 h-8 text-green-600 mr-4 flex-shrink-0" />
                            <div>
                                <p className="font-semibold">Cash on Delivery (COD)</p>
                                <p className="text-sm text-gray-500">Bayar di tempat saat pesanan tiba.</p>
                            </div>
                        </div>

                        <h3 className="font-semibold text-gray-700 pt-2">E-Wallet</h3>

                        <div
                            onClick={() => setPaymentMethod('Dana')}
                            className={`p-4 border-2 rounded-lg flex items-center cursor-pointer transition-all ${paymentMethod === 'Dana' ? 'border-red-500 bg-red-50' : 'border-gray-200 hover:border-gray-300'}`}
                        >
                            <DanaIcon className="w-8 h-8 mr-4 flex-shrink-0" />
                            <div>
                                <p className="font-semibold">Dana</p>
                                <p className="text-sm text-gray-500">Saldo: Rp{eWalletBalance.toLocaleString('id-ID')}</p>
                            </div>
                        </div>

                        <div
                            onClick={() => setPaymentMethod('GoPay')}
                            className={`p-4 border-2 rounded-lg flex items-center cursor-pointer transition-all ${paymentMethod === 'GoPay' ? 'border-red-500 bg-red-50' : 'border-gray-200 hover:border-gray-300'}`}
                        >
                            <GoPayIcon className="w-8 h-8 mr-4 flex-shrink-0" />
                            <div>
                                <p className="font-semibold">GoPay</p>
                                <p className="text-sm text-gray-500">Saldo: Rp{eWalletBalance.toLocaleString('id-ID')}</p>
                            </div>
                        </div>
                        
                        <div
                            onClick={() => setPaymentMethod('OVO')}
                            className={`p-4 border-2 rounded-lg flex items-center cursor-pointer transition-all ${paymentMethod === 'OVO' ? 'border-red-500 bg-red-50' : 'border-gray-200 hover:border-gray-300'}`}
                        >
                            <OVOIcon className="w-8 h-8 mr-4 flex-shrink-0" />
                            <div>
                                <p className="font-semibold">OVO</p>
                                <p className="text-sm text-gray-500">Saldo: Rp{eWalletBalance.toLocaleString('id-ID')}</p>
                            </div>
                        </div>

                        <h3 className="font-semibold text-gray-700 pt-2">Kartu Kredit/Debit</h3>
                         <div
                            onClick={() => setPaymentMethod('Credit Card')}
                            className={`p-4 border-2 rounded-lg flex items-center cursor-pointer transition-all ${paymentMethod === 'Credit Card' ? 'border-red-500 bg-red-50' : 'border-gray-200 hover:border-gray-300'}`}
                        >
                            <CreditCardIcon className="w-8 h-8 text-purple-600 mr-4 flex-shrink-0" />
                            <div>
                                <p className="font-semibold">Credit Card</p>
                                <p className="text-sm text-gray-500">Bayar dengan kartu kredit/debit.</p>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="bg-white p-4 rounded-lg shadow-sm">
                    <h2 className="font-bold mb-3">Ringkasan Pembayaran</h2>
                     <div className="space-y-2">
                        <div className="flex justify-between">
                            <p className="text-gray-600">Subtotal</p>
                            <p className="text-gray-800">Rp{subtotal.toLocaleString('id-ID')}</p>
                        </div>
                        <div className="flex justify-between">
                            <p className="text-gray-600">Ongkos Kirim</p>
                            <p className="text-gray-800">Rp{deliveryFee.toLocaleString('id-ID')}</p>
                        </div>
                        {discountAmount > 0 && (
                            <div className="flex justify-between text-green-600">
                                <p className="font-medium">{discountLabel}</p>
                                <p className="font-medium">-Rp{discountAmount.toLocaleString('id-ID')}</p>
                            </div>
                        )}
                        <div className="border-t my-2 pt-2 flex justify-between">
                            <p className="font-bold text-lg">Total</p>
                            <p className="font-bold text-lg text-red-600">Rp{total.toLocaleString('id-ID')}</p>
                        </div>
                    </div>
                </section>
            </main>

            <footer className="p-4 bg-white border-t">
                 <button onClick={handlePlaceOrder} className="w-full bg-red-600 text-white font-bold py-3 rounded-lg shadow-md hover:bg-red-700">
                    Pesan Sekarang (Rp{total.toLocaleString('id-ID')})
                </button>
            </footer>

            {/* Promo Selection Modal */}
            {showPromoModal && (
                <div className="absolute inset-0 z-50 bg-black/50 flex items-end sm:items-center justify-center">
                    <div className="bg-white w-full h-3/4 sm:h-auto sm:max-w-md rounded-t-2xl sm:rounded-2xl flex flex-col overflow-hidden animate-slide-up">
                        <div className="p-4 border-b flex items-center justify-between">
                            <h2 className="font-bold text-lg">Pilih Promo Tersedia</h2>
                            <button onClick={() => setShowPromoModal(false)} className="p-1 text-gray-500">
                                <ArrowLeftIcon className="w-6 h-6 rotate-180" />
                            </button>
                        </div>
                        <div className="flex-grow overflow-y-auto p-4 space-y-3">
                            {sellerPromotions.length > 0 ? sellerPromotions.map(promo => (
                                <div 
                                    key={promo.id}
                                    onClick={() => {
                                        setSelectedPromo(promo);
                                        setShowPromoModal(false);
                                    }}
                                    className={`border rounded-lg p-4 cursor-pointer transition-all ${selectedPromo?.id === promo.id ? 'border-red-600 bg-red-50' : 'border-gray-200 hover:border-gray-300'}`}
                                >
                                    <h3 className="font-bold text-gray-800">{promo.title}</h3>
                                    <p className="text-sm text-gray-600 mt-1">{promo.description}</p>
                                </div>
                            )) : (
                                <p className="text-center text-gray-500 py-8">Tidak ada promo tersedia saat ini.</p>
                            )}
                            
                            {selectedPromo && (
                                <button 
                                    onClick={() => {
                                        setSelectedPromo(null);
                                        setShowPromoModal(false);
                                    }}
                                    className="w-full border border-red-600 text-red-600 font-bold py-2 rounded-lg mt-4"
                                >
                                    Batalkan Penggunaan Promo
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default CheckoutScreen;
