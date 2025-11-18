
import React from 'react';
import { useAppContext } from '../context/AppContext';

const LoginScreen: React.FC = () => {
    const { navigate } = useAppContext();

    return (
        <div className="flex flex-col items-center justify-center h-full bg-white p-8">
            <h1 className="text-3xl font-bold text-red-600 mb-4">FOOD MC!</h1>
            <h2 className="text-xl font-semibold text-gray-700 mb-8">Daftar atau Masuk</h2>
            
            <div className="w-full space-y-4">
                <button 
                    className="w-full bg-white border border-gray-300 text-gray-700 font-semibold py-3 px-4 rounded-lg shadow-sm hover:bg-gray-50 transition-colors flex items-center justify-center"
                >
                    <img src="https://www.google.com/favicon.ico" alt="Google" className="w-5 h-5 mr-3"/>
                    Lanjutkan dengan Google
                </button>
                <button 
                    onClick={() => navigate('register')}
                    className="w-full bg-white border border-gray-300 text-gray-700 font-semibold py-3 px-4 rounded-lg shadow-sm hover:bg-gray-50 transition-colors flex items-center justify-center"
                >
                     <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-3" viewBox="0 0 20 20" fill="currentColor">
                        <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                        <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                    </svg>
                    Lanjutkan dengan Email
                </button>
            </div>
        </div>
    );
};

export default LoginScreen;