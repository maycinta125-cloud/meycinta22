
import React, { useState, useMemo, useRef } from 'react';
import BottomNav from '../components/BottomNav';
import { useAppContext } from '../context/AppContext';
import type { OrderStatus, Product, PromotionType } from '../types';
import { LogoutIcon, CubeIcon, DocumentTextIcon, ShoppingBagIcon, TrashIcon, ArrowLeftIcon, CashIcon, CameraIcon, PhotoIcon, XMarkIcon } from '../components/Icons';

// Helper function to parse Indonesian date strings
const monthMap: { [key: string]: number } = {
    'Januari': 0, 'Februari': 1, 'Maret': 2, 'April': 3, 'Mei': 4, 'Juni': 5, 
    'Juli': 6, 'Agustus': 7, 'September': 8, 'Oktober': 9, 'November': 10, 'Desember': 11
};

const parseDate = (dateStr: string): Date => {
    const parts = dateStr.split(' ');
    if (parts.length !== 3) return new Date(); 
    const day = parseInt(parts[0], 10);
    const month = monthMap[parts[1]];
    const year = parseInt(parts[2], 10);
    if (isNaN(day) || month === undefined || isNaN(year)) return new Date();
    return new Date(year, month, day);
};

const MyStoreScreen: React.FC = () => {
    const { 
        orders, updateOrderStatus, showNotification, 
        isSellerLoggedIn, isSellerVerified, loginSeller, logoutSeller, verifySeller,
        sellerProducts, addSellerProduct, updateSellerProduct, deleteSellerProduct,
        sellerPromotions, addSellerPromotion, deleteSellerPromotion
    } = useAppContext();
    
    // Login State
    const [storeName, setStoreName] = useState('');
    const [password, setPassword] = useState('');

    // Verification State
    const [ktpImage, setKtpImage] = useState<string | null>(null);
    const galleryInputRef = useRef<HTMLInputElement>(null);
    
    // Camera Logic State
    const [isCameraOpen, setIsCameraOpen] = useState(false);
    const [cameraTarget, setCameraTarget] = useState<'KTP' | 'PRODUCT' | null>(null);
    const videoRef = useRef<HTMLVideoElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [cameraStream, setCameraStream] = useState<MediaStream | null>(null);

    // Dashboard Tabs
    const [activeTab, setActiveTab] = useState<'summary' | 'orders' | 'menu' | 'promo'>('summary');
    const [chartTimeFrame, setChartTimeFrame] = useState<'daily' | 'weekly' | 'monthly'>('daily');

    // Product Form State
    const [showProductForm, setShowProductForm] = useState(false);
    const [editingProduct, setEditingProduct] = useState<Product | null>(null);
    const [formName, setFormName] = useState('');
    const [formDesc, setFormDesc] = useState('');
    const [formPrice, setFormPrice] = useState('');
    const [formStock, setFormStock] = useState('');
    const [formCategory, setFormCategory] = useState('Makanan');
    const [formImage, setFormImage] = useState('https://source.unsplash.com/400x300/?food');
    const productGalleryInputRef = useRef<HTMLInputElement>(null);

    // Promo Form State
    const [showPromoForm, setShowPromoForm] = useState(false);
    const [promoTitle, setPromoTitle] = useState('');
    const [promoType, setPromoType] = useState<PromotionType>('PERCENTAGE');
    const [promoValue, setPromoValue] = useState('');
    const [promoDesc, setPromoDesc] = useState('');


    const handleLogin = () => {
        if (!storeName || !password) {
            showNotification('Nama toko dan password harus diisi.');
            return;
        }
        loginSeller();
        showNotification('Login berhasil! Silahkan verifikasi identitas.');
    };

    const handleGalleryUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setKtpImage(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleProductGalleryUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setFormImage(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    // Camera Functions
    const startCamera = async (target: 'KTP' | 'PRODUCT') => {
        setCameraTarget(target);
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ 
                video: { facingMode: 'environment' } 
            });
            setCameraStream(stream);
            setIsCameraOpen(true);
            // Wait for state update and render, then set srcObject
            setTimeout(() => {
                if (videoRef.current) {
                    videoRef.current.srcObject = stream;
                }
            }, 100);
        } catch (err) {
            console.error("Error accessing camera:", err);
            showNotification('Gagal mengakses kamera. Pastikan izin diberikan.');
        }
    };

    const stopCamera = () => {
        if (cameraStream) {
            cameraStream.getTracks().forEach(track => track.stop());
            setCameraStream(null);
        }
        setIsCameraOpen(false);
        setCameraTarget(null); // Reset target
    };

    const takePhoto = () => {
        if (videoRef.current && canvasRef.current) {
            const context = canvasRef.current.getContext('2d');
            if (context) {
                // Set canvas match video dimensions
                canvasRef.current.width = videoRef.current.videoWidth;
                canvasRef.current.height = videoRef.current.videoHeight;
                context.drawImage(videoRef.current, 0, 0, canvasRef.current.width, canvasRef.current.height);
                
                const dataUrl = canvasRef.current.toDataURL('image/jpeg');
                
                if (cameraTarget === 'KTP') {
                    setKtpImage(dataUrl);
                } else if (cameraTarget === 'PRODUCT') {
                    setFormImage(dataUrl);
                }

                stopCamera();
            }
        }
    };

    const handleVerify = () => {
        if (!ktpImage) {
            showNotification('Mohon upload foto KTP terlebih dahulu.');
            return;
        }
        verifySeller();
        showNotification('Akun berhasil diverifikasi! Selamat berjualan.');
    };

    // --- Product Management Logic ---
    const openAddProduct = () => {
        setEditingProduct(null);
        setFormName('');
        setFormDesc('');
        setFormPrice('');
        setFormStock('');
        setFormCategory('Makanan');
        setFormImage('https://source.unsplash.com/400x300/?food'); // Default placeholder
        setShowProductForm(true);
    };

    const openEditProduct = (product: Product) => {
        setEditingProduct(product);
        setFormName(product.name);
        setFormDesc(product.description);
        setFormPrice(product.price.toString());
        setFormStock(product.stock.toString());
        setFormCategory(product.category);
        setFormImage(product.imageUrl);
        setShowProductForm(true);
    };

    const handleSaveProduct = () => {
        if (!formName || !formPrice || !formStock) {
            showNotification('Nama, harga, dan stok wajib diisi.');
            return;
        }

        const productData = {
            name: formName,
            description: formDesc,
            price: parseInt(formPrice),
            stock: parseInt(formStock),
            category: formCategory,
            imageUrl: formImage,
            tags: ['Baru'],
        };

        if (editingProduct) {
            updateSellerProduct(editingProduct.id, productData);
        } else {
            addSellerProduct(productData);
        }
        setShowProductForm(false);
    };

    const handleDeleteProduct = (id: number) => {
        if (window.confirm('Apakah Anda yakin ingin menghapus menu ini?')) {
            deleteSellerProduct(id);
        }
    };

    // --- Promo Management Logic ---
    const handleSavePromo = () => {
        if (!promoTitle) {
            showNotification('Judul promo harus diisi');
            return;
        }

        const value = parseInt(promoValue) || 0;
        
        addSellerPromotion({
            title: promoTitle,
            type: promoType,
            value: value,
            description: promoDesc || (
                promoType === 'PERCENTAGE' ? `Diskon ${value}%` :
                promoType === 'SHIPPING' ? `Potongan ongkir Rp${value}` :
                'Beli 2 Gratis 1'
            )
        });
        
        setShowPromoForm(false);
        setPromoTitle('');
        setPromoType('PERCENTAGE');
        setPromoValue('');
        setPromoDesc('');
    };


    // --- Dashboard Stats Logic ---
    const activeOrders = orders.filter(o => o.status !== 'Selesai');
    const completedOrders = orders.filter(o => o.status === 'Selesai');
    const completedRevenue = completedOrders.reduce((sum, order) => sum + order.total, 0);
    
    const chartData = useMemo(() => {
        if (!isSellerLoggedIn) return [];

        const today = new Date();
        today.setHours(0, 0, 0, 0);

        if (chartTimeFrame === 'daily') {
            const data = Array.from({ length: 7 }, (_, i) => {
                const date = new Date(today);
                date.setDate(today.getDate() - i);
                return { label: date.toLocaleDateString('id-ID', { weekday: 'short' }), value: 0, date };
            }).reverse();
            completedOrders.forEach(order => {
                const orderDate = parseDate(order.date);
                orderDate.setHours(0, 0, 0, 0);
                const dayData = data.find(d => d.date.getTime() === orderDate.getTime());
                if (dayData) dayData.value += order.total;
            });
            return data;
        }
        return []; // Simplified for brevity in other modes
    }, [completedOrders, chartTimeFrame, isSellerLoggedIn]);

    const maxRevenue = Math.max(...chartData.map(d => d.value), 1);

    // --- RENDER ---

    // Global Camera Overlay (Used for both KTP and Product)
    if (isCameraOpen) {
        return (
            <div className="fixed inset-0 bg-black z-[60] flex flex-col justify-between">
                <div className="p-4 flex justify-end">
                    <button onClick={stopCamera} className="text-white bg-gray-800/50 p-2 rounded-full">
                        <XMarkIcon className="w-8 h-8" />
                    </button>
                </div>
                <div className="flex-grow relative bg-black flex items-center justify-center">
                    <video ref={videoRef} autoPlay playsInline className="w-full max-h-full object-contain" />
                    <canvas ref={canvasRef} className="hidden" />
                    <div className="absolute top-4 left-0 right-0 text-center">
                        <span className="bg-black/50 text-white px-3 py-1 rounded-full text-sm">
                            {cameraTarget === 'KTP' ? 'Foto KTP' : 'Foto Menu'}
                        </span>
                    </div>
                </div>
                <div className="p-8 flex justify-center bg-black/50">
                    <button 
                        onClick={takePhoto} 
                        className="w-16 h-16 bg-white rounded-full border-4 border-gray-300 shadow-lg active:scale-90 transition-transform"
                    ></button>
                </div>
            </div>
        );
    }

    // 1. Login View
    if (!isSellerLoggedIn) {
        return (
            <div className="flex flex-col h-full bg-gray-50">
                 <header className="p-4 bg-white shadow-sm">
                    <h1 className="text-xl font-bold text-gray-800 text-center">Jualanku</h1>
                </header>
                <main className="flex-grow flex flex-col justify-center items-center p-6">
                     <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-sm">
                        <h2 className="text-2xl font-bold text-red-600 mb-2 text-center">FOOD MC</h2>
                        <p className="text-center text-gray-600 mb-6 font-semibold">Login Portal Penjual</p>
                        <div className="w-full space-y-4">
                            <input type="text" placeholder="Nama Toko" value={storeName} onChange={(e) => setStoreName(e.target.value)} className="w-full border-2 border-gray-200 p-3 rounded-lg" />
                            <input type="password" placeholder="Password Toko" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full border-2 border-gray-200 p-3 rounded-lg" />
                        </div>
                        <button onClick={handleLogin} className="w-full bg-red-600 text-white font-bold py-3 px-4 rounded-lg shadow-md hover:bg-red-700 mt-6">Masuk</button>
                    </div>
                </main>
                <BottomNav />
            </div>
        );
    }

    // 2. Verification View
    if (!isSellerVerified) {
        return (
             <div className="flex flex-col h-full bg-gray-50">
                <header className="p-4 bg-white shadow-sm flex justify-between items-center">
                    <h1 className="text-xl font-bold text-gray-800">Verifikasi Toko</h1>
                    <button onClick={logoutSeller} className="text-red-600 text-sm font-semibold">Keluar</button>
                </header>
                <main className="flex-grow p-6 overflow-y-auto">
                    
                    <div className="bg-white p-6 rounded-lg shadow-sm text-center">
                        <div className="bg-yellow-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                            <DocumentTextIcon className="w-8 h-8 text-yellow-600" />
                        </div>
                        <h2 className="text-lg font-bold mb-2">Verifikasi Identitas</h2>
                        <p className="text-gray-600 mb-6 text-sm">Mohon unggah foto KTP Anda menggunakan kamera atau galeri.</p>
                        
                        {ktpImage ? (
                            <div className="mb-6 relative">
                                <img src={ktpImage} alt="KTP Preview" className="max-h-48 mx-auto object-contain rounded border border-gray-300" />
                                <button 
                                    onClick={() => setKtpImage(null)}
                                    className="absolute top-0 right-0 transform translate-x-1/2 -translate-y-1/2 bg-red-600 text-white p-1 rounded-full shadow"
                                >
                                    <XMarkIcon className="w-4 h-4" />
                                </button>
                            </div>
                        ) : (
                            <div className="grid grid-cols-2 gap-4 mb-6">
                                <button 
                                    onClick={() => startCamera('KTP')}
                                    className="flex flex-col items-center justify-center p-4 border-2 border-dashed border-red-300 bg-red-50 rounded-xl hover:bg-red-100 transition-colors"
                                >
                                    <CameraIcon className="w-8 h-8 text-red-600 mb-2" />
                                    <span className="text-xs font-bold text-red-700">Ambil Foto (Kamera)</span>
                                </button>
                                
                                <button 
                                    onClick={() => galleryInputRef.current?.click()}
                                    className="flex flex-col items-center justify-center p-4 border-2 border-dashed border-gray-300 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors"
                                >
                                    <PhotoIcon className="w-8 h-8 text-gray-600 mb-2" />
                                    <span className="text-xs font-bold text-gray-700">Upload dari Galeri</span>
                                </button>
                                <input 
                                    type="file" 
                                    ref={galleryInputRef} 
                                    onChange={handleGalleryUpload} 
                                    accept="image/*" 
                                    className="hidden" 
                                />
                            </div>
                        )}

                        <button 
                            onClick={handleVerify}
                            className={`w-full font-bold py-3 px-4 rounded-lg shadow-md transition-colors ${ktpImage ? 'bg-red-600 text-white hover:bg-red-700' : 'bg-gray-300 text-gray-500 cursor-not-allowed'}`}
                            disabled={!ktpImage}
                        >
                            Verifikasi Akun
                        </button>
                    </div>
                </main>
            </div>
        );
    }

    // 3. Product Form Modal
    if (showProductForm) {
        return (
            <div className="flex flex-col h-full bg-white z-50 absolute inset-0">
                <header className="flex items-center p-4 border-b">
                    <button onClick={() => setShowProductForm(false)} className="p-2 -ml-2 mr-4">
                        <ArrowLeftIcon className="w-6 h-6 text-gray-700" />
                    </button>
                    <h1 className="text-xl font-bold text-gray-800">{editingProduct ? 'Edit Menu' : 'Tambah Menu Baru'}</h1>
                </header>
                <main className="flex-grow p-6 overflow-y-auto space-y-4">
                    {/* Image Upload Section */}
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Foto Menu</label>
                        <div className="space-y-3">
                            <div className="relative w-full h-48 bg-gray-100 rounded-lg overflow-hidden border border-gray-200">
                                <img src={formImage} alt="Menu Preview" className="w-full h-full object-cover" />
                            </div>
                            <div className="grid grid-cols-2 gap-3">
                                <button 
                                    onClick={() => startCamera('PRODUCT')}
                                    className="flex items-center justify-center py-2 border border-red-200 bg-red-50 text-red-700 rounded-lg font-semibold text-sm hover:bg-red-100 transition-colors"
                                >
                                    <CameraIcon className="w-5 h-5 mr-2" />
                                    Ambil Foto
                                </button>
                                <button 
                                    onClick={() => productGalleryInputRef.current?.click()}
                                    className="flex items-center justify-center py-2 border border-gray-200 bg-white text-gray-700 rounded-lg font-semibold text-sm hover:bg-gray-50 transition-colors"
                                >
                                    <PhotoIcon className="w-5 h-5 mr-2" />
                                    Upload Galeri
                                </button>
                                <input 
                                    type="file" 
                                    ref={productGalleryInputRef} 
                                    onChange={handleProductGalleryUpload} 
                                    accept="image/*" 
                                    className="hidden" 
                                />
                            </div>
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-1">Nama Menu</label>
                        <input value={formName} onChange={e => setFormName(e.target.value)} className="w-full border p-2 rounded-lg" placeholder="Contoh: Nasi Goreng Spesial" />
                    </div>
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-1">Deskripsi</label>
                        <textarea value={formDesc} onChange={e => setFormDesc(e.target.value)} className="w-full border p-2 rounded-lg" rows={3} placeholder="Jelaskan rasa dan isi menu..." />
                    </div>
                    <div className="flex space-x-4">
                         <div className="w-1/2">
                            <label className="block text-sm font-semibold text-gray-700 mb-1">Harga (Rp)</label>
                            <input type="number" value={formPrice} onChange={e => setFormPrice(e.target.value)} className="w-full border p-2 rounded-lg" placeholder="15000" />
                        </div>
                         <div className="w-1/2">
                            <label className="block text-sm font-semibold text-gray-700 mb-1">Stok</label>
                            <input type="number" value={formStock} onChange={e => setFormStock(e.target.value)} className="w-full border p-2 rounded-lg" placeholder="50" />
                        </div>
                    </div>
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-1">Kategori</label>
                        <select value={formCategory} onChange={e => setFormCategory(e.target.value)} className="w-full border p-2 rounded-lg bg-white">
                            <option value="Makanan">Makanan</option>
                            <option value="Minuman">Minuman</option>
                            <option value="Camilan">Camilan</option>
                        </select>
                    </div>
                    <button onClick={handleSaveProduct} className="w-full bg-red-600 text-white font-bold py-3 rounded-lg mt-6">
                        Simpan Menu
                    </button>
                </main>
            </div>
        );
    }

    // 4. Promo Form Modal
    if (showPromoForm) {
         return (
            <div className="flex flex-col h-full bg-white z-50 absolute inset-0">
                <header className="flex items-center p-4 border-b">
                    <button onClick={() => setShowPromoForm(false)} className="p-2 -ml-2 mr-4">
                        <ArrowLeftIcon className="w-6 h-6 text-gray-700" />
                    </button>
                    <h1 className="text-xl font-bold text-gray-800">Buat Promo Baru</h1>
                </header>
                <main className="flex-grow p-6 overflow-y-auto space-y-4">
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-1">Judul Promo</label>
                        <input value={promoTitle} onChange={e => setPromoTitle(e.target.value)} className="w-full border p-2 rounded-lg" placeholder="Contoh: Diskon Kemerdekaan" />
                    </div>
                    
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-1">Tipe Promo</label>
                        <div className="grid grid-cols-3 gap-2">
                            <button 
                                onClick={() => setPromoType('PERCENTAGE')}
                                className={`p-2 rounded-lg text-xs font-bold border ${promoType === 'PERCENTAGE' ? 'bg-red-50 border-red-500 text-red-600' : 'bg-white border-gray-200 text-gray-600'}`}
                            >
                                Diskon %
                            </button>
                            <button 
                                onClick={() => setPromoType('BUY_X_GET_Y')}
                                className={`p-2 rounded-lg text-xs font-bold border ${promoType === 'BUY_X_GET_Y' ? 'bg-red-50 border-red-500 text-red-600' : 'bg-white border-gray-200 text-gray-600'}`}
                            >
                                Beli 2 Gratis 1
                            </button>
                            <button 
                                onClick={() => setPromoType('SHIPPING')}
                                className={`p-2 rounded-lg text-xs font-bold border ${promoType === 'SHIPPING' ? 'bg-red-50 border-red-500 text-red-600' : 'bg-white border-gray-200 text-gray-600'}`}
                            >
                                Gratis Ongkir
                            </button>
                        </div>
                    </div>

                    {promoType === 'PERCENTAGE' && (
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-1">Persentase Diskon (%)</label>
                            <input type="number" value={promoValue} onChange={e => setPromoValue(e.target.value)} className="w-full border p-2 rounded-lg" placeholder="Contoh: 10" />
                        </div>
                    )}

                    {promoType === 'SHIPPING' && (
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-1">Potongan Ongkir (Rp)</label>
                            <input type="number" value={promoValue} onChange={e => setPromoValue(e.target.value)} className="w-full border p-2 rounded-lg" placeholder="Contoh: 5000" />
                        </div>
                    )}

                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-1">Deskripsi (Opsional)</label>
                        <textarea value={promoDesc} onChange={e => setPromoDesc(e.target.value)} className="w-full border p-2 rounded-lg" rows={2} placeholder="Contoh: Berlaku untuk semua menu" />
                    </div>

                    <button onClick={handleSavePromo} className="w-full bg-red-600 text-white font-bold py-3 rounded-lg mt-6">
                        Terbitkan Promo
                    </button>
                </main>
            </div>
        );
    }

    // 5. Dashboard View
    return (
        <div className="flex flex-col h-full bg-gray-50">
            <header className="bg-white shadow-sm sticky top-0 z-10">
                <div className="p-4 flex justify-between items-center border-b border-gray-100">
                    <h1 className="text-xl font-bold text-gray-800">Dashboard Toko</h1>
                    <button onClick={logoutSeller} className="text-red-600 text-sm font-semibold flex items-center">
                        <LogoutIcon className="w-4 h-4 mr-1"/> Keluar
                    </button>
                </div>
                <div className="flex p-2 space-x-2 overflow-x-auto scrollbar-hide">
                    <button onClick={() => setActiveTab('summary')} className={`px-4 py-2 text-sm font-bold rounded-lg whitespace-nowrap transition-colors ${activeTab === 'summary' ? 'bg-red-50 text-red-600' : 'text-gray-500 hover:bg-gray-100'}`}>Ringkasan</button>
                    <button onClick={() => setActiveTab('orders')} className={`px-4 py-2 text-sm font-bold rounded-lg whitespace-nowrap transition-colors ${activeTab === 'orders' ? 'bg-red-50 text-red-600' : 'text-gray-500 hover:bg-gray-100'}`}>Pesanan</button>
                    <button onClick={() => setActiveTab('menu')} className={`px-4 py-2 text-sm font-bold rounded-lg whitespace-nowrap transition-colors ${activeTab === 'menu' ? 'bg-red-50 text-red-600' : 'text-gray-500 hover:bg-gray-100'}`}>Menu</button>
                    <button onClick={() => setActiveTab('promo')} className={`px-4 py-2 text-sm font-bold rounded-lg whitespace-nowrap transition-colors ${activeTab === 'promo' ? 'bg-red-50 text-red-600' : 'text-gray-500 hover:bg-gray-100'}`}>Promo</button>
                </div>
            </header>
            
            <main className="flex-grow overflow-y-auto p-4">
                
                {/* TAB: SUMMARY */}
                {activeTab === 'summary' && (
                    <div className="space-y-4">
                         <div className="bg-white p-4 rounded-lg shadow-sm">
                            <h2 className="text-gray-600 text-sm mb-1">Total Pendapatan Bersih</h2>
                            <p className="text-2xl font-bold text-gray-800">Rp{(completedRevenue * 0.9).toLocaleString('id-ID')}</p>
                        </div>
                        <div className="bg-white p-4 rounded-lg shadow-sm">
                             <div className="flex justify-between items-center mb-4">
                                <h2 className="font-bold">Grafik Penjualan</h2>
                                <div className="flex space-x-1">
                                     <button onClick={() => setChartTimeFrame('daily')} className={`px-2 py-1 text-xs rounded ${chartTimeFrame === 'daily' ? 'bg-red-600 text-white' : 'bg-gray-200'}`}>Harian</button>
                                </div>
                            </div>
                             <div className="h-40 flex items-end justify-around space-x-2">
                                {chartData.map((item, index) => (
                                     <div key={index} className="flex-1 h-full flex flex-col justify-end items-center group">
                                        <div className="w-full bg-red-400 rounded-t-md" style={{ height: `${(item.value / maxRevenue) * 100}%` }}></div>
                                        <p className="text-[10px] text-gray-500 mt-1">{item.label}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}

                {/* TAB: ORDERS */}
                {activeTab === 'orders' && (
                    <div className="space-y-3">
                        {activeOrders.length > 0 ? activeOrders.map(order => (
                            <div key={order.id} className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
                                <div className="flex justify-between items-start mb-2">
                                    <div>
                                        <p className="font-bold text-lg">#{order.id}</p>
                                        <p className="text-xs text-gray-500">{order.date}</p>
                                    </div>
                                    <span className={`px-2 py-1 text-xs rounded-full font-semibold 
                                        ${order.status === 'Menunggu Konfirmasi' ? 'bg-orange-100 text-orange-800' : 
                                          order.status === 'Sedang Dipersiapkan' ? 'bg-blue-100 text-blue-800' : 
                                          order.status === 'Diantar' ? 'bg-purple-100 text-purple-800' : 'bg-gray-100 text-gray-800'}`}>
                                        {order.status}
                                    </span>
                                </div>
                                <div className="text-sm text-gray-700 my-3 border-l-4 border-gray-200 pl-3">
                                    {order.items.map((item, idx) => (
                                        <p key={idx}>{item.quantity}x {item.product.name} 
                                           {Object.keys(item.options).length > 0 && <span className="text-xs text-gray-500 ml-1">({Object.values(item.options).join(', ')})</span>}
                                        </p>
                                    ))}
                                </div>
                                <div className="flex space-x-2 mt-3">
                                    {order.status === 'Menunggu Konfirmasi' && (
                                        <button onClick={() => updateOrderStatus(order.id, 'Sedang Dipersiapkan')} className="flex-1 bg-red-600 text-white py-2 rounded font-semibold text-sm hover:bg-red-700 transition-colors">Terima & Siapkan</button>
                                    )}
                                    {order.status === 'Sedang Dipersiapkan' && (
                                        <button onClick={() => updateOrderStatus(order.id, 'Diantar')} className="flex-1 bg-blue-600 text-white py-2 rounded font-semibold text-sm hover:bg-blue-700 transition-colors">Panggil Kurir</button>
                                    )}
                                    {order.status === 'Diantar' && (
                                        <button onClick={() => updateOrderStatus(order.id, 'Selesai')} className="flex-1 bg-green-600 text-white py-2 rounded font-semibold text-sm hover:bg-green-700 transition-colors">Selesaikan</button>
                                    )}
                                </div>
                            </div>
                        )) : (
                            <div className="text-center py-10 text-gray-500">Belum ada pesanan aktif.</div>
                        )}
                    </div>
                )}

                {/* TAB: MENU MANAGEMENT */}
                {activeTab === 'menu' && (
                    <div>
                        <button onClick={openAddProduct} className="w-full bg-red-600 text-white font-bold py-3 rounded-lg shadow mb-4 flex justify-center items-center">
                            <span className="text-xl mr-2">+</span> Tambah Menu Baru
                        </button>
                        <div className="space-y-3">
                            {sellerProducts.length > 0 ? (
                                sellerProducts.map(product => (
                                    <div key={product.id} className="bg-white p-3 rounded-lg shadow-sm flex items-center">
                                        <img src={product.imageUrl} alt={product.name} className="w-16 h-16 rounded object-cover bg-gray-200" />
                                        <div className="ml-3 flex-grow">
                                            <h3 className="font-bold text-gray-800">{product.name}</h3>
                                            <div className="text-sm text-gray-600 flex items-center mt-1">
                                                <span className="font-semibold text-red-600 mr-3">Rp{product.price.toLocaleString('id-ID')}</span>
                                                <span className="bg-gray-100 px-2 py-0.5 rounded text-xs">Stok: {product.stock}</span>
                                            </div>
                                        </div>
                                        <div className="flex flex-col space-y-2 ml-2">
                                            <button onClick={() => openEditProduct(product)} className="text-blue-600 text-xs font-bold border border-blue-600 px-2 py-1 rounded hover:bg-blue-50">Edit</button>
                                            <button onClick={() => handleDeleteProduct(product.id)} className="text-red-600 text-xs font-bold border border-red-600 px-2 py-1 rounded hover:bg-red-50">Hapus</button>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <div className="text-center py-10 border-2 border-dashed border-gray-200 rounded-lg">
                                    <p className="text-gray-500 font-semibold">Belum ada menu makanan.</p>
                                    <p className="text-gray-400 text-sm">Upload foto dan tambahkan menu pertamamu!</p>
                                </div>
                            )}
                        </div>
                    </div>
                )}

                {/* TAB: PROMO MANAGEMENT */}
                {activeTab === 'promo' && (
                    <div>
                         <button onClick={() => setShowPromoForm(true)} className="w-full bg-red-600 text-white font-bold py-3 rounded-lg shadow mb-4 flex justify-center items-center">
                            <span className="text-xl mr-2">+</span> Buat Promo Baru
                        </button>
                        <div className="space-y-3">
                            {sellerPromotions.map(promo => (
                                <div key={promo.id} className="bg-white p-4 rounded-lg shadow-sm border-l-4 border-red-500 flex justify-between items-center">
                                    <div>
                                        <h3 className="font-bold text-gray-800">{promo.title}</h3>
                                        <div className="flex items-center mt-1 text-sm text-gray-600">
                                            <span className={`px-2 py-0.5 rounded text-xs font-bold mr-2 ${
                                                promo.type === 'PERCENTAGE' ? 'bg-blue-100 text-blue-600' :
                                                promo.type === 'BUY_X_GET_Y' ? 'bg-purple-100 text-purple-600' :
                                                'bg-green-100 text-green-600'
                                            }`}>
                                                {promo.type === 'PERCENTAGE' ? 'Diskon %' : promo.type === 'BUY_X_GET_Y' ? 'Beli 2 Gratis 1' : 'Gratis Ongkir'}
                                            </span>
                                        </div>
                                        <p className="text-xs text-gray-500 mt-2">{promo.description}</p>
                                    </div>
                                    <button 
                                        onClick={() => {
                                            if(window.confirm('Hapus promo ini?')) deleteSellerPromotion(promo.id)
                                        }} 
                                        className="p-2 text-gray-400 hover:text-red-600"
                                    >
                                        <TrashIcon className="w-5 h-5" />
                                    </button>
                                </div>
                            ))}
                            {sellerPromotions.length === 0 && (
                                <div className="text-center py-8 text-gray-500">
                                    Belum ada promo aktif.
                                </div>
                            )}
                        </div>
                    </div>
                )}

            </main>
            <BottomNav />
        </div>
    );
};

export default MyStoreScreen;
