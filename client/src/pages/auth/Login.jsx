import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Lock, Shield, ArrowRight, GraduationCap } from 'lucide-react';
import AntigravityBackground from '../../components/AntigravityBackground';
import Navbar from '../../components/Navbar';

import { authAPI } from '../../services/api';

const Login = () => {
    const [userType, setUserType] = useState('staff'); // 'staff' or 'student'
    const [formData, setFormData] = useState({
        email: '',
        password: '',
        rollNumber: ''
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        setError('');
    };

    const handleLogin = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            // Prepare payload based on user type
            const payload = userType === 'staff' 
                ? { email: formData.email, password: formData.password }
                : { rollNumber: formData.rollNumber, password: formData.password };

            const { data } = await authAPI.login(payload);
            
            // Store token and user info
            localStorage.setItem('token', data.token);
            localStorage.setItem('user', JSON.stringify(data));

            // Redirect based on role
            if (data.role === 'staff') {
                navigate('/dashboard/staff');
            } else {
                navigate('/dashboard/student');
            }
        } catch (err) {
            setError(err.response?.data?.message || 'Login failed. Please check your credentials.');
        } finally {
            setLoading(false);
        }
    };

    const handleWalletLogin = async () => {
        if (typeof window.ethereum === 'undefined') {
            setError('MetaMask is not installed.');
            return;
        }

        let walletAddress = '';

        try {
            setLoading(true);
            const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
            
            if (!accounts || accounts.length === 0) {
                setError('Please unlock your MetaMask wallet.');
                return;
            }

            walletAddress = accounts[0];
            const { data } = await authAPI.loginWallet(walletAddress);

            // Store token and user info
            localStorage.setItem('token', data.token);
            localStorage.setItem('user', JSON.stringify(data));

            // Redirect based on role
            if (data.role === 'staff') {
                navigate('/dashboard/staff');
            } else {
                navigate('/dashboard/student');
            }
        } catch (err) {
            console.error(err);
            if (err.response?.status === 401) {
                setError(`Wallet connected (${walletAddress.slice(0, 6)}...), but not registered. Please Sign Up first.`);
            } else if (err.code === 4001) {
                setError('Connection rejected by user.');
            } else {
                setError(err.response?.data?.message || 'Wallet login failed.');
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen text-white font-inter relative overflow-hidden">
            <AntigravityBackground />
            <Navbar />

            <div className="relative z-10 pt-32 px-6 pb-20 flex items-center justify-center min-h-screen">
                <div className="w-full max-w-md">
                    <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl">
                        <div className="text-center mb-8">
                            <h2 className="text-3xl font-bold mb-2">Welcome Back</h2>
                            <p className="text-slate-400">Sign in to access your dashboard</p>
                        </div>

                        {/* User Type Toggle */}
                        <div className="flex bg-slate-900/50 p-1 rounded-xl mb-8">
                            <button
                                onClick={() => { setUserType('staff'); setError(''); }}
                                className={`flex-1 py-2.5 rounded-lg text-sm font-medium transition-all flex items-center justify-center gap-2 ${userType === 'staff'
                                    ? 'bg-indigo-600 text-white shadow-lg'
                                    : 'text-slate-400 hover:text-white'
                                    }`}
                            >
                                <Shield size={16} />
                                Staff / Admin
                            </button>
                            <button
                                onClick={() => { setUserType('student'); setError(''); }}
                                className={`flex-1 py-2.5 rounded-lg text-sm font-medium transition-all flex items-center justify-center gap-2 ${userType === 'student'
                                    ? 'bg-cyan-600 text-white shadow-lg'
                                    : 'text-slate-400 hover:text-white'
                                    }`}
                            >
                                <GraduationCap size={16} />
                                Student
                            </button>
                        </div>

                        {error && (
                            <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-sm text-center">
                                {error}
                            </div>
                        )}

                        <form onSubmit={handleLogin} className="space-y-6">
                            {userType === 'staff' ? (
                                <div>
                                    <label className="block text-xs font-medium text-slate-400 uppercase tracking-wider mb-2">Email Address</label>
                                    <div className="relative">
                                        <input
                                            type="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            required
                                            className="w-full bg-slate-900/50 border border-white/10 rounded-xl px-4 py-3 pl-11 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                                            placeholder="admin@verifycert.com"
                                        />
                                        <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                                    </div>
                                </div>
                            ) : (
                                <div>
                                    <label className="block text-xs font-medium text-slate-400 uppercase tracking-wider mb-2">Roll Number</label>
                                    <div className="relative">
                                        <input
                                            type="text"
                                            name="rollNumber"
                                            value={formData.rollNumber}
                                            onChange={handleChange}
                                            required
                                            className="w-full bg-slate-900/50 border border-white/10 rounded-xl px-4 py-3 pl-11 focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-all"
                                            placeholder="21CS001"
                                        />
                                        <GraduationCap className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                                    </div>
                                </div>
                            )}

                            <div>
                                <div className="flex justify-between items-center mb-2">
                                    <label className="block text-xs font-medium text-slate-400 uppercase tracking-wider">Password</label>
                                    <Link to="/forgot-password" className="text-xs text-indigo-400 hover:text-indigo-300">
                                        Forgot Password?
                                    </Link>
                                </div>
                                <div className="relative">
                                    <input
                                        type="password"
                                        name="password"
                                        value={formData.password}
                                        onChange={handleChange}
                                        required
                                        className={`w-full bg-slate-900/50 border border-white/10 rounded-xl px-4 py-3 pl-11 focus:outline-none focus:ring-2 transition-all ${userType === 'staff' ? 'focus:ring-indigo-500' : 'focus:ring-cyan-500'}`}
                                        placeholder="••••••••"
                                    />
                                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                                </div>
                            </div>

                            <button
                                type="submit"
                                disabled={loading}
                                className={`w-full py-4 rounded-xl font-bold text-white shadow-lg transition-all hover:-translate-y-1 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed ${userType === 'staff'
                                    ? 'bg-gradient-to-r from-indigo-600 to-purple-600 hover:shadow-indigo-500/25'
                                    : 'bg-gradient-to-r from-cyan-600 to-blue-600 hover:shadow-cyan-500/25'
                                    }`}
                            >
                                {loading ? 'Signing in...' : 'Login to Dashboard'}
                                {!loading && <ArrowRight size={18} />}
                            </button>

                            {userType === 'staff' && (
                                <>
                                    <div className="relative flex py-2 items-center">
                                        <div className="flex-grow border-t border-white/10"></div>
                                        <span className="flex-shrink-0 mx-4 text-slate-500 text-xs uppercase">Or login with</span>
                                        <div className="flex-grow border-t border-white/10"></div>
                                    </div>

                                    <button
                                        type="button"
                                        onClick={handleWalletLogin}
                                        className="w-full py-3 rounded-xl font-medium text-white bg-white/5 border border-white/10 hover:bg-white/10 transition-all flex items-center justify-center gap-2"
                                    >
                                        <span className="text-xl">🦊</span>
                                        Login with MetaMask
                                    </button>
                                </>
                            )}
                        </form>

                        <div className="mt-8 text-center">
                            <p className="text-slate-500 text-sm">
                                Don't have an account?{' '}
                                {userType === 'staff' ? (
                                    <Link to="/signup" className="text-indigo-400 hover:text-indigo-300 font-medium">
                                        Apply for Staff Access
                                    </Link>
                                ) : (
                                    <span className="text-slate-600">Contact your administration</span>
                                )}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;
