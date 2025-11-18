
import React, { useState, useEffect } from 'react';
import { useAppContext } from '../context/AppContext';
import { products } from '../data/mockData';
import { ArrowLeftIcon, CubeIcon } from '../components/Icons';
import type { VariationOption } from '../types';

interface ProductDetailScreenProps {
    productId: number;
}

const ProductDetailScreen: React.FC<ProductDetailScreenProps> = ({ productId }) => {
    const { navigate, goBack, addToCart, showNotification } = useAppContext();
    const product = products.find(p => p.id === productId);
    
    // State for dynamic variations: key is variation name, value is selected Option object
    const [selectedVariations, setSelectedVariations] = useState<{ [key: string]: VariationOption }>({});
    const [notes, setNotes] = useState('');
    const [quantity, setQuantity] = useState(1);
    const [totalPrice, setTotalPrice] = useState(0);

    // Initialize defaults or first options if required (optional but good UX)
    useEffect(() => {
        if (product) {
            setTotalPrice(product.price);
        }
    }, [product]);

    // Recalculate total price whenever variations change
    useEffect(() => {
        if (!product) return;
        
        let variationTotal = 0;
        // Fix: Cast Object.values result to VariationOption[] to avoid 'unknown' type error
        (Object.values(selectedVariations) as VariationOption[]).forEach(opt => {
            variationTotal += opt.price;
        });
        
        setTotalPrice((product.price + variationTotal) * quantity);
    }, [selectedVariations, quantity, product]);

    if (!product) {
        return <div>Product not found</div>;
    }

    const handleVariationSelect = (variationName: string, option: VariationOption) => {
        setSelectedVariations(prev => ({
            ...prev,
            [variationName]: option
        }));
    };

    const handleAddToCart = () => {
        // Validation: Check required variations
        if (product.variations) {
            for (const variation of product.variations) {
                if (variation.required && !selectedVariations[variation.name]) {
                    showNotification(`Mohon pilih ${variation.name}`);
                    return;
                }
            }
        }

        // Construct options object for cart
        const options: { [key: string]: any } = {};
        // Fix: Cast Object.entries result to correct tuple type to avoid 'unknown' type error
        (Object.entries(selectedVariations) as [string, VariationOption][]).forEach(([key, value]) => {
            // Format: "Jumbo (+Rp5.000)"
            const priceText = value.price > 0 ? ` (+Rp${value.price.toLocaleString('id-ID')})` : '';
            options[key] = `${value.name}${priceText}`;
        });

        if (notes.trim()) {
            options['Catatan'] = notes.trim();
        }

        addToCart(product, quantity, options);
        navigate('cart');
    };

    const incrementQty = () => {
        if (quantity < product.stock) {
            setQuantity(q => q + 1);
        } else {
            showNotification(`Maksimal stok tersedia hanya ${product.stock}`);
        }
    };

    const decrementQty = () => {
        if (quantity > 1) setQuantity(q => q - 1);
    };

    // Stock Logic
    const isOutOfStock = product.stock === 0;
    const isLowStock = product.stock > 0 && product.stock < 10;

    return (
        <div className="flex flex-col h-full bg-white">
            <header className="relative">
                <img src={product.imageUrl} alt={product.name} className="w-full h-64 object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <button onClick={goBack} className="absolute top-4 left-4 bg-white/80 backdrop-blur-sm rounded-full p-2 shadow-md hover:bg-white">
                    <ArrowLeftIcon className="w-6 h-6 text-gray-800" />
                </button>
                <div className="absolute bottom-4 left-4 right-4 text-white">
                     <h1 className="text-2xl font-bold shadow-black drop-shadow-md">{product.name}</h1>
                     <p className="text-sm opacity-90">{product.category}</p>
                </div>
            </header>
            
            <main className="flex-grow overflow-y-auto p-4 space-y-6 pb-24">
                {/* Info Section */}
                <section>
                    <div className="flex justify-between items-start mb-4">
                        <div>
                            <h2 className="text-xl font-bold text-red-600">Rp{product.price.toLocaleString('id-ID')}</h2>
                            <p className="text-gray-500 text-sm mt-1">{product.sold}+ terjual</p>
                        </div>
                        
                        {/* Stock Badge */}
                        <div className={`px-3 py-1 rounded-full text-xs font-bold flex items-center border ${
                            isOutOfStock ? 'bg-gray-100 text-gray-500 border-gray-300' :
                            isLowStock ? 'bg-orange-50 text-orange-600 border-orange-200' :
                            'bg-green-50 text-green-600 border-green-200'
                        }`}>
                            <CubeIcon className="w-3 h-3 mr-1" />
                            {isOutOfStock ? 'Stok Habis' : isLowStock ? `Sisa ${product.stock}` : 'Stok Tersedia'}
                        </div>
                    </div>

                    {/* Description Section */}
                    <div className="bg-gray-50 p-4 rounded-lg border border-gray-100">
                        <h3 className="font-bold text-gray-800 mb-2 text-sm">Deskripsi Menu</h3>
                        <p className="text-gray-700 text-sm leading-relaxed">{product.description}</p>
                    </div>
                </section>
                
                <div className="border-t border-gray-100"></div>

                {/* Dynamic Variations */}
                {product.variations && product.variations.map((variation) => (
                    <section key={variation.name}>
                        <div className="flex justify-between items-center mb-3">
                            <h3 className="font-bold text-gray-800">{variation.name}</h3>
                            {variation.required && <span className="text-xs text-red-500 font-semibold bg-red-50 px-2 py-0.5 rounded">Wajib</span>}
                        </div>
                        <div className="space-y-2">
                            {variation.options.map((opt) => {
                                const isSelected = selectedVariations[variation.name]?.name === opt.name;
                                return (
                                    <label 
                                        key={opt.name} 
                                        className={`flex items-center justify-between p-3 border rounded-lg cursor-pointer transition-all ${
                                            isSelected ? 'border-red-500 bg-red-50 ring-1 ring-red-500' : 'border-gray-200 hover:border-gray-300'
                                        }`}
                                    >
                                        <div className="flex items-center">
                                            <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center mr-3 ${isSelected ? 'border-red-600' : 'border-gray-300'}`}>
                                                {isSelected && <div className="w-2.5 h-2.5 rounded-full bg-red-600"></div>}
                                            </div>
                                            <span className={isSelected ? 'font-semibold text-gray-900' : 'text-gray-700'}>{opt.name}</span>
                                        </div>
                                        <input 
                                            type="radio"
                                            name={variation.name}
                                            className="hidden"
                                            onChange={() => handleVariationSelect(variation.name, opt)}
                                            disabled={isOutOfStock}
                                        />
                                        {opt.price > 0 && (
                                            <span className="text-sm text-gray-500 font-medium">+Rp{opt.price.toLocaleString('id-ID')}</span>
                                        )}
                                    </label>
                                );
                            })}
                        </div>
                    </section>
                ))}

                {/* Notes Section */}
                <section>
                    <h3 className="font-bold text-gray-800 mb-2">Catatan Pesanan</h3>
                    <textarea
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Contoh: Jangan pakai bawang goreng, minta sendok..."
                        className="w-full border border-gray-300 focus:border-red-500 focus:ring-1 focus:ring-red-500 bg-white p-3 rounded-lg outline-none transition-colors h-24 resize-none text-sm"
                        disabled={isOutOfStock}
                    />
                </section>
            </main>
            
            {/* Sticky Footer */}
            <footer className="absolute bottom-0 left-0 right-0 p-4 bg-white border-t shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)] z-10">
                <div className="flex space-x-4">
                    {/* Quantity Selector */}
                    <div className="flex items-center border border-gray-300 rounded-lg h-12 px-2 bg-gray-50">
                        <button 
                            onClick={decrementQty}
                            disabled={quantity <= 1 || isOutOfStock}
                            className="w-8 h-full text-red-600 font-bold text-xl flex items-center justify-center disabled:text-gray-300"
                        >
                            -
                        </button>
                        <span className="w-8 text-center font-bold text-gray-800">{quantity}</span>
                         <button 
                            onClick={incrementQty}
                            disabled={quantity >= product.stock || isOutOfStock}
                            className="w-8 h-full text-red-600 font-bold text-xl flex items-center justify-center disabled:text-gray-300"
                        >
                            +
                        </button>
                    </div>

                    {/* Add to Cart Button */}
                    <button 
                        onClick={handleAddToCart} 
                        disabled={isOutOfStock}
                        className={`flex-grow font-bold py-3 rounded-lg shadow-md transition-all flex justify-between px-6 items-center ${
                            isOutOfStock 
                            ? 'bg-gray-300 text-gray-500 cursor-not-allowed' 
                            : 'bg-red-600 text-white hover:bg-red-700 active:scale-[0.98]'
                        }`}
                    >
                        <span>{isOutOfStock ? 'Habis' : '+ Keranjang'}</span>
                        {!isOutOfStock && <span>Rp{totalPrice.toLocaleString('id-ID')}</span>}
                    </button>
                </div>
            </footer>
        </div>
    );
};

export default ProductDetailScreen;
