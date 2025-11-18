
import React from 'react';
import { useAppContext } from '../context/AppContext';
import type { Restaurant } from '../types';

interface FoodCardProps {
    item: Restaurant;
}

const FoodCard: React.FC<FoodCardProps> = ({ item }) => {
    const { navigate } = useAppContext();
    const product = item.products[0];

    return (
        <div 
            className="bg-white rounded-lg shadow-md overflow-hidden cursor-pointer transform hover:scale-105 transition-transform duration-200 h-full flex flex-col"
            onClick={() => navigate('restaurantDetail', { id: item.id })}
        >
            <div className="relative w-full aspect-[4/3]">
                <img src={product?.imageUrl || item.imageUrl} alt={product?.name || item.name} className="w-full h-full object-cover" />
            </div>
            <div className="p-3 flex-grow flex flex-col">
                <h3 className="font-bold text-md truncate flex-grow">{item.name}</h3>
                <p className="text-sm text-gray-800 font-semibold mt-1">Rp {product?.price.toLocaleString('id-ID') || 'N/A'}</p>
                <div className="text-xs text-gray-500 mt-2 flex items-center">
                    <span>{item.distance}m</span>
                    <span className="mx-2">|</span>
                    <span>{item.time}min</span>
                </div>
            </div>
        </div>
    );
};

export default FoodCard;