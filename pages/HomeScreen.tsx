
import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { categories } from '../data/mockData';
import FoodCard from '../components/FoodCard';
import BottomNav from '../components/BottomNav';
import { SearchIcon, MapPinIcon, ChevronDownIcon, ShoppingCartIcon } from '../components/Icons';
import type { Restaurant } from '../types';

const HomeScreen: React.FC = () => {
    const { navigate, location, cart, restaurants } = useAppContext(); // Use restaurants from context
    const [searchQuery, setSearchQuery] = useState('');

    const getRestaurantsByTag = (tag: string): Restaurant[] => {
        // Find restaurants that have at least one product with the given tag
        return restaurants.filter(restaurant => 
            restaurant.products.some(product => product.tags.includes(tag))
        );
    };

    const handleSearch = () => {
        if (searchQuery.trim()) {
            navigate('restaurantList', { 
                filter: searchQuery, 
                title: `Hasil Pencarian "${searchQuery}"`, 
                filterType: 'search' 
            });
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            handleSearch();
        }
    };

    const sections = [
        { title: 'Pilihan Terdekat Untukmu', tag: 'terdekat' },
        { title: 'Promo Terlaris', tag: 'terlaris' },
        { title: 'UMKM Terfavorit', tag: 'terfavorit' },
        { title: 'Rekomendasi Pilihan', tag: 'rekomendasi' },
        { title: 'Yang Baru di Kotamu', tag: 'terbaru' },
    ];

    const totalCartItems = cart.reduce((acc, item) => acc + item.quantity, 0);

    return (
        <div className="flex flex-col h-full bg-gray-50">
            {/* Header */}
            <header className="bg-white p-4 shadow-sm sticky top-0 z-10">
                <div className="flex justify-between items-center mb-4">
                    <div 
                        onClick={() => navigate('location')} 
                        className="flex items-center cursor-pointer"
                    >
                        <MapPinIcon className="w-5 h-5 text-red-600 mr-2" />
                        <div>
                            <p className="text-xs text-gray-500">Lokasi kamu</p>
                            <div className="flex items-center">
                                <h2 className="font-bold text-gray-800 truncate max-w-[150px]">{location}</h2>
                                <ChevronDownIcon className="w-4 h-4 text-gray-800 ml-1" />
                            </div>
                        </div>
                    </div>
                    <div 
                        onClick={() => navigate('cart')}
                        className="relative p-2 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors cursor-pointer"
                    >
                        <ShoppingCartIcon className="w-6 h-6 text-gray-700" />
                        {totalCartItems > 0 && (
                            <span className="absolute -top-1 -right-1 bg-red-600 text-white text-xs font-bold h-5 w-5 flex items-center justify-center rounded-full border-2 border-white">
                                {totalCartItems > 9 ? '9+' : totalCartItems}
                            </span>
                        )}
                    </div>
                </div>
                <div className="relative">
                    <input 
                        type="text" 
                        placeholder="Cari makanan & UMKM..." 
                        className="w-full bg-gray-100 border border-gray-200 rounded-lg py-2 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-red-500"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        onKeyDown={handleKeyDown}
                    />
                    <div 
                        className="absolute inset-y-0 left-0 pl-3 flex items-center cursor-pointer"
                        onClick={handleSearch}
                    >
                        <SearchIcon className="w-5 h-5 text-gray-400" />
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="flex-grow overflow-y-auto">
                {/* Categories */}
                <section className="bg-white p-4 pt-0 mt-4">
                    <h3 className="font-bold text-lg mb-3">Kategori Pilihan</h3>
                    <div className="grid grid-cols-5 gap-4">
                        {categories.map(category => (
                            <div 
                                key={category.id} 
                                className="text-center cursor-pointer group"
                                onClick={() => navigate('restaurantList', { 
                                    filter: category.name, 
                                    title: `Kategori ${category.name}`, 
                                    filterType: 'category' 
                                })}
                            >
                                <img src={category.imageUrl} alt={category.name} className="w-12 h-12 mx-auto rounded-full object-cover shadow-md transform group-hover:scale-110 transition-transform" />
                                <p className="text-xs mt-2 font-semibold text-gray-700">{category.name}</p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Generated Restaurant Images Section */}
                <section className="mt-4 bg-white p-4">
                    <h3 className="font-bold text-lg mb-3">UMKM Pilihan</h3>
                    <div className="flex space-x-4 overflow-x-auto pb-2 scrollbar-hide">
                        <div className="w-40 flex-shrink-0">
                            <img src="https://source.unsplash.com/400x300/?restaurant,food&sig=1" alt="Placeholder Restaurant 1" className="w-full h-40 object-cover rounded-lg shadow-md" />
                        </div>
                        <div className="w-40 flex-shrink-0">
                            <img src="https://source.unsplash.com/400x300/?cafe,meal&sig=2" alt="Placeholder Restaurant 2" className="w-full h-40 object-cover rounded-lg shadow-md" />
                        </div>
                        <div className="w-40 flex-shrink-0">
                            <img src="https://source.unsplash.com/400x300/?dining,interior&sig=3" alt="Placeholder Restaurant 3" className="w-full h-40 object-cover rounded-lg shadow-md" />
                        </div>
                        <div className="w-40 flex-shrink-0">
                            <img src="https://source.unsplash.com/400x300/?food,plate&sig=4" alt="Placeholder Restaurant 4" className="w-full h-40 object-cover rounded-lg shadow-md" />
                        </div>
                    </div>
                </section>
                
                {/* Restaurant Sections */}
                {sections.map(section => {
                    const sectionRestaurants = getRestaurantsByTag(section.tag);
                    if (sectionRestaurants.length === 0) return null;

                    return (
                        <section key={section.title} className="mt-4 bg-white p-4">
                            <div className="flex justify-between items-center mb-3">
                                <h3 className="font-bold text-lg">{section.title}</h3>
                                <button 
                                    onClick={() => navigate('restaurantList', { 
                                        filter: section.tag, 
                                        title: section.title, 
                                        filterType: 'tag' 
                                    })} 
                                    className="text-sm font-semibold text-red-600">
                                    Lihat Semua
                                </button>
                            </div>
                            <div className="flex space-x-4 overflow-x-auto pb-2 scrollbar-hide">
                                {sectionRestaurants.map(item => (
                                    <div key={item.id} className="w-40 flex-shrink-0">
                                        <FoodCard item={item} />
                                    </div>
                                ))}
                            </div>
                        </section>
                    );
                })}

            </main>

            {/* Bottom Navigation */}
            <BottomNav />
        </div>
    );
};

export default HomeScreen;
