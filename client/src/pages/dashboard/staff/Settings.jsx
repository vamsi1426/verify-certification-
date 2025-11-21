import React from 'react';
import { User, Lock, Bell, Shield } from 'lucide-react';

const Settings = () => {
    return (
        <div className="max-w-4xl mx-auto">
            <div className="mb-8">
                <h1 className="text-3xl font-bold mb-2">Settings</h1>
                <p className="text-slate-400">Manage your account and system preferences.</p>
            </div>

            <div className="space-y-6">
                {/* Profile Section */}
                <div className="bg-white/5 border border-white/10 rounded-2xl p-8">
                    <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                        <User className="text-indigo-400" />
                        Profile Information
                    </h2>
                    <div className="grid grid-cols-2 gap-6">
                        <div>
                            <label className="block text-xs font-medium text-slate-400 uppercase tracking-wider mb-2">Staff Name</label>
                            <input type="text" defaultValue="Admin Staff" className="w-full bg-slate-900/50 border border-white/10 rounded-lg px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none transition-all" />
                        </div>
                        <div>
                            <label className="block text-xs font-medium text-slate-400 uppercase tracking-wider mb-2">Email</label>
                            <input type="email" defaultValue="admin@university.edu" className="w-full bg-slate-900/50 border border-white/10 rounded-lg px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none transition-all" />
                        </div>
                    </div>
                </div>

                {/* Security Section */}
                <div className="bg-white/5 border border-white/10 rounded-2xl p-8">
                    <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                        <Lock className="text-indigo-400" />
                        Security
                    </h2>
                    <div className="space-y-4">
                        <button className="w-full flex items-center justify-between p-4 bg-slate-900/50 rounded-xl border border-white/5 hover:border-indigo-500/50 transition-all group">
                            <span className="font-medium">Change Password</span>
                            <span className="text-xs text-slate-500 group-hover:text-indigo-400">Update</span>
                        </button>
                        <button className="w-full flex items-center justify-between p-4 bg-slate-900/50 rounded-xl border border-white/5 hover:border-indigo-500/50 transition-all group">
                            <span className="font-medium">Two-Factor Authentication</span>
                            <span className="text-xs text-green-400">Enabled</span>
                        </button>
                    </div>
                </div>

                {/* System Section */}
                <div className="bg-white/5 border border-white/10 rounded-2xl p-8">
                    <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                        <Shield className="text-indigo-400" />
                        System
                    </h2>
                    <div className="flex items-center justify-between p-4 bg-slate-900/50 rounded-xl border border-white/5">
                        <div>
                            <p className="font-medium">Smart Contract Connection</p>
                            <p className="text-xs text-slate-500">Polygon Amoy Testnet</p>
                        </div>
                        <div className="flex items-center gap-2 text-green-400 text-sm font-bold">
                            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                            Connected
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Settings;
