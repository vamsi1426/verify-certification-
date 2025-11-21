import React from 'react';
import { Search, Filter, MoreVertical, ExternalLink, AlertTriangle, CheckCircle } from 'lucide-react';

const IssuedCertificates = () => {
    const certificates = [
        { id: 'CERT-12345', student: 'Alex Johnson', course: 'B.Tech CS', date: '2024-05-20', status: 'Valid', hash: '0x7f...3a2b' },
        { id: 'CERT-98765', student: 'Sarah Williams', course: 'B.Tech CS', date: '2024-05-19', status: 'Valid', hash: '0x8a...9c4d' },
        { id: 'CERT-REV-01', student: 'John Doe', course: 'MBA', date: '2023-12-10', status: 'Revoked', hash: '0x1b...2d3e' },
    ];

    return (
        <div>
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-3xl font-bold mb-2">Issued Certificates</h1>
                    <p className="text-slate-400">Track and manage all blockchain-anchored certificates.</p>
                </div>
            </div>

            {/* Filters */}
            <div className="flex gap-4 mb-6">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={20} />
                    <input
                        type="text"
                        placeholder="Search by Certificate ID or Student Name..."
                        className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                    />
                </div>
                <button className="bg-white/5 border border-white/10 px-4 rounded-xl flex items-center gap-2 hover:bg-white/10 transition-colors">
                    <Filter size={20} />
                    Status
                </button>
            </div>

            {/* Table */}
            <div className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-white/5 text-slate-400 text-xs uppercase tracking-wider">
                        <tr>
                            <th className="p-6 font-medium">Certificate ID</th>
                            <th className="p-6 font-medium">Student</th>
                            <th className="p-6 font-medium">Course</th>
                            <th className="p-6 font-medium">Issue Date</th>
                            <th className="p-6 font-medium">Status</th>
                            <th className="p-6 font-medium text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                        {certificates.map((cert) => (
                            <tr key={cert.id} className="hover:bg-white/5 transition-colors">
                                <td className="p-6 font-mono text-indigo-400">{cert.id}</td>
                                <td className="p-6 font-medium">{cert.student}</td>
                                <td className="p-6 text-slate-300">{cert.course}</td>
                                <td className="p-6 text-slate-300">{cert.date}</td>
                                <td className="p-6">
                                    <span className={`px-3 py-1 rounded-full text-xs font-medium border flex items-center gap-1 w-fit ${cert.status === 'Valid'
                                        ? 'bg-green-500/10 text-green-400 border-green-500/20'
                                        : 'bg-red-500/10 text-red-400 border-red-500/20'
                                        }`}>
                                        {cert.status === 'Valid' ? <CheckCircle size={12} /> : <AlertTriangle size={12} />}
                                        {cert.status}
                                    </span>
                                </td>
                                <td className="p-6 text-right">
                                    <div className="flex items-center justify-end gap-2">
                                        <button className="p-2 hover:bg-white/10 rounded-lg transition-colors text-indigo-400" title="View on Blockchain">
                                            <ExternalLink size={18} />
                                        </button>
                                        <button className="p-2 hover:bg-white/10 rounded-lg transition-colors text-slate-400 hover:text-white">
                                            <MoreVertical size={18} />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default IssuedCertificates;
