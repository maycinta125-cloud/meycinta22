import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { ArrowLeftIcon } from '../components/Icons';

const SecurityScreen: React.FC = () => {
    const { goBack, showNotification, pin, setPin, isPinEnabled, togglePinEnabled } = useAppContext();
    
    // State for password change
    const [oldPassword, setOldPassword] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');

    // State for PIN setup
    const [pinValue, setPinValue] = useState('');
    const [confirmPinValue, setConfirmPinValue] = useState('');
    const [pinError, setPinError] = useState('');

    const handleChangePassword = () => {
        if (!oldPassword || !newPassword || !confirmPassword) {
            showNotification('Semua kolom kata sandi wajib diisi!');
            return;
        }
        if (newPassword !== confirmPassword) {
            showNotification('Kata sandi baru tidak cocok!');
            return;
        }
        // In a real app, you would have an API call here.
        showNotification('Kata sandi berhasil diubah!');
        setOldPassword('');
        setNewPassword('');
        setConfirmPassword('');
    };

    const handleSetPin = () => {
        setPinError('');
        if (!pinValue || pinValue.length !== 6 || !/^\d{6}$/.test(pinValue)) {
            setPinError('PIN harus terdiri dari 6 angka.');
            return;
        }
        if (pinValue !== confirmPinValue) {
            setPinError('PIN dan konfirmasi PIN tidak cocok.');
            return;
        }
        setPin(pinValue);
        showNotification('PIN keamanan berhasil diatur!');
        setPinValue('');
        setConfirmPinValue('');
    };

    const inputClass = "w-full border-2 border-gray-200 focus:border-red-500 bg-gray-50 p-3 rounded-lg outline-none transition-colors";
    const labelClass = "text-sm font-semibold text-gray-600 mb-1";

    return (
        <div className="flex flex-col h-full bg-gray-50">
            <header className="flex items-center p-4 bg-white border-b">
                <button onClick={goBack} className="p-2 -ml-2 mr-4">
                    <ArrowLeftIcon className="w-6 h-6 text-gray-700" />
                </button>
                <h1 className="text-xl font-bold text-gray-800">Keamanan</h1>
            </header>
            <main className="flex-grow overflow-y-auto p-4 space-y-6">
                {/* Change Password Section */}
                <div className="bg-white p-6 rounded-lg shadow-sm">
                    <h2 className="text-lg font-bold mb-4">Ubah Kata Sandi</h2>
                    <div className="space-y-4">
                        <div>
                            <label className={labelClass}>Kata Sandi Lama</label>
                            <input 
                                type="password"
                                value={oldPassword}
                                onChange={(e) => setOldPassword(e.target.value)}
                                className={inputClass}
                            />
                        </div>
                        <div>
                            <label className={labelClass}>Kata Sandi Baru</label>
                            <input 
                                type="password"
                                value={newPassword}
                                onChange={(e) => setNewPassword(e.target.value)}
                                className={inputClass}
                            />
                        </div>
                        <div>
                            <label className={labelClass}>Konfirmasi Kata Sandi Baru</label>
                            <input 
                                type="password"
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                className={inputClass}
                            />
                        </div>
                        <button onClick={handleChangePassword} className="w-full bg-red-600 text-white font-bold py-3 rounded-lg shadow-md hover:bg-red-700">
                            Ubah Kata Sandi
                        </button>
                    </div>
                </div>

                {/* PIN Security Section */}
                <div className="bg-white p-6 rounded-lg shadow-sm">
                     <h2 className="text-lg font-bold mb-4">PIN Keamanan</h2>
                     <div className="space-y-4">
                        <div className="flex justify-between items-center">
                            <label className={labelClass} htmlFor="pin-toggle">Kunci Aplikasi dengan PIN</label>
                            <button
                                id="pin-toggle"
                                onClick={togglePinEnabled}
                                disabled={!pin}
                                className={`relative inline-flex items-center h-6 rounded-full w-11 transition-colors duration-300 focus:outline-none ${!pin ? 'cursor-not-allowed' : ''}`}
                                aria-checked={isPinEnabled}
                            >
                                <span className={`absolute inset-0 rounded-full ${isPinEnabled ? 'bg-red-500' : 'bg-gray-300'}`}></span>
                                <span className={`inline-block w-4 h-4 transform bg-white rounded-full transition-transform duration-300 ${isPinEnabled ? 'translate-x-6' : 'translate-x-1'}`} />
                            </button>
                        </div>
                        <p className="text-xs text-gray-500 -mt-2">
                            {pin ? 'PIN sudah diatur. Anda bisa mengaktifkan/menonaktifkan kunci.' : 'Atur PIN terlebih dahulu untuk mengaktifkan fitur ini.'}
                        </p>
                        
                        <div>
                            <label className={labelClass}>Atur PIN Baru (6 digit)</label>
                            <input 
                                type="password"
                                maxLength={6}
                                value={pinValue}
                                onChange={(e) => setPinValue(e.target.value.replace(/\D/g, ''))}
                                placeholder="******"
                                className={inputClass}
                            />
                        </div>
                         <div>
                            <label className={labelClass}>Konfirmasi PIN Baru</label>
                            <input 
                                type="password"
                                maxLength={6}
                                value={confirmPinValue}
                                onChange={(e) => setConfirmPinValue(e.target.value.replace(/\D/g, ''))}
                                placeholder="******"
                                className={inputClass}
                            />
                        </div>
                        {pinError && <p className="text-red-500 text-xs">{pinError}</p>}
                        <button onClick={handleSetPin} className="w-full bg-gray-700 text-white font-bold py-3 rounded-lg shadow-md hover:bg-gray-800">
                           {pin ? 'Ubah PIN' : 'Simpan PIN'}
                        </button>
                     </div>
                </div>
            </main>
        </div>
    );
};
export default SecurityScreen;