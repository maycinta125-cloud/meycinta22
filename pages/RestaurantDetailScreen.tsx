
import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { ArrowLeftIcon, MapPinIcon, ClockIcon, StarIcon, UserCircleIcon } from '../components/Icons';

interface RestaurantDetailScreenProps {
    restaurantId: number;
}

const RestaurantDetailScreen: React.FC<RestaurantDetailScreenProps> = ({ restaurantId }) => {
    const { navigate, goBack, restaurants } = useAppContext();
    const [activeTab, setActiveTab] = useState<'info' | 'reviews'>('info');
    
    // Retrieve from Context to get updated reviews/rating
    const restaurant = restaurants.find(r => r.id === restaurantId);

    if (!restaurant) {
        return <div>UMKM tidak ditemukan</div>;
    }

    const renderStars = (rating: number) => {
        const stars = [];
        for (let i = 1; i <= 5; i++) {
            stars.push(
                <StarIcon 
                    key={i} 
                    className={`w-4 h-4 ${i <= rating ? 'text-yellow-400' : 'text-gray-300'}`} 
                    solid={i <= rating} 
                />
            );
        }
        return <div className="flex items-center">{stars}</div>;
    };

    return (
        <div className="flex flex-col h-full bg-gray-50">
            <header className="relative">
                <img src={restaurant.imageUrl} alt={restaurant.name} className="w-full h-48 object-cover"/>
                <div className="absolute inset-0 bg-black/20"></div>
                <button onClick={goBack} className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm rounded-full p-2 shadow-md hover:bg-white transition-colors">
                    <ArrowLeftIcon className="w-6 h-6 text-gray-800" />
                </button>
            </header>
            
            <main className="flex-grow overflow-y-auto">
                <section className="bg-white p-4 pb-0 shadow-sm mb-2">
                    <h1 className="text-2xl font-bold text-gray-900">{restaurant.name}</h1>
                    <div className="flex items-center space-x-3 text-sm text-gray-600 mt-2 mb-4">
                        <div className="flex items-center bg-yellow-50 px-2 py-1 rounded text-yellow-800 font-bold border border-yellow-100">
                            <StarIcon className="w-4 h-4 text-yellow-500 mr-1" solid />
                            <span>{restaurant.rating.toFixed(1)}</span>
                        </div>
                        <span className="text-gray-300">|</span>
                        <div className="flex items-center">
                             <ClockIcon className="w-4 h-4 mr-1" />
                             <span>{restaurant.time} min</span>
                        </div>
                        <span className="text-gray-300">|</span>
                        <span>{restaurant.distance}m</span>
                    </div>

                    {/* Tab Navigation */}
                    <div className="flex border-b border-gray-200">
                        <button 
                            onClick={() => setActiveTab('info')}
                            className={`flex-1 py-3 text-sm font-bold border-b-2 transition-colors ${
                                activeTab === 'info' 
                                ? 'border-red-600 text-red-600' 
                                : 'border-transparent text-gray-500 hover:text-gray-700'
                            }`}
                        >
                            Info & Menu
                        </button>
                        <button 
                            onClick={() => setActiveTab('reviews')}
                            className={`flex-1 py-3 text-sm font-bold border-b-2 transition-colors ${
                                activeTab === 'reviews' 
                                ? 'border-red-600 text-red-600' 
                                : 'border-transparent text-gray-500 hover:text-gray-700'
                            }`}
                        >
                            Ulasan ({restaurant.reviews.length})
                        </button>
                    </div>
                </section>
                
                {activeTab === 'info' ? (
                    <div className="p-4 space-y-4">
                        <section className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
                            <h2 className="text-md font-bold mb-3 text-gray-800">Detail Lokasi</h2>
                            <div className="space-y-3 text-sm">
                                <div className="flex items-start">
                                    <MapPinIcon className="w-5 h-5 text-red-500 mt-0.5 mr-3 flex-shrink-0" />
                                    <p className="text-gray-600">{restaurant.address}</p>
                                </div>
                                <div className="flex items-start">
                                    <ClockIcon className="w-5 h-5 text-blue-500 mt-0.5 mr-3 flex-shrink-0" />
                                    <p className="text-gray-600">Buka: <span className="font-medium text-gray-800">{restaurant.hours}</span></p>
                                </div>
                            </div>
                        </section>
                        
                        <button 
                            onClick={() => navigate('restaurantMenu', { id: restaurant.id })}
                            className="w-full bg-red-600 text-white font-bold py-3.5 rounded-lg shadow-lg hover:bg-red-700 transition-transform active:scale-[0.99] flex items-center justify-center"
                        >
                            Lihat Menu Makanan
                        </button>
                    </div>
                ) : (
                    <div className="bg-white min-h-[200px]">
                        {restaurant.reviews.length > 0 ? (
                             <div className="divide-y divide-gray-100">
                                {restaurant.reviews.map((review) => (
                                    <div key={review.id} className="p-4 hover:bg-gray-50 transition-colors">
                                        <div className="flex justify-between items-start mb-2">
                                            <div className="flex items-center">
                                                <div className="bg-gray-200 rounded-full w-8 h-8 flex items-center justify-center mr-3 text-gray-500">
                                                     <UserCircleIcon className="w-8 h-8" />
                                                </div>
                                                <div>
                                                    <p className="font-bold text-sm text-gray-800">{review.author}</p>
                                                    {review.date && <p className="text-xs text-gray-400">{review.date}</p>}
                                                </div>
                                            </div>
                                            <div className="bg-yellow-50 px-2 py-0.5 rounded border border-yellow-100">
                                                {renderStars(review.rating)}
                                            </div>
                                        </div>
                                        <p className="text-gray-600 text-sm pl-11 leading-relaxed">{review.comment}</p>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="p-8 text-center text-gray-500 flex flex-col items-center">
                                <div className="bg-gray-100 p-4 rounded-full mb-3">
                                    <StarIcon className="w-8 h-8 text-gray-400" />
                                </div>
                                <p className="font-semibold">Belum ada ulasan</p>
                                <p className="text-xs mt-1">Jadilah yang pertama menilai UMKM ini!</p>
                            </div>
                        )}
                    </div>
                )}
            </main>
        </div>
    );
};

export default RestaurantDetailScreen;
