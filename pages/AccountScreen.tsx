
import React from 'react';
import BottomNav from '../components/BottomNav';
import { useAppContext } from '../context/AppContext';
import { ChevronRightIcon, UserCircleIcon, MapPinIcon, ShieldCheckIcon, DocumentTextIcon, LogoutIcon, ShoppingBagIcon, MoonIcon, SunIcon } from '../components/Icons';

const AccountScreen: React.FC = () => {
    const { navigate, user, theme, toggleTheme } = useAppContext();

    const menuItems = [
        { label: 'Profil Saya', icon: UserCircleIcon, page: 'profile' as const },
        { label: 'Alamat Tersimpan', icon: MapPinIcon, page: 'savedAddresses' as const },
        { label: 'Riwayat Pesanan', icon: DocumentTextIcon, page: 'orderHistory' as const },
        { label: 'Keamanan', icon: ShieldCheckIcon, page: 'security' as const },
    ];

    // Generate a user code from the last 4 digits of the phone number
    const userCode = user.phone && user.phone.length >= 4
        ? `ID Pengguna: FM-${user.phone.slice(-4)}`
        : 'Lengkapi nomor telepon Anda';

    return (
        <div className="flex flex-col h-full bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
            <header className="p-4 bg-white dark:bg-gray-800 shadow-sm">
                <h1 className="text-xl font-bold text-gray-800 dark:text-white text-center">Akun Saya</h1>
            </header>
            <main className="flex-grow overflow-y-auto p-4 space-y-4">
                <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-sm flex items-center space-x-4 transition-colors">
                    <div className="w-16 h-16 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center">
                        <UserCircleIcon className="w-10 h-10 text-gray-500 dark:text-gray-400" />
                    </div>
                    <div>
                        <p className="font-bold text-lg text-gray-800 dark:text-white">{user.name || 'Pengguna Baru'}</p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">{userCode}</p>
                    </div>
                </div>

                 {/* Theme Toggle */}
                 <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-4 flex items-center justify-between transition-colors">
                    <div className="flex items-center">
                        {theme === 'dark' ? (
                            <MoonIcon className="w-6 h-6 text-purple-500 mr-4" />
                        ) : (
                            <SunIcon className="w-6 h-6 text-orange-500 mr-4" />
                        )}
                        <span className="font-semibold text-gray-800 dark:text-white">
                            {theme === 'dark' ? 'Mode Gelap' : 'Mode Terang'}
                        </span>
                    </div>
                    <button 
                        onClick={toggleTheme}
                        className={`relative inline-flex items-center h-6 rounded-full w-11 transition-colors duration-300 focus:outline-none ${theme === 'dark' ? 'bg-purple-600' : 'bg-gray-300'}`}
                    >
                        <span className={`inline-block w-4 h-4 transform bg-white rounded-full transition-transform duration-300 ${theme === 'dark' ? 'translate-x-6' : 'translate-x-1'}`} />
                    </button>
                </div>

                <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm divide-y divide-gray-100 dark:divide-gray-700 transition-colors">
                    {menuItems.map(item => (
                        <button key={item.label} onClick={() => navigate(item.page)} className="w-full flex items-center justify-between text-left p-4 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                           <div className="flex items-center">
                                <item.icon className="w-6 h-6 text-gray-600 dark:text-gray-400 mr-4" />
                                <span className="font-semibold text-gray-800 dark:text-gray-200">{item.label}</span>
                           </div>
                           <ChevronRightIcon className="w-5 h-5 text-gray-400" />
                        </button>
                    ))}
                </div>

                <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm transition-colors">
                    <button onClick={() => navigate('sellerLogin')} className="w-full flex items-center text-left p-4 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                        <ShoppingBagIcon className="w-6 h-6 mr-4 text-blue-600 dark:text-blue-400" />
                        <div className="flex-grow">
                            <span className="font-semibold text-gray-800 dark:text-gray-200">Masuk Sebagai Penjual</span>
                            <p className="text-xs text-gray-500 dark:text-gray-400">Kelola toko dan pesanan Anda</p>
                        </div>
                        <ChevronRightIcon className="w-5 h-5 text-gray-400" />
                    </button>
                </div>
                
                 <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm transition-colors">
                    <button onClick={() => navigate('welcome')} className="w-full flex items-center text-left p-4 text-red-600 hover:bg-red-50 dark:hover:bg-gray-700 transition-colors">
                        <LogoutIcon className="w-6 h-6 mr-4" />
                        <span className="font-semibold">Keluar</span>
                    </button>
                </div>
            </main>
            <BottomNav />
        </div>
    );
};

export default AccountScreen;