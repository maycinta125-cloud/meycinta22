
import React from 'react';
import { useAppContext } from '../context/AppContext';

const RegisterSuccessScreen: React.FC = () => {
    const { navigate } = useAppContext();

    return (
        <div className="flex flex-col items-center justify-center h-full bg-white p-8 text-center">
            <h1 className="text-3xl font-bold text-red-600 mb-4">FOOD MC</h1>
            <div className="flex-grow flex flex-col items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-20 w-20 text-green-500 mb-4" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <h2 className="text-2xl font-semibold text-gray-800">Pendaftaran Berhasil!</h2>
            </div>
            <button 
                onClick={() => navigate('home')}
                className="w-full bg-red-600 text-white font-bold py-3 px-4 rounded-lg shadow-md hover:bg-red-700 transition-colors"
            >
                Lanjut
            </button>
        </div>
    );
};

export default RegisterSuccessScreen;