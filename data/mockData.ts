
import type { Product, Restaurant, Category, Review } from '../types';

export const products: Product[] = [
    // Restaurant 1: Sate Khas Senayan
    { 
        id: 1, 
        name: 'Sate Ayam', 
        description: 'Sate ayam dengan bumbu kacang khas.', 
        price: 25000, 
        imageUrl: 'https://source.unsplash.com/400x300/?chicken-satay', 
        restaurantId: 1, 
        tags: ['terdekat', 'terlaris', 'rekomendasi'], 
        category: 'Sate', 
        sold: 250, 
        stock: 100,
        variations: [
            {
                name: 'Porsi',
                required: true,
                options: [
                    { name: 'Biasa (10 Tusuk)', price: 0 },
                    { name: 'Jumbo (15 Tusuk)', price: 12000 }
                ]
            },
            {
                name: 'Jenis Lontong',
                required: false,
                options: [
                    { name: 'Tanpa Lontong', price: 0 },
                    { name: 'Pakai Lontong', price: 5000 },
                    { name: 'Pakai Nasi', price: 6000 }
                ]
            }
        ]
    },
    { id: 2, name: 'Lontong', description: 'Lontong pendamping sate.', price: 5000, imageUrl: 'https://source.unsplash.com/400x300/?lontong', restaurantId: 1, tags: [], category: 'Pelengkap', sold: 400, stock: 50 },
    { 
        id: 3, 
        name: 'Es Teh Manis', 
        description: 'Minuman teh manis dingin.', 
        price: 8000, 
        imageUrl: 'https://source.unsplash.com/400x300/?ice-tea', 
        restaurantId: 1, 
        tags: ['terlaris'], 
        category: 'Minuman', 
        sold: 300, 
        stock: 200,
        variations: [
            {
                name: 'Ukuran',
                required: true,
                options: [
                    { name: 'Regular', price: 0 },
                    { name: 'Large', price: 3000 }
                ]
            },
            {
                name: 'Gula',
                required: true,
                options: [
                    { name: 'Normal', price: 0 },
                    { name: 'Sedikit Gula', price: 0 },
                    { name: 'Tanpa Gula', price: 0 }
                ]
            }
        ] 
    },

    // Restaurant 2: Gudeg Yu Djum
    { 
        id: 5, 
        name: 'Nasi Gudeg Komplit', 
        description: 'Nasi gudeg dengan krecek, ayam, dan telur.', 
        price: 35000, 
        imageUrl: 'https://source.unsplash.com/400x300/?gudeg,yogyakarta-food', 
        restaurantId: 2, 
        tags: ['terdekat', 'terfavorit', 'rekomendasi'], 
        category: 'Nasi', 
        sold: 180, 
        stock: 8, // Low stock example
        variations: [
            {
                name: 'Level Pedas (Sambal Krecek)',
                required: true,
                options: [
                    { name: 'Tidak Pedas', price: 0 },
                    { name: 'Sedang', price: 0 },
                    { name: 'Pedas', price: 0 },
                    { name: 'Pedas Mampus', price: 2000 }
                ]
            },
            {
                name: 'Tambahan',
                required: false,
                options: [
                    { name: 'Kerupuk', price: 2000 },
                    { name: 'Telur Tambahan', price: 5000 }
                ]
            }
        ]
    },
    { id: 6, name: 'Ayam Opor', description: 'Ayam opor bumbu kuning.', price: 20000, imageUrl: 'https://source.unsplash.com/400x300/?opor-ayam', restaurantId: 2, tags: ['terlaris'], category: 'Lauk', sold: 150, stock: 45 },

    // Restaurant 3: Bakmi GM
    { 
        id: 9, 
        name: 'Bakmi Spesial GM', 
        description: 'Bakmi legendaris dengan pangsit rebus.', 
        price: 45000, 
        imageUrl: 'https://source.unsplash.com/400x300/?bakmi,noodle-soup', 
        restaurantId: 3, 
        tags: ['terdekat', 'terlaris', 'terfavorit', 'rekomendasi'], 
        category: 'Bakmi', 
        sold: 350, 
        stock: 0, // Out of stock example
        variations: [
            {
                name: 'Jenis Mie',
                required: true,
                options: [
                    { name: 'Mie Kecil', price: 0 },
                    { name: 'Mie Lebar', price: 0 }
                ]
            }
        ]
    },
    { id: 10, name: 'Pangsit Goreng', description: 'Pangsit goreng renyah isi 5.', price: 22000, imageUrl: 'https://source.unsplash.com/400x300/?fried-wonton', restaurantId: 3, tags: ['terbaru'], category: 'Camilan', sold: 280, stock: 120 },
];

export const reviews: { [key: number]: Review[] } = {
    1: [
        { id: 1, author: 'Budi', rating: 5, comment: 'Satenya mantap, bumbunya pas!' },
        { id: 2, author: 'Siti', rating: 4, comment: 'Enak, tapi tempatnya agak ramai.' },
    ],
    2: [
        { id: 3, author: 'Eko', rating: 5, comment: 'Gudegnya otentik, rasanya juara.' },
        { id: 4, author: 'Wati', rating: 5, comment: 'Wajib coba kalau ke Jogja, eh Pontianak.' },
    ],
    3: [
        { id: 5, author: 'Joko', rating: 5, comment: 'Bakmi favorit sepanjang masa.' },
        { id: 6, author: 'Ani', rating: 4, comment: 'Pangsitnya renyah banget!' },
    ],
};

export const restaurants: Restaurant[] = [
    {
        id: 1,
        name: 'Sate Khas Senayan',
        imageUrl: 'https://source.unsplash.com/400x300/?satay-restaurant',
        distance: 500,
        time: 15,
        rating: 4.8,
        address: 'Jl. Merdeka No. 10, Pontianak',
        hours: '10:00 - 22:00',
        reviews: reviews[1],
        products: products.filter(p => p.restaurantId === 1),
    },
    {
        id: 2,
        name: 'Gudeg Yu Djum',
        imageUrl: 'https://source.unsplash.com/400x300/?javanese-restaurant',
        distance: 800,
        time: 20,
        rating: 4.9,
        address: 'Jl. Sudirman No. 45, Pontianak',
        hours: '08:00 - 20:00',
        reviews: reviews[2],
        products: products.filter(p => p.restaurantId === 2),
    },
    {
        id: 3,
        name: 'Bakmi GM',
        imageUrl: 'https://source.unsplash.com/400x300/?noodle-shop',
        distance: 1200,
        time: 25,
        rating: 4.7,
        address: 'Jl. Pattimura Gg. Mawar No. 1, Pontianak',
        hours: '10:00 - 22:00',
        reviews: reviews[3],
        products: products.filter(p => p.restaurantId === 3),
    },
];

export const categories: Category[] = [
    { id: 1, name: 'Nasi', imageUrl: 'https://source.unsplash.com/100x100/?rice-dish' },
    { id: 2, name: 'Bakmi', imageUrl: 'https://source.unsplash.com/100x100/?noodle' },
    { id: 3, name: 'Sate', imageUrl: 'https://source.unsplash.com/100x100/?satay' },
    { id: 4, name: 'Camilan', imageUrl: 'https://source.unsplash.com/100x100/?snack' },
    { id: 5, name: 'Minuman', imageUrl: 'https://source.unsplash.com/100x100/?drink' },
];
