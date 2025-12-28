import { createContext, useState, useEffect } from 'react';
import api from '../services/api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        checkUserLoggedIn();
    }, []);

    const checkUserLoggedIn = async () => {
        const token = localStorage.getItem('access');
        if (token) {
            await load_user();
        } else {
            setLoading(false);
        }
    };

    const load_user = async () => {
        try {
            const res = await api.get('auth/users/me/');
            setUser(res.data);
        } catch (error) {
            // If 401, token is invalid/expired - just log out silently
            if (error.response && error.response.status === 401) {
                // Silent failure is expected here
            } else {
                console.error("User loading failed", error);
            }
            logout();
        } finally {
            setLoading(false);
        }
    };

    const login = async (data) => {
        localStorage.setItem('access', data.access);
        localStorage.setItem('refresh', data.refresh);
        await load_user();
    };

    const logout = () => {
        localStorage.removeItem('access');
        localStorage.removeItem('refresh');
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, login, logout, loading }}>
            {loading ? (
                <div className="flex items-center justify-center min-h-screen bg-gray-50">
                    <div className="text-navy-900 text-2xl font-serif font-bold animate-pulse">
                        RealEstate<span className="text-gold-500">Hub</span>
                    </div>
                </div>
            ) : (
                children
            )}
        </AuthContext.Provider>
    );
};

export default AuthContext;
