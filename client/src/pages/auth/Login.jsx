import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Lock, Shield, ArrowRight, GraduationCap } from 'lucide-react';
import AntigravityBackground from '../../components/AntigravityBackground';
import Navbar from '../../components/Navbar';

const Login = () => {
    const [userType, setUserType] = useState('staff'); // 'staff' or 'student'
    const navigate = useNavigate();

    const handleLogin = (e) => {
        e.preventDefault();
        // Mock login logic
        if (userType === 'staff') {
            navigate('/dashboard/staff');
        } else {
            navigate('/dashboard/student');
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
                                onClick={() => setUserType('staff')}
                                className={`flex-1 py-2.5 rounded-lg text-sm font-medium transition-all flex items-center justify-center gap-2 ${userType === 'staff'
                                    ? 'bg-indigo-600 text-white shadow-lg'
                                    : 'text-slate-400 hover:text-white'
                                    }`}
                            >
                                <Shield size={16} />
                                Staff / Admin
                            </button>
                            <button
                                onClick={() => setUserType('student')}
                                className={`flex-1 py-2.5 rounded-lg text-sm font-medium transition-all flex items-center justify-center gap-2 ${userType === 'student'
                                    ? 'bg-cyan-600 text-white shadow-lg'
                                    : 'text-slate-400 hover:text-white'
                                    }`}
                            >
                                <GraduationCap size={16} />
                                Student
                            </button>
                        </div>

                        <form onSubmit={handleLogin} className="space-y-6">
                            {userType === 'staff' ? (
                                <div>
                                    <label className="block text-xs font-medium text-slate-400 uppercase tracking-wider mb-2">Staff ID</label>
                                    <div className="relative">
                                        <input
                                            type="text"
                                            className="w-full bg-slate-900/50 border border-white/10 rounded-xl px-4 py-3 pl-11 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                                            placeholder="Enter your Staff ID"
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
                                            className="w-full bg-slate-900/50 border border-white/10 rounded-xl px-4 py-3 pl-11 focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-all"
                                            placeholder="Enter your Roll Number"
                                        />
                                        <GraduationCap className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                                    </div>
                                </div>
                            )}

                            <div>
                                <label className="block text-xs font-medium text-slate-400 uppercase tracking-wider mb-2">Password</label>
                                <div className="relative">
                                    <input
                                        type="password"
                                        className={`w-full bg-slate-900/50 border border-white/10 rounded-xl px-4 py-3 pl-11 focus:outline-none focus:ring-2 transition-all ${userType === 'staff' ? 'focus:ring-indigo-500' : 'focus:ring-cyan-500'}`}
                                        placeholder="••••••••"
                                    />
                                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                                </div>
                            </div>

                            <button
                                type="submit"
                                className={`w-full py-4 rounded-xl font-bold text-white shadow-lg transition-all hover:-translate-y-1 flex items-center justify-center gap-2 ${userType === 'staff'
                                    ? 'bg-gradient-to-r from-indigo-600 to-purple-600 hover:shadow-indigo-500/25'
                                    : 'bg-gradient-to-r from-cyan-600 to-blue-600 hover:shadow-cyan-500/25'
                                    }`}
                            >
                                Login to Dashboard
                                <ArrowRight size={18} />
                            </button>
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
