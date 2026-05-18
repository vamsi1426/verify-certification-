import React, { useState, useEffect } from 'react';
import { Download, Share2, ExternalLink, CheckCircle, Loader, QrCode, X } from 'lucide-react';
import { certificateAPI } from '../../../services/api';

const StudentDashboard = () => {
    const [certificates, setCertificates] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedCert, setSelectedCert] = useState(null);

    useEffect(() => {
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
            const parsedUser = JSON.parse(storedUser);
            fetchCertificates(parsedUser.id || parsedUser._id);
        } else {
            setLoading(false);
        }
    }, []);

    const fetchCertificates = async (studentId) => {
        try {
            const { data } = await certificateAPI.getByStudent(studentId);
            setCertificates(data.certificates || []);
        } catch (error) {
            console.error('Failed to fetch certificates:', error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center h-96">
                <Loader className="animate-spin text-indigo-500" size={48} />
            </div>
        );
    }

    return (
        <div>
            <div className="mb-8">
                <h1 className="text-3xl font-bold mb-2">My Certificates</h1>
                <p className="text-slate-400">View and manage your earned academic credentials.</p>
            </div>

            {certificates.length === 0 ? (
                <div className="text-center text-slate-400 py-12 bg-white/5 rounded-2xl border border-white/10">
                    No certificates found.
                </div>
            ) : (
                <div className="grid md:grid-cols-2 gap-6">
                    {certificates.map((cert) => (
                        <div key={cert._id} className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:bg-white/10 transition-all group">
                            {/* Certificate Preview Header */}
                            <div className="h-32 bg-gradient-to-r from-indigo-900/50 to-purple-900/50 relative p-6 flex flex-col justify-between">
                                <div className="flex justify-between items-start">
                                    <div className="bg-white/10 backdrop-blur-md px-3 py-1 rounded-full text-xs font-medium text-white border border-white/20">
                                        {cert.certificateId}
                                    </div>
                                    <CheckCircle className="text-green-400" />
                                </div>
                                <h3 className="font-bold text-xl text-white leading-tight">{cert.course}</h3>
                            </div>

                            {/* Details */}
                            <div className="p-6">
                                <div className="space-y-4 mb-6">
                                    <div>
                                        <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">Issued By</p>
                                        <p className="font-medium text-slate-200">{cert.issuerName || 'University Administration'}</p>
                                    </div>
                                    <div className="flex justify-between">
                                        <div>
                                            <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">Issue Date</p>
                                            <p className="font-medium text-slate-200">{new Date(cert.issueDate).toLocaleDateString()}</p>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">Grade</p>
                                            <p className="font-medium text-green-400">{cert.grade || 'N/A'}</p>
                                        </div>
                                    </div>
                                </div>

                                {/* Actions */}
                                <div className="grid grid-cols-2 gap-3">
                                    <a 
                                        href={`http://localhost:5000${cert.certificatePdfUrl}`} 
                                        target="_blank" 
                                        rel="noopener noreferrer"
                                        className="flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white py-2.5 rounded-xl font-medium transition-colors"
                                    >
                                        <Download size={18} />
                                        Download
                                    </a>
                                    <button 
                                        onClick={() => setSelectedCert(cert)}
                                        className="flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 text-white py-2.5 rounded-xl font-medium transition-colors"
                                    >
                                        <QrCode size={18} />
                                        View QR
                                    </button>
                                </div>
                                <a 
                                    href={`https://amoy.polygonscan.com/tx/${cert.blockchainTxHash}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-full mt-3 flex items-center justify-center gap-2 text-slate-400 hover:text-indigo-400 text-sm transition-colors py-2"
                                >
                                    <ExternalLink size={14} />
                                    View on Blockchain Explorer
                                </a>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* QR Code Modal */}
            {selectedCert && (
                <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                    <div className="bg-slate-900 border border-white/10 rounded-2xl p-8 max-w-sm w-full relative">
                        <button 
                            onClick={() => setSelectedCert(null)}
                            className="absolute top-4 right-4 text-slate-400 hover:text-white"
                        >
                            <X size={24} />
                        </button>
                        
                        <h3 className="text-xl font-bold mb-6 text-center">Certificate QR Code</h3>
                        
                        <div className="bg-white p-4 rounded-xl mb-6">
                            <img 
                                src={`https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(selectedCert.verificationUrl)}`} 
                                alt="Certificate QR" 
                                className="w-full h-auto"
                            />
                        </div>

                        <p className="text-center text-slate-400 text-sm mb-6">
                            Scan this code to verify the authenticity of this certificate on the blockchain.
                        </p>

                        <button 
                            onClick={() => window.open(selectedCert.verificationUrl, '_blank')}
                            className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-3 rounded-xl transition-all"
                        >
                            Open Verification Link
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default StudentDashboard;
