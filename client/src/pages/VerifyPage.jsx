import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import AntigravityBackground from '../components/AntigravityBackground';
import { Search, Upload, QrCode, CheckCircle, XCircle, AlertTriangle, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const VerifyPage = () => {
    const [activeTab, setActiveTab] = useState('id'); // id, upload, qr
    const [verificationStatus, setVerificationStatus] = useState(null); // null, 'loading', 'valid', 'invalid', 'revoked'
    const [certId, setCertId] = useState('');

    const handleVerify = (e) => {
        e.preventDefault();
        setVerificationStatus('loading');

        // Mock verification logic
        setTimeout(() => {
            if (certId === '12345') {
                setVerificationStatus('valid');
            } else if (certId === 'revoked') {
                setVerificationStatus('revoked');
            } else {
                setVerificationStatus('invalid');
            }
        }, 2000);
    };

    return (
        <div className="min-h-screen text-white font-inter">
            <AntigravityBackground />
            <Navbar />

            <div className="pt-32 px-6 pb-20">
                <div className="max-w-3xl mx-auto">
                    <div className="text-center mb-12">
                        <h1 className="text-4xl font-bold mb-4">Verify Certificate</h1>
                        <p className="text-slate-400">
                            Choose a method to verify the authenticity of a certificate.
                        </p>
                    </div>

                    {/* Verification Methods Tabs */}
                    <div className="flex justify-center gap-4 mb-12">
                        <TabButton
                            active={activeTab === 'id'}
                            onClick={() => setActiveTab('id')}
                            icon={<Search size={20} />}
                            label="Certificate ID"
                        />
                        <TabButton
                            active={activeTab === 'upload'}
                            onClick={() => setActiveTab('upload')}
                            icon={<Upload size={20} />}
                            label="Upload PDF"
                        />
                        <TabButton
                            active={activeTab === 'qr'}
                            onClick={() => setActiveTab('qr')}
                            icon={<QrCode size={20} />}
                            label="Scan QR"
                        />
                    </div>

                    {/* Input Area */}
                    <motion.div
                        layout
                        className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8 shadow-2xl"
                    >
                        {activeTab === 'id' && (
                            <form onSubmit={handleVerify} className="max-w-md mx-auto">
                                <div className="relative">
                                    <input
                                        type="text"
                                        value={certId}
                                        onChange={(e) => setCertId(e.target.value)}
                                        placeholder="Enter Certificate ID (Try '12345')"
                                        className="w-full bg-slate-900/50 border border-white/10 rounded-xl px-4 py-4 pl-12 text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                                    />
                                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={20} />
                                </div>
                                <button
                                    type="submit"
                                    disabled={!certId || verificationStatus === 'loading'}
                                    className="w-full mt-4 bg-indigo-600 hover:bg-indigo-500 disabled:bg-indigo-600/50 text-white font-semibold py-4 rounded-xl transition-all flex items-center justify-center gap-2"
                                >
                                    {verificationStatus === 'loading' ? (
                                        <Loader2 className="animate-spin" />
                                    ) : (
                                        'Verify Now'
                                    )}
                                </button>
                            </form>
                        )}

                        {activeTab === 'upload' && (
                            <div className="text-center py-12 border-2 border-dashed border-white/10 rounded-xl hover:border-indigo-500/50 transition-colors cursor-pointer bg-slate-900/20">
                                <Upload className="mx-auto text-slate-500 mb-4" size={48} />
                                <p className="text-lg font-medium mb-2">Drop your PDF here</p>
                                <p className="text-sm text-slate-500">or click to browse</p>
                            </div>
                        )}

                        {activeTab === 'qr' && (
                            <div className="text-center py-12 bg-slate-900/50 rounded-xl">
                                <QrCode className="mx-auto text-slate-500 mb-4" size={64} />
                                <button className="bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-3 rounded-lg font-medium transition-colors">
                                    Open Camera
                                </button>
                            </div>
                        )}
                    </motion.div>

                    {/* Results Area */}
                    <AnimatePresence>
                        {verificationStatus && verificationStatus !== 'loading' && (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -20 }}
                                className="mt-8"
                            >
                                {verificationStatus === 'valid' && (
                                    <ResultCard
                                        status="valid"
                                        title="Certificate is Valid"
                                        description="This certificate is authentic and anchored on the Polygon blockchain."
                                        details={{
                                            student: "Alex Johnson",
                                            course: "B.Tech Computer Science",
                                            date: "2024-05-20",
                                            issuer: "University of Technology"
                                        }}
                                    />
                                )}
                                {verificationStatus === 'invalid' && (
                                    <ResultCard
                                        status="invalid"
                                        title="Certificate Invalid"
                                        description="We could not find a record of this certificate in our blockchain registry."
                                    />
                                )}
                                {verificationStatus === 'revoked' && (
                                    <ResultCard
                                        status="revoked"
                                        title="Certificate Revoked"
                                        description="This certificate was issued but has been subsequently revoked by the issuer."
                                    />
                                )}
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
};

const TabButton = ({ active, onClick, icon, label }) => (
    <button
        onClick={onClick}
        className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all ${active
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/25'
                : 'bg-white/5 text-slate-400 hover:bg-white/10 hover:text-white'
            }`}
    >
        {icon}
        <span>{label}</span>
    </button>
);

const ResultCard = ({ status, title, description, details }) => {
    const styles = {
        valid: { bg: 'bg-green-500/10', border: 'border-green-500/20', text: 'text-green-400', icon: CheckCircle },
        invalid: { bg: 'bg-red-500/10', border: 'border-red-500/20', text: 'text-red-400', icon: XCircle },
        revoked: { bg: 'bg-yellow-500/10', border: 'border-yellow-500/20', text: 'text-yellow-400', icon: AlertTriangle },
    };

    const style = styles[status];
    const Icon = style.icon;

    return (
        <div className={`p-8 rounded-2xl border ${style.bg} ${style.border} backdrop-blur-xl`}>
            <div className="flex items-start gap-4">
                <Icon className={`w-8 h-8 ${style.text} flex-shrink-0`} />
                <div className="flex-1">
                    <h3 className={`text-xl font-bold ${style.text} mb-2`}>{title}</h3>
                    <p className="text-slate-300 mb-6">{description}</p>

                    {details && (
                        <div className="bg-slate-900/50 rounded-xl p-6 grid grid-cols-2 gap-6 border border-white/5">
                            <div>
                                <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">Student</p>
                                <p className="font-semibold">{details.student}</p>
                            </div>
                            <div>
                                <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">Course</p>
                                <p className="font-semibold">{details.course}</p>
                            </div>
                            <div>
                                <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">Issue Date</p>
                                <p className="font-semibold">{details.date}</p>
                            </div>
                            <div>
                                <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">Issuer</p>
                                <p className="font-semibold">{details.issuer}</p>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default VerifyPage;
