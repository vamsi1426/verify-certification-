import React from 'react';
import { UserPlus, Save } from 'lucide-react';

const NewStudent = () => {
    return (
        <div className="max-w-4xl mx-auto">
            <div className="mb-8">
                <h1 className="text-3xl font-bold mb-2">Register New Student</h1>
                <p className="text-slate-400">Create a student account to enable certificate issuance.</p>
            </div>

            <form className="bg-white/5 border border-white/10 rounded-2xl p-8 space-y-6">
                <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-300">Full Name</label>
                        <input type="text" className="w-full bg-slate-900/50 border border-white/10 rounded-lg px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none transition-all" placeholder="e.g. Jane Smith" />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-300">Roll Number</label>
                        <input type="text" className="w-full bg-slate-900/50 border border-white/10 rounded-lg px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none transition-all" placeholder="e.g. CS2024002" />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-300">Email Address</label>
                        <input type="email" className="w-full bg-slate-900/50 border border-white/10 rounded-lg px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none transition-all" placeholder="jane@university.edu" />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-300">Course</label>
                        <select className="w-full bg-slate-900/50 border border-white/10 rounded-lg px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none transition-all">
                            <option>B.Tech Computer Science</option>
                            <option>B.Tech Electronics</option>
                            <option>B.Sc Mathematics</option>
                            <option>MBA</option>
                        </select>
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-300">Branch / Department</label>
                        <input type="text" className="w-full bg-slate-900/50 border border-white/10 rounded-lg px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none transition-all" placeholder="e.g. School of Engineering" />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-300">Temporary Password</label>
                        <input type="text" className="w-full bg-slate-900/50 border border-white/10 rounded-lg px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none transition-all" defaultValue="Welcome@2024" />
                    </div>
                </div>

                <div className="pt-4">
                    <button
                        type="button"
                        className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-4 rounded-xl transition-all flex items-center justify-center gap-2"
                    >
                        <UserPlus size={20} />
                        Create Student Account
                    </button>
                </div>
            </form>
        </div>
    );
};

export default NewStudent;
