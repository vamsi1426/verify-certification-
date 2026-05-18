import React, { useState, useEffect, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import Navbar from '../components/Navbar';
import AntigravityBackground from '../components/AntigravityBackground';
import { Search, Upload, QrCode, CheckCircle, XCircle, AlertTriangle, Loader2, Copy } from 'lucide-react';
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from 'framer-motion';
import { certificateAPI } from '../services/api';
import { Html5Qrcode } from 'html5-qrcode';

const SERVER_URL = import.meta.env.VITE_API_URL 
    ? import.meta.env.VITE_API_URL.replace('/api', '') 
    : 'http://localhost:5000';

const VerifyPage = () => {
    const [searchParams] = useSearchParams();
    const [activeTab, setActiveTab] = useState('id'); // id, upload, qr
    const [verificationStatus, setVerificationStatus] = useState(null); // null, 'loading', 'valid', 'invalid', 'revoked'
    
    // Initialize directly from URL param
    const [certId, setCertId] = useState(searchParams.get('id') || '');
    
    const [resultData, setResultData] = useState(null);
    const [errorMsg, setErrorMsg] = useState('');
    


    const handleResponse = useCallback((data) => {
        if (data.valid) {
            setVerificationStatus('valid');
            setResultData(data.certificate);
        } else if (data.revoked) {
            setVerificationStatus('revoked');
            setResultData({
                revokedReason: data.revokedReason,
                revokedAt: data.revokedAt
            });
        } else {
            setVerificationStatus('invalid');
        }
    }, []);

    const verifyCertificate = useCallback(async (id) => {
        setVerificationStatus('loading');
        setErrorMsg('');
        setResultData(null);

        try {
            const response = await certificateAPI.verify(id);
            const data = response.data;
            handleResponse(data);
        } catch (err) {
            console.error(err);
            setVerificationStatus('invalid');
            setErrorMsg(err.response?.data?.message || 'Verification failed');
        }
    }, [handleResponse]);

    const verifyFile = useCallback(async (file) => {
        setVerificationStatus('loading');
        setErrorMsg('');
        setResultData(null);

        try {
            const formData = new FormData();
            formData.append('certificatePdf', file);
            
            const response = await certificateAPI.verifyFile(formData);
            const data = response.data;
            handleResponse(data);
        } catch (err) {
            console.error(err);
            setVerificationStatus('invalid');
            setErrorMsg(err.response?.data?.message || 'Verification failed. File hash mismatch.');
        }
    }, [handleResponse]);

    const verifiedIdRef = React.useRef(null);

    useEffect(() => {
        const idFromUrl = searchParams.get('id');
        if (idFromUrl && idFromUrl !== verifiedIdRef.current) {
            verifiedIdRef.current = idFromUrl;
            setTimeout(() => verifyCertificate(idFromUrl), 0);
        }
    }, [searchParams, verifyCertificate]);

    const handleVerify = (e) => {
        e.preventDefault();
        if (certId) {
            verifyCertificate(certId);
        }
    };

    const handleFileUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            verifyFile(file);
        }
    };





    const handleQrFileUpload = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const html5QrCode = new Html5Qrcode("reader-hidden");
        try {
            const decodedText = await html5QrCode.scanFile(file, true);
            
            let idToVerify = decodedText;
            try {
                const url = new URL(decodedText);
                const idParam = url.searchParams.get('id');
                if (idParam) idToVerify = idParam;
            } catch {
                // Not a URL
            }

            setCertId(idToVerify);
            verifyCertificate(idToVerify);
            setActiveTab('id');
        } catch (err) {
            console.error("Error scanning file:", err);
            setErrorMsg("Could not read QR code from image.");
            setVerificationStatus('invalid');
        }
    };

    return (
        <div className="min-h-screen text-white font-inter">
            <AntigravityBackground />
            <Navbar />

            <div className="pt-24 px-4 pb-12 md:pt-32 md:px-6 md:pb-20">
                <div className="max-w-3xl mx-auto">
                    <div className="text-center mb-12">
                        <h1 className="text-3xl md:text-4xl font-bold mb-4">Verify Certificate</h1>
                        <p className="text-slate-400">
                            Choose a method to verify the authenticity of a certificate.
                        </p>
                    </div>

                    <div className="flex flex-col md:flex-row justify-center gap-3 md:gap-4 mb-8 md:mb-12">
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
                            label="Upload QR"
                        />
                    </div>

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
                                        placeholder="Enter Certificate ID (e.g. CERT-123...)"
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
                            <div className="text-center py-12 border-2 border-dashed border-white/10 rounded-xl hover:border-indigo-500/50 transition-colors cursor-pointer bg-slate-900/20 relative">
                                <input 
                                    type="file" 
                                    accept=".pdf"
                                    onChange={handleFileUpload}
                                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                                />
                                {verificationStatus === 'loading' ? (
                                    <Loader2 className="mx-auto text-indigo-500 animate-spin mb-4" size={48} />
                                ) : (
                                    <Upload className="mx-auto text-slate-500 mb-4" size={48} />
                                )}
                                <p className="text-lg font-medium mb-2">Drop your PDF here</p>
                                <p className="text-sm text-slate-500">or click to browse</p>
                            </div>
                        )}

                        {activeTab === 'qr' && (
                            <div className="text-center py-12 border-2 border-dashed border-white/10 rounded-xl hover:border-indigo-500/50 transition-colors cursor-pointer bg-slate-900/20 relative">
                                <input 
                                    type="file" 
                                    accept="image/*"
                                    onChange={handleQrFileUpload}
                                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                                />
                                {verificationStatus === 'loading' ? (
                                    <Loader2 className="mx-auto text-indigo-500 animate-spin mb-4" size={48} />
                                ) : (
                                    <QrCode className="mx-auto text-slate-500 mb-4" size={48} />
                                )}
                                <p className="text-lg font-medium mb-2">Upload QR Code Image</p>
                                <p className="text-sm text-slate-500">Drop image here or click to browse</p>
                                <div id="reader-hidden" className="hidden"></div>
                            </div>
                        )}
                    </motion.div>

                    <AnimatePresence>
                        {verificationStatus && verificationStatus !== 'loading' && (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -20 }}
                                className="mt-8"
                            >
                                {verificationStatus === 'valid' && resultData && (
                                    <ResultCard
                                        status="valid"
                                        title="Certificate is Valid"
                                        description="This certificate is authentic and anchored on the Polygon blockchain."
                                        details={{
                                            student: resultData.studentName,
                                            course: resultData.course,
                                            date: new Date(resultData.issueDate).toLocaleDateString(),
                                            issuer: resultData.issuerName || "University Administration",
                                            grade: resultData.grade,
                                            rollNumber: resultData.rollNumber,
                                            txHash: resultData.blockchainTxHash,
                                            photo: resultData.studentPhotoUrl,
                                            pdf: resultData.certificatePdfUrl
                                        }}
                                    />
                                )}
                                {verificationStatus === 'invalid' && (
                                    <ResultCard
                                        status="invalid"
                                        title="Certificate Invalid"
                                        description={errorMsg || "We could not find a record of this certificate in our blockchain registry."}
                                    />
                                )}
                                {verificationStatus === 'revoked' && (
                                    <ResultCard
                                        status="revoked"
                                        title="Certificate Revoked"
                                        description={`This certificate was issued but has been subsequently revoked. Reason: ${resultData?.revokedReason}`}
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
        className={`flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-medium transition-all ${active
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

    const copyToClipboard = (text) => {
        navigator.clipboard.writeText(text);
        alert('Copied to clipboard!');
    };

    return (
        <div className={`p-5 md:p-8 rounded-2xl border ${style.bg} ${style.border} backdrop-blur-xl`}>
            <div className="flex flex-col md:flex-row items-start gap-4">
                <Icon className={`w-8 h-8 ${style.text} flex-shrink-0`} />
                <div className="flex-1">
                    <h3 className={`text-xl font-bold ${style.text} mb-2`}>{title}</h3>
                    <p className="text-slate-300 mb-6">{description}</p>

                    {details && (
                        <>
                            {details.photo && (
                                <div className="flex justify-center mb-6">
                                    <div className="relative">
                                        <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full blur opacity-50"></div>
                                        <img 
                                            src={details.photo.startsWith('http') ? details.photo : `${SERVER_URL}${details.photo}`} 
                                            alt="Student" 
                                            className="relative w-32 h-32 rounded-full object-cover border-4 border-slate-900 shadow-2xl"
                                            onError={(e) => { e.target.style.display = 'none'; }}
                                        />
                                    </div>
                                </div>
                            )}
                            <div className="bg-slate-900/50 rounded-xl p-6 grid grid-cols-1 md:grid-cols-2 gap-6 border border-white/5">
                            <div>
                                <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">Student</p>
                                <p className="font-semibold">{details.student}</p>
                            </div>
                            <div>
                                <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">Roll Number</p>
                                <p className="font-semibold">{details.rollNumber}</p>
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
                                <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">Issued By</p>
                                <p className="font-semibold">{details.issuer}</p>
                            </div>
                            <div>
                                <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">Grade</p>
                                <p className="font-semibold text-green-400">{details.grade || 'N/A'}</p>
                            </div>
                            <div className="col-span-1 md:col-span-2">
                                <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">Transaction Hash</p>
                                <div className="flex items-center justify-between bg-black/20 p-2 rounded-lg">
                                    <a 
                                        href={`https://amoy.polygonscan.com/tx/${details.txHash}`} 
                                        target="_blank" 
                                        rel="noopener noreferrer"
                                        className="font-mono text-xs text-indigo-400 break-all mr-2 hover:text-indigo-300 underline underline-offset-2"
                                    >
                                        {details.txHash || 'Pending...'}
                                    </a>
                                    <button onClick={() => copyToClipboard(details.txHash)} className="text-slate-400 hover:text-white">
                                        <Copy size={14} />
                                    </button>
                                </div>
                            </div>
                        </div>
                        
                        {details.pdf && (
                            <div className="mt-8">
                                <a 
                                    href={details.pdf.startsWith('http') ? details.pdf : `${SERVER_URL}${details.pdf}`} 
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                    className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-semibold py-4 rounded-xl transition-all flex items-center justify-center gap-2 shadow-lg shadow-indigo-500/20"
                                >
                                    <Upload className="rotate-180" size={20} />
                                    View Original Certificate PDF
                                </a>
                                <p className="text-center text-slate-500 text-xs mt-3">
                                    This PDF has been cryptographically hashed and verified against the blockchain record.
                                </p>
                            </div>
                        )}
                    </>
                )}
                </div>
            </div>
        </div>
    );
};

export default VerifyPage;
