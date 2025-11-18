
import React, { useEffect } from 'react';
import { useAppContext } from '../context/AppContext';

const OrderSuccessScreen: React.FC = () => {
    const { navigate } = useAppContext();

    useEffect(() => {
        const timer = setTimeout(() => {
            navigate('home');
        }, 3000);
        return () => clearTimeout(timer);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    return (
        <div className="flex flex-col items-center justify-center h-full bg-white p-8 text-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-24 w-24 text-green-500 mb-6" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <h1 className="text-3xl font-bold text-gray-800">Pesanan Anda Berhasil!</h1>
            <p className="text-gray-600 mt-2">Terima kasih telah memesan. Kurir kami sedang dalam perjalanan.</p>
        </div>
    );
};

export default OrderSuccessScreen;
