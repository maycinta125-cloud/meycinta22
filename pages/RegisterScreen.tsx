
import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';

const RegisterScreen: React.FC = () => {
    const { navigate, goBack } = useAppContext();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [errors, setErrors] = useState({ email: '', password: '', confirmPassword: '' });

    const validate = () => {
        const newErrors = { email: '', password: '', confirmPassword: '' };
        let isValid = true;

        if (!email) {
            newErrors.email = 'Email tidak boleh kosong.';
            isValid = false;
        } else if (!email.includes('@')) {
            newErrors.email = 'Format email tidak valid, harus menyertakan @.';
            isValid = false;
        }

        const username = email.split('@')[0];

        if (!password) {
            newErrors.password = 'Password tidak boleh kosong.';
            isValid = false;
        } else if (password.length < 6) {
            newErrors.password = 'Password minimal harus 6 karakter.';
            isValid = false;
        } else if (username && password.toLowerCase().includes(username.toLowerCase())) {
            newErrors.password = 'Password tidak boleh mengandung bagian dari email Anda.';
            isValid = false;
        }


        if (!confirmPassword) {
            newErrors.confirmPassword = 'Konfirmasi password tidak boleh kosong.';
            isValid = false;
        } else if (password !== confirmPassword) {
            newErrors.confirmPassword = 'Password dan konfirmasi password tidak cocok.';
            isValid = false;
        }

        setErrors(newErrors);
        return isValid;
    };


    const handleRegister = () => {
        if (validate()) {
            navigate('registerSuccess');
        }
    };
    
    const getInputClass = (field: keyof typeof errors) => {
        return `w-full border-2 p-3 rounded-lg outline-none transition-colors bg-gray-50 ${
            errors[field] 
                ? 'border-red-500 focus:border-red-500' 
                : 'border-gray-300 focus:border-red-500'
        }`;
    };


    return (
        <div 
            className="flex flex-col h-full bg-cover bg-center"
            style={{ backgroundImage: "url('https://source.unsplash.com/random/400x800/?food,meal,restaurant')" }}
        >
            <div className="flex flex-col h-full bg-black/50 p-6">
                <div className="flex items-center mb-8 z-10">
                    <button onClick={goBack} className="p-2 -ml-2 bg-white/80 rounded-full">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-800" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                        </svg>
                    </button>
                    <h1 className="text-xl font-bold text-white mx-auto">Daftar dengan Email</h1>
                </div>
                <div className="flex-grow flex flex-col justify-center items-center">
                    <div className="bg-white/95 backdrop-blur-sm p-8 rounded-2xl shadow-xl w-full max-w-sm">
                        <h2 className="text-2xl font-bold text-red-600 mb-6 text-center">FOOD MC</h2>
                        
                        <div className="w-full space-y-4">
                            <div>
                                <input 
                                    type="email"
                                    placeholder="Masukkan E-mail"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className={getInputClass('email')}
                                    aria-invalid={!!errors.email}
                                    aria-describedby="email-error"
                                />
                                {errors.email && <p id="email-error" className="text-red-600 text-xs mt-1">{errors.email}</p>}
                            </div>
                             <div>
                                <input 
                                    type="password"
                                    placeholder="Masukkan Password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className={getInputClass('password')}
                                    aria-invalid={!!errors.password}
                                    aria-describedby="password-error"
                                />
                                 {errors.password && <p id="password-error" className="text-red-500 text-xs mt-1">{errors.password}</p>}
                            </div>
                            <div>
                                <input 
                                    type="password"
                                    placeholder="Konfirmasi Password"
                                    value={confirmPassword}
                                    onChange={(e) => setConfirmPassword(e.target.value)}
                                    className={getInputClass('confirmPassword')}
                                    aria-invalid={!!errors.confirmPassword}
                                    aria-describedby="confirm-password-error"
                                />
                                {errors.confirmPassword && <p id="confirm-password-error" className="text-red-500 text-xs mt-1">{errors.confirmPassword}</p>}
                            </div>
                        </div>
                        <button 
                            onClick={handleRegister}
                            className="w-full bg-red-600 text-white font-bold py-3 px-4 rounded-lg shadow-md hover:bg-red-700 transition-colors mt-6"
                        >
                            Lanjut
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default RegisterScreen;