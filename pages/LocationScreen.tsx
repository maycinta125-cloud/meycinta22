import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { ArrowLeftIcon, CrosshairIcon, SearchIcon } from '../components/Icons';

const LocationScreen: React.FC = () => {
    const { goBack, setLocation } = useAppContext();
    const [searchQuery, setSearchQuery] = useState('');

    const allLocations = [
        "Semua Pontianak",
        "Pontianak Kota",
        "Pontianak Tenggara",
        "Pontianak Barat",
        "Pontianak Utara",
        "Pontianak Timur",
    ];

    const filteredLocations = allLocations.filter(loc =>
        loc.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const handleLocationSelect = (loc: string) => {
        setLocation(loc);
        goBack();
    };

    const handleUseCurrentLocation = () => {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                () => {
                    setLocation('Lokasi Terdekat');
                    goBack();
                },
                (error) => {
                    console.error("Error getting location: ", error);
                    alert("Gagal mendapatkan lokasi. Pastikan Anda telah memberikan izin.");
                }
            );
        } else {
            alert("Geolocation tidak didukung oleh browser ini.");
        }
    };

    return (
        <div className="flex flex-col h-full bg-white">
            <header className="flex items-center p-4 border-b">
                <button onClick={goBack} className="p-2 -ml-2 mr-4">
                    <ArrowLeftIcon className="w-6 h-6 text-gray-700" />
                </button>
                <h1 className="text-xl font-bold text-gray-800">Pilih Lokasi</h1>
            </header>
            
            <main className="flex-grow overflow-y-auto bg-gray-50">
                <div className="p-4 bg-white border-b sticky top-0 z-10">
                    <div className="relative">
                        <input
                            type="text"
                            placeholder="Cari area di Pontianak..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full bg-gray-100 border border-gray-200 rounded-lg py-2 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-red-500"
                        />
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <SearchIcon className="w-5 h-5 text-gray-400" />
                        </div>
                    </div>
                </div>

                <div className="p-4">
                    <button 
                        onClick={handleUseCurrentLocation}
                        className="w-full flex items-center bg-white p-4 rounded-lg shadow-sm border border-gray-200 mb-4 text-red-600 font-semibold hover:bg-red-50 transition-colors"
                    >
                        <CrosshairIcon className="w-6 h-6 mr-3" />
                        Gunakan Lokasi Saat Ini
                    </button>
                </div>
                
                <div className="px-4 pb-4">
                    <h2 className="text-md font-semibold text-gray-500 mb-2 px-1">Pilih Area</h2>
                    <div className="bg-white rounded-lg shadow-sm border border-gray-200 divide-y divide-gray-200">
                        {filteredLocations.length > 0 ? (
                            filteredLocations.map(loc => (
                                <button
                                    key={loc}
                                    onClick={() => handleLocationSelect(loc)}
                                    className="w-full text-left p-4 hover:bg-gray-50 transition-colors"
                                >
                                    {loc}
                                </button>
                            ))
                        ) : (
                            <div className="p-4 text-center text-gray-500">
                                <p>Area tidak ditemukan.</p>
                            </div>
                        )}
                    </div>
                </div>
            </main>
        </div>
    );
};

export default LocationScreen;