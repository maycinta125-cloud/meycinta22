
import React from 'react';
import { useAppContext } from '../context/AppContext';
import { HomeIcon, ShoppingBagIcon, UserCircleIcon } from './Icons';

const BottomNav: React.FC = () => {
    const { page, navigate } = useAppContext();

    // Fix: Add 'as const' to ensure `item.name` is inferred as a specific literal type
    // instead of a generic `string`. This makes it compatible with the `PageName` type
    // expected by the `navigate` function, resolving the error on line 22.
    const navItems = [
        { name: 'home', label: 'Beranda', icon: HomeIcon },
        { name: 'myStore', label: 'Jualanku', icon: ShoppingBagIcon },
        { name: 'account', label: 'Akun', icon: UserCircleIcon },
    ] as const;

    return (
        <div className="flex justify-around items-center bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 py-2 transition-colors duration-300">
            {navItems.map((item) => {
                const isActive = page.name === item.name;
                return (
                    <button
                        key={item.name}
                        onClick={() => navigate(item.name)}
                        className={`flex flex-col items-center justify-center w-full text-sm transition-colors ${
                            isActive ? 'text-red-600' : 'text-gray-500 dark:text-gray-400'
                        }`}
                    >
                        <item.icon className="w-6 h-6 mb-1" />
                        <span>{item.label}</span>
                    </button>
                );
            })}
        </div>
    );
};

export default BottomNav;