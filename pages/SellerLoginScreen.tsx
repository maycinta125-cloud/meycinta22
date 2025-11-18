
import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { ArrowLeftIcon } from '../components/Icons';

const SellerLoginScreen: React.FC = () => {
    const { navigate, goBack, showNotification, loginSeller } = useAppContext();
    const [storeName, setStoreName] = useState('');
    const [password, setPassword] = useState('');

    const handleLogin = () => {
        if (!storeName || !password) {
            showNotification('Nama toko dan password harus diisi.');
            return;
        }
        // Simulate successful login
        loginSeller();
        showNotification('Login sebagai penjual berhasil!');
        navigate('myStore');
    };

    const inputClass = "w-full border-2 border-gray-200 focus:border-red-500 bg-gray-50 p-3 rounded-lg outline-none transition-colors";

    return (
        <div className="flex flex-col h-full bg-gray-50">
            <header className="flex items-center p-4 bg-white border-b">
                <button onClick={goBack} className="p-2 -ml-2 mr-4">
                    <ArrowLeftIcon className="w-6 h-6 text-gray-700" />
                </button>
                <h1 className="text-xl font-bold text-gray-800">Masuk Sebagai Penjual</h1>
            </header>
            <main className="flex-grow flex flex-col justify-center items-center p-6">
                <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-sm">
                    <h2 className="text-2xl font-bold text-red-600 mb-2 text-center">FOOD MC</h2>
                    <p className="text-center text-gray-600 mb-6 font-semibold">Portal Penjual</p>
                    
                    <div className="w-full space-y-4">
                        <div>
                            <input 
                                type="text"
                                placeholder="Nama Toko"
                                value={storeName}
                                onChange={(e) => setStoreName(e.target.value)}
                                className={inputClass}
                            />
                        </div>
                        <div>
                            <input 
                                type="password"
                                placeholder="Password Toko"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className={inputClass}
                            />
                        </div>
                    </div>
                    <button 
                        onClick={handleLogin}
                        className="w-full bg-red-600 text-white font-bold py-3 px-4 rounded-lg shadow-md hover:bg-red-700 transition-colors mt-6"
                    >
                        Masuk
                    </button>
                    <div className="text-center mt-4">
                        <a href="#" className="text-sm text-red-600 hover:underline">Lupa kata sandi?</a>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default SellerLoginScreen;
