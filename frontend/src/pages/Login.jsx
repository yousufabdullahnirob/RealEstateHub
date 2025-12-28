import { useState, useContext, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Float, Stars, Text3D, Center } from '@react-three/drei';
import AuthContext from '../context/AuthContext';
import api from '../services/api';

const RotatingShape = () => {
    const meshRef = useRef();
    useFrame((state, delta) => {
        meshRef.current.rotation.x += delta * 0.5;
        meshRef.current.rotation.y += delta * 0.2;
    });

    return (
        <Float speed={2} rotationIntensity={1.5} floatIntensity={1.5}>
            <mesh ref={meshRef}>
                <icosahedronGeometry args={[2.5, 0]} />
                <meshStandardMaterial color="#6366f1" wireframe />
            </mesh>
        </Float>
    );
};

const LoginScene = () => {
    return (
        <Canvas>
            <ambientLight intensity={0.5} />
            <pointLight position={[10, 10, 10]} />
            <RotatingShape />
            <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade />
            <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.5} />
        </Canvas>
    );
};

const Login = () => {
    const [formData, setFormData] = useState({ username: '', password: '' });
    const { login } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await api.post('auth/jwt/create/', {
                username: formData.username,
                password: formData.password
            });
            login(res.data);
            navigate('/');
        } catch (error) {
            console.error(error);
            if (error.response && error.response.data) {
                const errorData = error.response.data;
                const errorMessages = Object.keys(errorData).map(key => {
                    const messages = Array.isArray(errorData[key]) ? errorData[key].join(' ') : errorData[key];
                    return `${key}: ${messages}`;
                }).join('\n');
                alert(`Login failed:\n${errorMessages}`);
            } else {
                alert('Login failed. Please check your connection.');
            }
        }
    };

    return (
        <div className="relative min-h-screen flex items-center justify-center bg-slate-900 overflow-hidden">
            {/* 3D Background */}
            <div className="absolute inset-0 z-0">
                <LoginScene />
            </div>

            {/* Login Form */}
            <div className="relative z-10 bg-white/10 backdrop-blur-lg border border-white/20 p-8 rounded-2xl shadow-2xl w-full max-w-md mx-4">
                <h2 className="text-4xl font-bold mb-8 text-center text-white drop-shadow-md">Welcome Back</h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="block text-gray-200 mb-2 font-medium">Username</label>
                        <input className="w-full bg-white/20 border border-white/10 p-3 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white/30 transition"
                            type="text"
                            placeholder="Enter username"
                            value={formData.username}
                            onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                        />
                    </div>
                    <div>
                        <label className="block text-gray-200 mb-2 font-medium">Password</label>
                        <input className="w-full bg-white/20 border border-white/10 p-3 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white/30 transition"
                            type="password"
                            placeholder="Enter password"
                            value={formData.password}
                            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                        />
                    </div>
                    <button className="w-full bg-indigo-600 hover:bg-indigo-500 text-white p-3 rounded-lg font-bold transition shadow-lg transform hover:scale-105">
                        Log In
                    </button>
                    <p className="text-center text-gray-300">
                        Don't have an account? <a href="/register" className="text-indigo-400 hover:text-indigo-300 hover:underline font-semibold">Sign up</a>
                    </p>
                </form>
            </div>
        </div>
    );
};

export default Login;
