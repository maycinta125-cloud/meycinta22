
import React from 'react';
import { useAppContext } from '../context/AppContext';

const WelcomeScreen: React.FC = () => {
    const { navigate } = useAppContext();

    return (
        <div className="flex flex-col items-center justify-between h-full bg-white p-8 text-center">
            <div className="flex-grow flex flex-col items-center justify-center">
                <img 
                    src="https://source.unsplash.com/300x300/?food,ordering,illustration,support-local" 
                    alt="Ilustrasi Selamat Datang Dukung UMKM" 
                    className="rounded-lg mb-8 w-full max-w-[300px] aspect-square object-cover" 
                />
                <h1 className="text-2xl font-bold text-gray-800">Selamat Datang di Aplikasi FOOD MC!</h1>
                <p className="text-gray-600 mt-2 px-4">Cepat Cari, Mudah Pesan, Dukung UMKM Lokal</p>
            </div>
            <div className="w-full">
                <button 
                    onClick={() => navigate('register')}
                    className="w-full bg-red-600 text-white font-bold py-3 px-4 rounded-lg shadow-md hover:bg-red-700 transition-colors"
                >
                    Daftar Akun
                </button>
                 <button 
                    onClick={() => navigate('login')}
                    className="w-full text-red-600 font-semibold py-3 px-4 rounded-lg mt-2"
                >
                    Masuk
                </button>
            </div>
        </div>
    );
};

export default WelcomeScreen;
