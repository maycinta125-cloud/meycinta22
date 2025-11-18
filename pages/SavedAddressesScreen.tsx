import React from 'react';
import { useAppContext } from '../context/AppContext';
import { ArrowLeftIcon, MapPinIcon } from '../components/Icons';

const SavedAddressesScreen: React.FC = () => {
    const { goBack, navigate, addresses } = useAppContext();

    return (
        <div className="flex flex-col h-full bg-gray-50">
            <header className="flex items-center p-4 bg-white border-b">
                <button onClick={goBack} className="p-2 -ml-2 mr-4">
                    <ArrowLeftIcon className="w-6 h-6 text-gray-700" />
                </button>
                <h1 className="text-xl font-bold text-gray-800">Alamat Tersimpan</h1>
            </header>
            <main className="flex-grow overflow-y-auto p-4 space-y-4">
                {addresses.map(address => (
                    <div key={address.id} className="bg-white p-4 rounded-lg shadow-sm flex items-start space-x-4">
                        <MapPinIcon className="w-6 h-6 text-red-500 mt-1 flex-shrink-0" />
                        <div>
                            <p className="font-bold">{address.label}</p>
                            <p className="text-gray-700">{address.address}</p>
                            {address.details && <p className="text-sm text-gray-500">Catatan: {address.details}</p>}
                        </div>
                    </div>
                ))}
            </main>
            <footer className="p-4 bg-white border-t">
                 <button onClick={() => navigate('addAddress')} className="w-full bg-red-600 text-white font-bold py-3 rounded-lg shadow-md hover:bg-red-700">
                    + Tambah Alamat Baru
                </button>
            </footer>
        </div>
    );
};
export default SavedAddressesScreen;