import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { ArrowLeftIcon } from '../components/Icons';

const AddAddressScreen: React.FC = () => {
    const { goBack, addAddress, showNotification } = useAppContext();
    const [label, setLabel] = useState('');
    const [address, setAddress] = useState('');
    const [details, setDetails] = useState('');

    const handleSave = () => {
        if (!label || !address) {
            showNotification('Label dan alamat wajib diisi!');
            return;
        }
        addAddress({ label, address, details });
        showNotification('Alamat baru berhasil disimpan!');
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
                <h1 className="text-xl font-bold text-gray-800">Tambah Alamat Baru</h1>
            </header>
            <main className="flex-grow overflow-y-auto p-4">
                <div className="bg-white p-6 rounded-lg shadow-sm space-y-4">
                    <div>
                        <label className={labelClass}>Label Alamat (Contoh: Rumah, Kantor)</label>
                        <input 
                            type="text"
                            placeholder="Rumah"
                            value={label}
                            onChange={(e) => setLabel(e.target.value)}
                            className={inputClass}
                        />
                    </div>
                     <div>
                        <label className={labelClass}>Alamat Lengkap</label>
                        <textarea
                            placeholder="Jl. Gajah Mada No. 123..."
                            value={address}
                            onChange={(e) => setAddress(e.target.value)}
                            className={`${inputClass} h-24`}
                        />
                    </div>
                    <div>
                        <label className={labelClass}>Detail/Catatan (Opsional)</label>
                        <input 
                            type="text"
                            placeholder="Pagar warna hitam"
                            value={details}
                            onChange={(e) => setDetails(e.target.value)}
                            className={inputClass}
                        />
                    </div>
                </div>
            </main>
            <footer className="p-4 bg-white border-t">
                 <button onClick={handleSave} className="w-full bg-red-600 text-white font-bold py-3 rounded-lg shadow-md hover:bg-red-700">
                    Simpan Alamat
                </button>
            </footer>
        </div>
    );
};
export default AddAddressScreen;