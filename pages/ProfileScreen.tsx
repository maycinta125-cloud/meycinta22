import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { ArrowLeftIcon } from '../components/Icons';

const ProfileScreen: React.FC = () => {
    const { goBack, user, updateUser, showNotification } = useAppContext();
    const [name, setName] = useState(user.name);
    const [email, setEmail] = useState(user.email);
    const [phone, setPhone] = useState(user.phone);

    const handleSave = () => {
        updateUser({ name, email, phone });
        showNotification('Profil berhasil diperbarui!');
        goBack();
    };

    const inputClass = "w-full border-2 border-gray-200 focus:border-red-500 bg-gray-50 p-3 rounded-lg outline-none transition-colors";
    const labelClass = "text-sm font-semibold text-gray-600 mb-1";

    return (
        <div className="flex flex-col h-full bg-gray-50">
            <header className="flex items-center p-4 bg-white border-b">
                <button onClick={goBack} className="p-2 -ml-2 mr-4">
                    <ArrowLeftIcon className="w-6 h-6 text-gray-700" />
                </button>
                <h1 className="text-xl font-bold text-gray-800">Profil Saya</h1>
            </header>
            <main className="flex-grow overflow-y-auto p-4">
                <div className="bg-white p-6 rounded-lg shadow-sm space-y-4">
                    <div>
                        <label className={labelClass}>Nama Lengkap</label>
                        <input 
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className={inputClass}
                        />
                    </div>
                    <div>
                        <label className={labelClass}>Alamat E-mail</label>
                        <input 
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className={inputClass}
                        />
                    </div>
                    <div>
                        <label className={labelClass}>Nomor Telepon</label>
                        <input 
                            type="tel"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            className={inputClass}
                        />
                    </div>
                </div>
            </main>
            <footer className="p-4 bg-white border-t">
                 <button onClick={handleSave} className="w-full bg-red-600 text-white font-bold py-3 rounded-lg shadow-md hover:bg-red-700">
                    Simpan Perubahan
                </button>
            </footer>
        </div>
    );
};
export default ProfileScreen;