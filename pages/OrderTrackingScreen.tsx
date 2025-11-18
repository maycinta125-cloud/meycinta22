
import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { ArrowLeftIcon, CubeIcon, TruckIcon, HomeIcon, StarIcon, ClockIcon, DocumentTextIcon } from '../components/Icons';

interface OrderTrackingScreenProps {
    orderId: number;
}

const OrderTrackingScreen: React.FC<OrderTrackingScreenProps> = ({ orderId }) => {
    const { goBack, orders, addReview, user, restaurants } = useAppContext();
    const order = orders.find(o => o.id === orderId);
    
    // Review State
    const [rating, setRating] = useState(0);
    const [comment, setComment] = useState('');
    const [isSubmitted, setIsSubmitted] = useState(false);

    if (!order) {
        return (
             <div className="flex flex-col h-full bg-gray-50">
                <header className="flex items-center p-4 bg-white border-b">
                    <button onClick={goBack} className="p-2 -ml-2 mr-4">
                        <ArrowLeftIcon className="w-6 h-6 text-gray-700" />
                    </button>
                    <h1 className="text-xl font-bold text-gray-800">Lacak Pesanan</h1>
                </header>
                <main className="flex-grow flex items-center justify-center">
                    <p className="text-gray-500">Pesanan tidak ditemukan.</p>
                </main>
            </div>
        );
    }
    
    const statusSteps = [
        { name: 'Menunggu Konfirmasi', label: 'Menunggu Konfirmasi', icon: DocumentTextIcon },
        { name: 'Sedang Dipersiapkan', label: 'Dipersiapkan', icon: ClockIcon },
        { name: 'Diantar', label: 'Diantar', icon: TruckIcon },
        { name: 'Selesai', label: 'Selesai', icon: HomeIcon },
    ];

    const currentStatusIndex = statusSteps.findIndex(step => step.name === order.status);
    // Calculate percentage based on steps
    const progressPercentage = (currentStatusIndex / (statusSteps.length - 1)) * 100;

    const handleSubmitReview = () => {
        if (rating === 0) return;

        // Find restaurant ID based on name (In real app, Order should store restaurantId)
        const restaurant = restaurants.find(r => r.name === order.restaurantName);
        
        if (restaurant) {
            addReview(restaurant.id, {
                author: user.name || 'Pelanggan',
                rating,
                comment,
                date: new Date().toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric' })
            });
            setIsSubmitted(true);
        }
    };

    return (
        <div className="flex flex-col h-full bg-gray-50">
            <header className="flex items-center p-4 bg-white border-b">
                <button onClick={goBack} className="p-2 -ml-2 mr-4">
                    <ArrowLeftIcon className="w-6 h-6 text-gray-700" />
                </button>
                <h1 className="text-xl font-bold text-gray-800">Lacak Pesanan #{order.id}</h1>
            </header>
            
            <main className="flex-grow overflow-y-auto p-4 space-y-4">
                {/* Status Tracker */}
                <section className="bg-white p-6 rounded-lg shadow-sm">
                    <h2 className="font-bold text-lg mb-6 text-center">Status Pesanan</h2>
                    <div className="relative w-full">
                        <div className="absolute top-6 left-0 w-full h-1 bg-gray-200"></div>
                        <div className="absolute top-6 left-0 h-1 bg-red-500 transition-all duration-500" style={{ width: `${progressPercentage}%` }}></div>
                        <div className="flex justify-between items-start">
                            {statusSteps.map((step, index) => {
                                const isActive = index <= currentStatusIndex;
                                const isCurrent = index === currentStatusIndex;
                                return (
                                    <div key={step.name} className="z-10 flex flex-col items-center text-center w-1/4 px-1">
                                        <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 bg-white transition-colors duration-300
                                            ${isActive ? 'border-red-500' : 'border-gray-300'}
                                        `}>
                                            <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors duration-300
                                                ${isActive ? 'bg-red-500 text-white' : 'bg-gray-200 text-gray-400'}
                                                ${isCurrent && order.status !== 'Selesai' ? 'animate-pulse' : ''}
                                            `}>
                                                <step.icon className="w-5 h-5" />
                                            </div>
                                        </div>
                                        <p className={`mt-2 text-[10px] font-semibold leading-tight ${isActive ? 'text-gray-800' : 'text-gray-400'}`}>{step.label}</p>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </section>
                
                {/* Order Summary */}
                <section className="bg-white p-4 rounded-lg shadow-sm">
                    <h2 className="font-bold mb-3">Ringkasan Pesanan dari <span className="text-red-600">{order.restaurantName}</span></h2>
                    <div className="space-y-2 divide-y">
                        {order.items.map((item, index) => (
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
                     <div className="border-t my-3 pt-3 flex justify-between items-center">
                        <p className="text-gray-600">Metode Pembayaran</p>
                        <p className="font-semibold text-gray-800">{order.paymentMethod}</p>
                    </div>
                     <div className="border-t my-3 pt-3 flex justify-between items-center">
                        <p className="font-bold text-lg">Total</p>
                        <p className="font-bold text-lg text-red-600">Rp{order.total.toLocaleString('id-ID')}</p>
                    </div>
                </section>

                {order.status === 'Selesai' && !isSubmitted && (
                     <section className="bg-white p-6 rounded-lg shadow-sm">
                        <h2 className="font-bold text-lg mb-2 text-center">Pesanan Selesai!</h2>
                        <p className="text-center text-gray-600 mb-4 text-sm">Bagaimana pengalaman makanan Anda?</p>
                        
                        <div className="flex justify-center space-x-3 mb-4">
                           {[1, 2, 3, 4, 5].map(star => (
                               <button 
                                    key={star} 
                                    onClick={() => setRating(star)}
                                    className="transition-transform hover:scale-110 focus:outline-none"
                                >
                                   <StarIcon 
                                        solid={star <= rating} 
                                        className={star <= rating ? "text-yellow-400 w-10 h-10" : "text-gray-300 w-10 h-10"}
                                    />
                               </button>
                           ))}
                        </div>
                        
                        <textarea
                            className="w-full border border-gray-300 rounded-lg p-3 text-sm focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none bg-gray-50 mb-4"
                            rows={3}
                            placeholder="Tulis ulasan Anda di sini... (Rasa makanan, kebersihan, dll)"
                            value={comment}
                            onChange={(e) => setComment(e.target.value)}
                        ></textarea>

                        <button 
                            onClick={handleSubmitReview}
                            disabled={rating === 0}
                            className={`w-full font-bold py-3 rounded-lg shadow-md transition-colors ${
                                rating > 0 
                                ? 'bg-red-600 text-white hover:bg-red-700' 
                                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                            }`}
                        >
                            Kirim Ulasan
                        </button>
                    </section>
                )}

                {isSubmitted && (
                     <section className="bg-green-50 border border-green-200 p-6 rounded-lg shadow-sm text-center">
                        <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-2">
                            <StarIcon className="w-6 h-6 text-green-600" solid />
                        </div>
                        <h2 className="font-bold text-green-800 mb-1">Terima Kasih!</h2>
                        <p className="text-sm text-green-700">Ulasan Anda telah berhasil dikirim.</p>
                    </section>
                )}

            </main>
        </div>
    );
};

export default OrderTrackingScreen;
