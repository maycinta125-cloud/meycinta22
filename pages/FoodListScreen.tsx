
import React, { useState, useMemo } from 'react';
import { useAppContext } from '../context/AppContext';
import FoodCard from '../components/FoodCard';
import { ArrowLeftIcon, SearchIcon } from '../components/Icons';

interface FoodListScreenProps {
    filter: string;
    title: string;
    filterType: 'tag' | 'category' | 'search';
}

const FoodListScreen: React.FC<FoodListScreenProps> = ({ filter, title, filterType }) => {
    const { goBack, restaurants } = useAppContext();
    
    // Initialize search query based on whether the user came from a Search action or a Category/Tag click
    const [searchQuery, setSearchQuery] = useState(filterType === 'search' ? filter : '');
    const [selectedCategory, setSelectedCategory] = useState('Semua');

    // 1. Determine the BASE dataset. 
    // If 'tag' or 'category', we strictly limit to that subset.
    // If 'search', we start with ALL restaurants, because the user might change the search query in the input box.
    const baseRestaurants = useMemo(() => {
        if (filterType === 'tag') {
            return restaurants.filter(r => r.products.some(p => p.tags.includes(filter)));
        }
        if (filterType === 'category') {
            return restaurants.filter(r => r.products.some(p => p.category === filter));
        }
        return restaurants;
    }, [filter, filterType, restaurants]);

    // 2. Apply Local Filters (Text Search & Category Pills)
    const displayRestaurants = useMemo(() => {
        return baseRestaurants.filter(r => {
            const query = searchQuery.toLowerCase();
            
            // Search Match Logic: Name, Product Name, or Product Category
            const matchesSearch = 
                r.name.toLowerCase().includes(query) ||
                r.products.some(p => 
                    p.name.toLowerCase().includes(query) || 
                    p.category.toLowerCase().includes(query)
                );

            // Category Pill Match Logic
            const matchesCategory = selectedCategory === 'Semua' 
                ? true 
                : r.products.some(p => p.category === selectedCategory);

            return matchesSearch && matchesCategory;
        });
    }, [baseRestaurants, searchQuery, selectedCategory]);


    // Dynamically generate category filter buttons based on the BASE dataset
    const filterCategories = useMemo(() => {
        const categories = new Set<string>();
        baseRestaurants.forEach(r => {
            r.products.forEach(p => {
                categories.add(p.category);
            });
        });
        return ['Semua', ...Array.from(categories)];
    }, [baseRestaurants]);


    return (
        <div className="flex flex-col h-full bg-white">
            <header className="flex items-center p-4 border-b">
                <button onClick={goBack} className="p-2 -ml-2 mr-4">
                    <ArrowLeftIcon className="w-6 h-6 text-gray-700" />
                </button>
                <h1 className="text-xl font-bold text-gray-800">{title}</h1>
            </header>
            
            <div className="p-4 border-b">
                <div className="relative mb-4">
                    <input 
                        type="text" 
                        placeholder="Cari UMKM atau Makanan" 
                        className="w-full bg-gray-100 border border-gray-200 rounded-lg py-2 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-red-500"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <SearchIcon className="w-5 h-5 text-gray-400" />
                    </div>
                </div>
                 <div className="flex space-x-3 overflow-x-auto pb-2 scrollbar-hide">
                    {filterCategories.map(category => (
                        <button
                            key={category}
                            onClick={() => setSelectedCategory(category)}
                            className={`px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-colors ${
                                selectedCategory === category 
                                ? 'bg-red-600 text-white shadow' 
                                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                            }`}
                        >
                            {category}
                        </button>
                    ))}
                </div>
            </div>

            <main className="flex-grow overflow-y-auto p-4">
                {displayRestaurants.length > 0 ? (
                    <div className="grid grid-cols-2 gap-4">
                        {displayRestaurants.map(item => (
                            <FoodCard key={item.id} item={item} />
                        ))}
                    </div>
                ) : (
                     <div className="text-center text-gray-500 mt-10">
                        <p>Tidak ada UMKM yang ditemukan.</p>
                        <p className="text-sm mt-2">Coba kata kunci lain atau ubah kategori.</p>
                    </div>
                )}
            </main>
        </div>
    );
};

export default FoodListScreen;
