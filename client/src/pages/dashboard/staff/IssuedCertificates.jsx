import React, { useState, useEffect } from 'react';
import { Search, Filter, ExternalLink, AlertTriangle, CheckCircle, Loader, FileText, Trash2 } from 'lucide-react';
import { certificateAPI } from '../../../services/api';

const IssuedCertificates = () => {
    const [certificates, setCertificates] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState('');

    const fetchCertificates = async () => {
        try {
            setLoading(true);
            const { data } = await certificateAPI.getAll();
            setCertificates(data.certificates || []);
        } catch (error) {
            console.error('Failed to fetch certificates:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCertificates();
    }, []);

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this certificate? This action cannot be undone.')) {
            try {
                await certificateAPI.delete(id);
                setCertificates(certificates.filter(c => c._id !== id));
                alert('Certificate deleted successfully');
            } catch (error) {
                console.error('Failed to delete certificate:', error);
                alert('Failed to delete certificate');
            }
        }
    };

    const handleRevoke = async (id) => {
        const reason = window.prompt('Please enter a reason for revocation:');
        if (reason) {
            try {
                await certificateAPI.revoke(id, reason);
                setCertificates(certificates.map(c => 
                    c._id === id ? { ...c, isRevoked: true } : c
                ));
                alert('Certificate revoked successfully');
            } catch (error) {
                console.error('Failed to revoke certificate:', error);
                alert('Failed to revoke certificate');
            }
        }
    };

    const filteredCertificates = certificates.filter(cert => 
        cert.studentName.toLowerCase().includes(filter.toLowerCase()) ||
        cert.certificateId.toLowerCase().includes(filter.toLowerCase())
    );

    const API_BASE_URL = 'http://localhost:5000'; // Hardcoded for now, or derive from env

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
                        value={filter}
                        onChange={(e) => setFilter(e.target.value)}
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
                {loading ? (
                    <div className="p-12 flex justify-center text-slate-400">
                        <Loader className="animate-spin mr-2" /> Loading certificates...
                    </div>
                ) : filteredCertificates.length === 0 ? (
                    <div className="p-12 text-center text-slate-400">
                        No certificates found.
                    </div>
                ) : (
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
                            {filteredCertificates.map((cert) => (
                                <tr key={cert._id} className="hover:bg-white/5 transition-colors">
                                    <td className="p-6 font-mono text-indigo-400 text-sm">{cert.certificateId.substring(0, 12)}...</td>
                                    <td className="p-6 font-medium">
                                        <div>{cert.studentName}</div>
                                        <div className="text-xs text-slate-500">{cert.rollNumber}</div>
                                    </td>
                                    <td className="p-6 text-slate-300">{cert.course}</td>
                                    <td className="p-6 text-slate-300">{new Date(cert.issueDate).toLocaleDateString()}</td>
                                    <td className="p-6">
                                        <span className={`px-3 py-1 rounded-full text-xs font-medium border flex items-center gap-1 w-fit ${!cert.isRevoked
                                            ? 'bg-green-500/10 text-green-400 border-green-500/20'
                                            : 'bg-red-500/10 text-red-400 border-red-500/20'
                                            }`}>
                                            {!cert.isRevoked ? <CheckCircle size={12} /> : <AlertTriangle size={12} />}
                                            {!cert.isRevoked ? 'Valid' : 'Revoked'}
                                        </span>
                                    </td>
                                    <td className="p-6 text-right">
                                        <div className="flex items-center justify-end gap-2">
                                            <a 
                                                href={`${API_BASE_URL}${cert.certificatePdfUrl}`} 
                                                target="_blank" 
                                                rel="noopener noreferrer"
                                                className="p-2 hover:bg-white/10 rounded-lg transition-colors text-cyan-400" 
                                                title="View PDF"
                                            >
                                                <FileText size={18} />
                                            </a>
                                            {cert.blockchainTxHash && (
                                                <a 
                                                    href={`https://amoy.polygonscan.com/tx/${cert.blockchainTxHash}`} 
                                                    target="_blank" 
                                                    rel="noopener noreferrer"
                                                    className="p-2 hover:bg-white/10 rounded-lg transition-colors text-indigo-400" 
                                                    title="View on Blockchain"
                                                >
                                                    <ExternalLink size={18} />
                                                </a>
                                            )}
                                            <button 
                                                onClick={() => handleDelete(cert._id)}
                                                className="p-2 hover:bg-red-500/10 rounded-lg transition-colors text-red-400" 
                                                title="Delete Certificate"
                                            >
                                                <Trash2 size={18} />
                                            </button>
                                            {!cert.isRevoked && (
                                                <button 
                                                    onClick={() => handleRevoke(cert._id)}
                                                    className="p-2 hover:bg-yellow-500/10 rounded-lg transition-colors text-yellow-400" 
                                                    title="Revoke Certificate"
                                                >
                                                    <AlertTriangle size={18} />
                                                </button>
                                            )}
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>
        </div>
    );
};

export default IssuedCertificates;
