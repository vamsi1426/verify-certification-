import React, { useState } from 'react';
import { Upload, FileCheck, Loader2 } from 'lucide-react';

const IssueCertificate = () => {
    const [loading, setLoading] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setLoading(true);
        // Mock API call
        setTimeout(() => setLoading(false), 2000);
    };

    return (
        <div className="max-w-4xl mx-auto">
            <div className="mb-8">
                <h1 className="text-3xl font-bold mb-2">Issue New Certificate</h1>
                <p className="text-slate-400">Fill in the details to issue a blockchain-anchored certificate.</p>
            </div>

            <form onSubmit={handleSubmit} className="bg-white/5 border border-white/10 rounded-2xl p-8 space-y-6">
                <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-300">Student Name</label>
                        <input type="text" className="w-full bg-slate-900/50 border border-white/10 rounded-lg px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none transition-all" placeholder="e.g. John Doe" />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-300">Roll Number</label>
                        <input type="text" className="w-full bg-slate-900/50 border border-white/10 rounded-lg px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none transition-all" placeholder="e.g. CS2024001" />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-300">Course</label>
                        <select className="w-full bg-slate-900/50 border border-white/10 rounded-lg px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none transition-all">
                            <option>B.Tech Computer Science</option>
                            <option>B.Tech Mechanical</option>
                            <option>MBA</option>
                        </select>
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-300">Graduation Date</label>
                        <input type="date" className="w-full bg-slate-900/50 border border-white/10 rounded-lg px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none transition-all" />
                    </div>
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-300">Certificate File (PDF)</label>
                    <div className="border-2 border-dashed border-white/10 rounded-xl p-8 text-center hover:border-indigo-500/50 transition-colors cursor-pointer bg-slate-900/20">
                        <Upload className="mx-auto text-slate-500 mb-4" size={32} />
                        <p className="text-slate-300 font-medium">Click to upload certificate PDF</p>
                        <p className="text-sm text-slate-500 mt-1">Max file size 5MB</p>
                    </div>
                </div>

                <div className="pt-4">
                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-indigo-600 hover:bg-indigo-500 disabled:bg-indigo-600/50 text-white font-bold py-4 rounded-xl transition-all flex items-center justify-center gap-2"
                    >
                        {loading ? <Loader2 className="animate-spin" /> : <FileCheck />}
                        Issue Certificate
                    </button>
                </div>
            </form>
        </div>
    );
};

export default IssueCertificate;
