import React, { useState } from 'react';
import { UserPlus, Save, Loader } from 'lucide-react';
import { studentAPI } from '../../../services/api';
import { useNavigate } from 'react-router-dom';

const NewStudent = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [formData, setFormData] = useState({
        name: '',
        rollNumber: '',
        email: '',
        course: 'B.Tech Computer Science',
        branch: '',
        password: 'Welcome@2024'
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            await studentAPI.create(formData);
            navigate('/dashboard/staff/students');
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to register student. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto">
            <div className="mb-8">
                <h1 className="text-3xl font-bold mb-2">Register New Student</h1>
                <p className="text-slate-400">Create a student account to enable certificate issuance.</p>
            </div>

            {error && (
                <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-sm text-center">
                    {error}
                </div>
            )}

            <form onSubmit={handleSubmit} className="bg-white/5 border border-white/10 rounded-2xl p-8 space-y-6">
                <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-300">Full Name</label>
                        <input 
                            type="text" 
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                            className="w-full bg-slate-900/50 border border-white/10 rounded-lg px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none transition-all" 
                            placeholder="e.g. Jane Smith" 
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-300">Roll Number</label>
                        <input 
                            type="text" 
                            name="rollNumber"
                            value={formData.rollNumber}
                            onChange={handleChange}
                            required
                            className="w-full bg-slate-900/50 border border-white/10 rounded-lg px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none transition-all" 
                            placeholder="e.g. CS2024002" 
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-300">Email Address</label>
                        <input 
                            type="email" 
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            className="w-full bg-slate-900/50 border border-white/10 rounded-lg px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none transition-all" 
                            placeholder="jane@university.edu" 
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-300">Course</label>
                        <select 
                            name="course"
                            value={formData.course}
                            onChange={handleChange}
                            className="w-full bg-slate-900/50 border border-white/10 rounded-lg px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                        >
                            <option>B.Tech Computer Science</option>
                            <option>B.Tech Electronics</option>
                            <option>B.Sc Mathematics</option>
                            <option>MBA</option>
                        </select>
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-300">Branch / Department</label>
                        <input 
                            type="text" 
                            name="branch"
                            value={formData.branch}
                            onChange={handleChange}
                            required
                            className="w-full bg-slate-900/50 border border-white/10 rounded-lg px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none transition-all" 
                            placeholder="e.g. School of Engineering" 
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-300">Temporary Password</label>
                        <input 
                            type="text" 
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            required
                            className="w-full bg-slate-900/50 border border-white/10 rounded-lg px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none transition-all" 
                        />
                    </div>
                </div>

                <div className="pt-4">
                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-indigo-600 hover:bg-indigo-500 disabled:bg-indigo-600/50 text-white font-bold py-4 rounded-xl transition-all flex items-center justify-center gap-2"
                    >
                        {loading ? <Loader className="animate-spin" /> : <UserPlus size={20} />}
                        {loading ? 'Registering...' : 'Create Student Account'}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default NewStudent;
