import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Lock, Shield, ArrowRight, Wallet } from 'lucide-react';
import AntigravityBackground from '../../components/AntigravityBackground';
import Navbar from '../../components/Navbar';

const Signup = () => {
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
                            <h2 className="text-3xl font-bold mb-2">Staff Registration</h2>
                            <p className="text-slate-400">Create an account to manage certificates</p>
                        </div>

                        <form className="space-y-5">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-medium text-slate-400 uppercase tracking-wider mb-2">First Name</label>
                                    <input
                                        type="text"
                                        className="w-full bg-slate-900/50 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                                        placeholder="John"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-medium text-slate-400 uppercase tracking-wider mb-2">Last Name</label>
                                    <input
                                        type="text"
                                        className="w-full bg-slate-900/50 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                                        placeholder="Doe"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-xs font-medium text-slate-400 uppercase tracking-wider mb-2">Official Email</label>
                                <div className="relative">
                                    <input
                                        type="email"
                                        className="w-full bg-slate-900/50 border border-white/10 rounded-xl px-4 py-3 pl-11 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                                        placeholder="staff@university.edu"
                                    />
                                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                                </div>
                            </div>

                            <div>
                                <label className="block text-xs font-medium text-slate-400 uppercase tracking-wider mb-2">Password</label>
                                <div className="relative">
                                    <input
                                        type="password"
                                        className="w-full bg-slate-900/50 border border-white/10 rounded-xl px-4 py-3 pl-11 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                                        placeholder="Create a strong password"
                                    />
                                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                                </div>
                            </div>

                            <button
                                type="button"
                                className="w-full py-4 rounded-xl font-bold text-white bg-gradient-to-r from-indigo-600 to-purple-600 shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 transition-all hover:-translate-y-1 flex items-center justify-center gap-2"
                            >
                                Create Account
                                <ArrowRight size={18} />
                            </button>

                            <div className="relative flex py-2 items-center">
                                <div className="flex-grow border-t border-white/10"></div>
                                <span className="flex-shrink-0 mx-4 text-slate-500 text-xs uppercase">Or continue with</span>
                                <div className="flex-grow border-t border-white/10"></div>
                            </div>

                            <button
                                type="button"
                                className="w-full py-3 rounded-xl font-medium text-white bg-white/5 border border-white/10 hover:bg-white/10 transition-all flex items-center justify-center gap-2"
                            >
                                <Wallet size={18} className="text-orange-400" />
                                Connect MetaMask
                            </button>
                        </form>

                        <div className="mt-8 text-center">
                            <p className="text-slate-500 text-sm">
                                Already have an account?{' '}
                                <Link to="/login" className="text-indigo-400 hover:text-indigo-300 font-medium">
                                    Sign In
                                </Link>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Signup;
