import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

const Register = () => {
    const [formData, setFormData] = useState({ username: '', email: '', password: '', is_seller: false });
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.post('auth/users/', formData);
            alert("Registration successful! Please login.");
            navigate('/login');
        } catch (error) {
            console.error(error);
            if (error.response && error.response.data) {
                // Formatting errors to a single string for simple alert
                const errorData = error.response.data;
                const errorMessages = Object.keys(errorData).map(key => {
                    const messages = Array.isArray(errorData[key]) ? errorData[key].join(' ') : errorData[key];
                    return `${key}: ${messages}`;
                }).join('\n');
                alert(`Registration failed:\n${errorMessages}`);
            } else {
                alert('Registration failed. Please check your connection.');
            }
        }
    };

    return (
        <div className="pt-24 min-h-screen flex items-center justify-center bg-gray-100">
            <div className="bg-white p-8 rounded-xl shadow-2xl w-full max-w-md">
                <h2 className="text-3xl font-bold mb-6 text-center text-indigo-700">Create Account</h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="block text-gray-700 mb-2">Username</label>
                        <input className="w-full border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            type="text"
                            value={formData.username}
                            onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                        />
                    </div>
                    <div>
                        <label className="block text-gray-700 mb-2">Email</label>
                        <input className="w-full border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            type="email"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        />
                    </div>
                    <div>
                        <label className="block text-gray-700 mb-2">Password</label>
                        <input className="w-full border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            type="password"
                            value={formData.password}
                            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                        />
                    </div>
                    <div className="flex items-center">
                        <input type="checkbox" id="seller"
                            checked={formData.is_seller}
                            onChange={(e) => setFormData({ ...formData, is_seller: e.target.checked })}
                            className="w-5 h-5 text-indigo-600 rounded"
                        />
                        <label htmlFor="seller" className="ml-2 text-gray-700">I want to sell properties</label>
                    </div>
                    <button className="w-full bg-indigo-600 text-white p-3 rounded-lg font-bold hover:bg-indigo-700 transition">
                        Sign Up
                    </button>
                    <p className="text-center text-gray-600">
                        Already have an account? <a href="/login" className="text-indigo-600 hover:underline">Login</a>
                    </p>
                </form>
            </div>
        </div>
    );
};

export default Register;
