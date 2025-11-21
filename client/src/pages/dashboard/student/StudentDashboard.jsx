import React from 'react';
import { Download, Share2, ExternalLink, CheckCircle } from 'lucide-react';

const StudentDashboard = () => {
    const myCertificates = [
        { id: 'CERT-12345', title: 'Bachelor of Technology in Computer Science', issuer: 'University of Technology', date: '2024-05-20', grade: 'A+ (Distinction)', hash: '0x7f...3a2b' },
    ];

    return (
        <div>
            <div className="mb-8">
                <h1 className="text-3xl font-bold mb-2">My Certificates</h1>
                <p className="text-slate-400">View and manage your earned academic credentials.</p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
                {myCertificates.map((cert) => (
                    <div key={cert.id} className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:bg-white/10 transition-all group">
                        {/* Certificate Preview Header */}
                        <div className="h-32 bg-gradient-to-r from-indigo-900/50 to-purple-900/50 relative p-6 flex flex-col justify-between">
                            <div className="flex justify-between items-start">
                                <div className="bg-white/10 backdrop-blur-md px-3 py-1 rounded-full text-xs font-medium text-white border border-white/20">
                                    {cert.id}
                                </div>
                                <CheckCircle className="text-green-400" />
                            </div>
                            <h3 className="font-bold text-xl text-white leading-tight">{cert.title}</h3>
                        </div>

                        {/* Details */}
                        <div className="p-6">
                            <div className="space-y-4 mb-6">
                                <div>
                                    <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">Issued By</p>
                                    <p className="font-medium text-slate-200">{cert.issuer}</p>
                                </div>
                                <div className="flex justify-between">
                                    <div>
                                        <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">Issue Date</p>
                                        <p className="font-medium text-slate-200">{cert.date}</p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">Grade</p>
                                        <p className="font-medium text-green-400">{cert.grade}</p>
                                    </div>
                                </div>
                            </div>

                            {/* Actions */}
                            <div className="grid grid-cols-2 gap-3">
                                <button className="flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white py-2.5 rounded-xl font-medium transition-colors">
                                    <Download size={18} />
                                    Download PDF
                                </button>
                                <button className="flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 text-white py-2.5 rounded-xl font-medium transition-colors">
                                    <Share2 size={18} />
                                    Share
                                </button>
                            </div>
                            <button className="w-full mt-3 flex items-center justify-center gap-2 text-slate-400 hover:text-indigo-400 text-sm transition-colors py-2">
                                <ExternalLink size={14} />
                                View on Blockchain Explorer
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default StudentDashboard;
