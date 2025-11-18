import React from 'react';
import { useAppContext } from '../context/AppContext';
import { ShoppingCartIcon } from './Icons';

const FloatingCartButton: React.FC = () => {
    const { cart, navigate } = useAppContext();

    if (cart.length === 0) {
        return null;
    }

    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

    return (
        <div className="absolute bottom-20 right-4 left-4 z-20">
            <button
                onClick={() => navigate('cart')}
                className="w-full flex items-center justify-between bg-red-600 text-white font-bold py-3 px-5 rounded-lg shadow-lg hover:bg-red-700 transition-all transform hover:scale-105"
            >
                <div className="flex items-center">
                    <ShoppingCartIcon className="w-6 h-6 mr-3" />
                    <span>{totalItems} item</span>
                </div>
                <span>Lihat Keranjang (Rp{subtotal.toLocaleString('id-ID')})</span>
            </button>
        </div>
    );
};

export default FloatingCartButton;