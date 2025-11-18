
import React, { useEffect } from 'react';
import { useAppContext } from '../context/AppContext';

const SplashScreen: React.FC = () => {
    const { navigate } = useAppContext();

    useEffect(() => {
        const timer = setTimeout(() => {
            navigate('welcome');
        }, 2000);
        return () => clearTimeout(timer);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    return (
        <div className="flex flex-col items-center justify-center h-full bg-white">
            <div className="bg-red-600 p-4 rounded-xl shadow-lg">
                <svg className="w-16 h-16 text-white" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M11,1V7.5C11,8.3 10.3,9 9.5,9S8,8.3 8,7.5V1H6V7.5C6,9.4 7.6,11 9.5,11S13,9.4 13,7.5V1H11M16,1C14.3,1 13,2.3 13,4V15C13,18.9 16.1,22 20,22C23.9,22 27,18.9 27,15V4C27,2.3 25.7,1 24,1H16Z" transform="translate(-4, 0) scale(0.9)"/>
                </svg>
            </div>
            <h1 className="text-4xl font-bold text-red-600 mt-4">
                FOOD <span className="font-light">MC</span>
            </h1>
        </div>
    );
};

export default SplashScreen;