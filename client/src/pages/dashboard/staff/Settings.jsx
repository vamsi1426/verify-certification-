import React, { useState, useEffect } from 'react';
import { User, Lock, Shield, Save, Trash2, AlertTriangle, X } from 'lucide-react';
import { authAPI } from '../../../services/api';
import { useNavigate } from 'react-router-dom';

const Settings = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        department: '',
        walletAddress: ''
    });
    const [deleteModal, setDeleteModal] = useState(false);

    useEffect(() => {
        fetchUserData();
    }, []);

    const fetchUserData = async () => {
        try {
            const { data } = await authAPI.getCurrentUser();
            setFormData({
                name: data.name || '',
                email: data.email || '',
                department: data.department || '',
                walletAddress: data.walletAddress || ''
            });
        } catch (error) {
            console.error('Failed to fetch user data:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleUpdate = async (e) => {
        e.preventDefault();
        setSaving(true);
        try {
            const { data } = await authAPI.updateProfile(formData);
            // Update local storage
            const user = JSON.parse(localStorage.getItem('user'));
            localStorage.setItem('user', JSON.stringify({ ...user, ...data }));
            alert('Profile updated successfully!');
        } catch (error) {
            console.error('Failed to update profile:', error);
            alert('Failed to update profile.');
        } finally {
            setSaving(false);
        }
    };

    const handleDeleteAccount = async () => {
        try {
            await authAPI.deleteAccount();
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            navigate('/login');
        } catch (error) {
            console.error('Failed to delete account:', error);
            alert('Failed to delete account.');
        }
    };

    if (loading) return <div className="text-center py-20 text-slate-400">Loading settings...</div>;

    return (
        <div className="max-w-4xl mx-auto">
            <div className="mb-8">
                <h1 className="text-3xl font-bold mb-2">Settings</h1>
                <p className="text-slate-400">Manage your account and system preferences.</p>
            </div>

            <form onSubmit={handleUpdate} className="space-y-6">
                {/* Profile Section */}
                <div className="bg-white/5 border border-white/10 rounded-2xl p-8">
                    <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                        <User className="text-indigo-400" />
                        Profile Information
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-xs font-medium text-slate-400 uppercase tracking-wider mb-2">Staff Name</label>
                            <input 
                                type="text" 
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                className="w-full bg-slate-900/50 border border-white/10 rounded-lg px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none transition-all" 
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-medium text-slate-400 uppercase tracking-wider mb-2">Email</label>
                            <input 
                                type="email" 
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                className="w-full bg-slate-900/50 border border-white/10 rounded-lg px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none transition-all" 
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-medium text-slate-400 uppercase tracking-wider mb-2">Department</label>
                            <input 
                                type="text" 
                                name="department"
                                value={formData.department}
                                onChange={handleChange}
                                className="w-full bg-slate-900/50 border border-white/10 rounded-lg px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none transition-all" 
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-medium text-slate-400 uppercase tracking-wider mb-2">Wallet Address</label>
                            <input 
                                type="text" 
                                name="walletAddress"
                                value={formData.walletAddress}
                                onChange={handleChange}
                                placeholder="0x..."
                                className="w-full bg-slate-900/50 border border-white/10 rounded-lg px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none transition-all font-mono text-sm" 
                            />
                        </div>
                    </div>
                    <div className="mt-6 flex justify-end">
                        <button 
                            type="submit" 
                            disabled={saving}
                            className="flex items-center gap-2 px-6 py-2 bg-indigo-600 hover:bg-indigo-500 rounded-xl font-bold transition-all disabled:opacity-50"
                        >
                            <Save size={18} />
                            {saving ? 'Saving...' : 'Save Changes'}
                        </button>
                    </div>
                </div>

                {/* System Section */}
                <div className="bg-white/5 border border-white/10 rounded-2xl p-8">
                    <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                        <Shield className="text-indigo-400" />
                        System Status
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

                {/* Danger Zone */}
                <div className="bg-red-500/5 border border-red-500/20 rounded-2xl p-8">
                    <h2 className="text-xl font-bold mb-2 text-red-400 flex items-center gap-2">
                        <AlertTriangle size={24} />
                        Danger Zone
                    </h2>
                    <p className="text-slate-400 mb-6">Permanently delete your account and all associated data. This action cannot be undone.</p>
                    
                    <button 
                        type="button"
                        onClick={() => setDeleteModal(true)}
                        className="flex items-center gap-2 px-6 py-3 bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 text-red-400 rounded-xl font-bold transition-all"
                    >
                        <Trash2 size={18} />
                        Delete Account
                    </button>
                </div>
            </form>

            {/* Delete Confirmation Modal */}
            {deleteModal && (
                <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                    <div className="bg-slate-900 border border-white/10 rounded-2xl p-8 max-w-md w-full relative">
                        <button 
                            onClick={() => setDeleteModal(false)}
                            className="absolute top-4 right-4 text-slate-400 hover:text-white"
                        >
                            <X size={24} />
                        </button>
                        
                        <div className="w-16 h-16 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                            <AlertTriangle className="text-red-500" size={32} />
                        </div>

                        <h3 className="text-xl font-bold mb-2 text-center">Delete Your Account?</h3>
                        <p className="text-center text-slate-400 mb-8">
                            Are you sure you want to delete your account? You will lose access to the dashboard immediately.
                        </p>

                        <div className="grid grid-cols-2 gap-4">
                            <button 
                                onClick={() => setDeleteModal(false)}
                                className="bg-white/5 hover:bg-white/10 border border-white/10 text-white font-bold py-3 rounded-xl transition-all"
                            >
                                Cancel
                            </button>
                            <button 
                                onClick={handleDeleteAccount}
                                className="bg-red-600 hover:bg-red-500 text-white font-bold py-3 rounded-xl transition-all"
                            >
                                Yes, Delete
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Settings;
