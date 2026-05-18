import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, ArrowRight, Shield, CheckCircle, Lock } from 'lucide-react';
import AntigravityBackground from '../../components/AntigravityBackground';
import Navbar from '../../components/Navbar';
import { authAPI } from '../../services/api';

const ForgotPassword = () => {
    const [email, setEmail] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [status, setStatus] = useState('idle'); // idle, loading, success, error
    const [message, setMessage] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('loading');
        setMessage('');

        try {
            await authAPI.forgotPassword(email, newPassword);
            setStatus('success');
            setMessage('Your password has been updated successfully!');
        } catch (err) {
            setStatus('error');
            setMessage(err.response?.data?.message || 'Something went wrong. Please try again.');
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
                            <div className="inline-flex p-3 rounded-full bg-indigo-500/10 mb-4">
                                <Shield className="text-indigo-400" size={32} />
                            </div>
                            <h2 className="text-3xl font-bold mb-2">Reset Password</h2>
                            <p className="text-slate-400">Enter your email and new password</p>
                        </div>

                        {status === 'success' ? (
                            <div className="text-center py-8">
                                <div className="inline-flex p-4 rounded-full bg-green-500/10 mb-4">
                                    <CheckCircle className="text-green-400" size={48} />
                                </div>
                                <h3 className="text-xl font-bold mb-2">Success!</h3>
                                <p className="text-slate-400 mb-8">{message}</p>
                                <Link 
                                    to="/login"
                                    className="inline-flex items-center gap-2 text-indigo-400 hover:text-indigo-300 font-medium"
                                >
                                    Login with New Password
                                </Link>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-6">
                                {status === 'error' && (
                                    <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-sm text-center">
                                        {message}
                                    </div>
                                )}

                                <div>
                                    <label className="block text-xs font-medium text-slate-400 uppercase tracking-wider mb-2">Email Address</label>
                                    <div className="relative">
                                        <input
                                            type="email"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            required
                                            className="w-full bg-slate-900/50 border border-white/10 rounded-xl px-4 py-3 pl-11 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                                            placeholder="staff@university.edu"
                                        />
                                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-xs font-medium text-slate-400 uppercase tracking-wider mb-2">New Password</label>
                                    <div className="relative">
                                        <input
                                            type="password"
                                            value={newPassword}
                                            onChange={(e) => setNewPassword(e.target.value)}
                                            required
                                            className="w-full bg-slate-900/50 border border-white/10 rounded-xl px-4 py-3 pl-11 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                                            placeholder="••••••••"
                                        />
                                        <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                                    </div>
                                </div>

                                <button
                                    type="submit"
                                    disabled={status === 'loading'}
                                    className="w-full py-4 rounded-xl font-bold text-white bg-gradient-to-r from-indigo-600 to-purple-600 shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 transition-all hover:-translate-y-1 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {status === 'loading' ? 'Updating...' : 'Reset Password'}
                                    {status !== 'loading' && <ArrowRight size={18} />}
                                </button>

                                <div className="text-center">
                                    <Link to="/login" className="text-slate-500 hover:text-white text-sm transition-colors">
                                        Back to Login
                                    </Link>
                                </div>
                            </form>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ForgotPassword;
