import React, { useState } from 'react';
import { Upload, FileCheck, Loader2, Image as ImageIcon, Copy } from 'lucide-react';
import { certificateAPI } from '../../services/api';
// import { useNavigate } from 'react-router-dom';

const IssueCertificate = () => {
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        studentName: '',
        rollNumber: '',
        course: 'B.Tech Computer Science',
        graduationDate: '',
        grade: '',
        issuerName: ''
    });
    const [files, setFiles] = useState({
        pdf: null,
        photo: null
    });
    const [error, setError] = useState('');
    // const navigate = useNavigate();

    const [successData, setSuccessData] = useState(null);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleFileChange = (e, type) => {
        if (e.target.files && e.target.files[0]) {
            setFiles({ ...files, [type]: e.target.files[0] });
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        if (!files.pdf || !files.photo) {
            setError('Please upload both the Certificate PDF and Student Photo.');
            setLoading(false);
            return;
        }

        try {
            const data = new FormData();
            data.append('studentName', formData.studentName);
            data.append('rollNumber', formData.rollNumber);
            data.append('course', formData.course);
            data.append('graduationDate', formData.graduationDate);
            data.append('grade', formData.grade);
            data.append('issuerName', formData.issuerName);
            data.append('certificatePdf', files.pdf);
            data.append('studentPhoto', files.photo);

            const response = await certificateAPI.issue(data);
            setSuccessData(response.data.certificate);
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to issue certificate.');
        } finally {
            setLoading(false);
        }
    };

    const copyToClipboard = (text) => {
        navigator.clipboard.writeText(text);
        alert('Copied to clipboard!');
    };

    const downloadQRCode = async () => {
        try {
            const response = await fetch(`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(successData.verificationUrl)}`);
            const blob = await response.blob();
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `QR_${successData.certificateId}.png`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
        } catch (err) {
            console.error('Failed to download QR', err);
        }
    };

    if (successData) {
        return (
            <div className="max-w-2xl mx-auto bg-white/5 border border-white/10 rounded-2xl p-8 text-center">
                <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                    <FileCheck className="text-green-500" size={40} />
                </div>
                <h2 className="text-3xl font-bold mb-2">Certificate Issued!</h2>
                <p className="text-slate-400 mb-8">The certificate has been successfully anchored to the blockchain.</p>

                <div className="bg-white p-4 rounded-xl inline-block mb-4">
                    <img 
                        src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(successData.verificationUrl)}`} 
                        alt="Certificate QR Code" 
                        className="w-48 h-48"
                    />
                </div>
                <div className="mb-8">
                    <button 
                        onClick={downloadQRCode}
                        className="text-sm text-indigo-400 hover:text-indigo-300 font-medium underline"
                    >
                        Download QR Code
                    </button>
                </div>

                <div className="space-y-4 text-left bg-slate-900/50 p-6 rounded-xl border border-white/10 mb-8">
                    <div>
                        <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">Certificate ID</p>
                        <div className="flex items-center justify-between bg-black/20 p-2 rounded-lg">
                            <p className="font-mono text-sm text-white">{successData.certificateId}</p>
                            <button onClick={() => copyToClipboard(successData.certificateId)} className="text-slate-400 hover:text-white">
                                <Copy size={16} />
                            </button>
                        </div>
                    </div>
                    <div>
                        <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">Transaction Hash</p>
                        <div className="flex items-center justify-between bg-black/20 p-2 rounded-lg">
                            <a 
                                href={`https://amoy.polygonscan.com/tx/${successData.blockchainTxHash}`} 
                                target="_blank" 
                                rel="noopener noreferrer"
                                className="font-mono text-sm text-indigo-400 truncate mr-2 hover:text-indigo-300 underline underline-offset-2"
                            >
                                {successData.blockchainTxHash || 'Pending...'}
                            </a>
                            <button onClick={() => copyToClipboard(successData.blockchainTxHash)} className="text-slate-400 hover:text-white">
                                <Copy size={16} />
                            </button>
                        </div>
                    </div>
                    <div>
                        <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">Verification URL</p>
                        <div className="flex items-center justify-between bg-black/20 p-2 rounded-lg">
                            <p className="font-mono text-sm text-slate-300 truncate mr-2">{successData.verificationUrl}</p>
                            <button onClick={() => copyToClipboard(successData.verificationUrl)} className="text-slate-400 hover:text-white">
                                <Copy size={16} />
                            </button>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <button 
                        onClick={() => window.open(successData.verificationUrl, '_blank')}
                        className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-3 rounded-xl transition-all"
                    >
                        Verify Now
                    </button>
                    <button 
                        onClick={() => {
                            setSuccessData(null);
                            setFormData({ ...formData, studentName: '', rollNumber: '', grade: '', issuerName: '' });
                            setFiles({ pdf: null, photo: null });
                        }}
                        className="bg-white/5 hover:bg-white/10 border border-white/10 text-white font-bold py-3 rounded-xl transition-all"
                    >
                        Issue Another
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto">
            <div className="mb-8">
                <h1 className="text-3xl font-bold mb-2">Issue New Certificate</h1>
                <p className="text-slate-400">Fill in the details to issue a blockchain-anchored certificate.</p>
            </div>

            {error && (
                <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-sm text-center">
                    {error}
                </div>
            )}

            <form onSubmit={handleSubmit} className="bg-white/5 border border-white/10 rounded-2xl p-8 space-y-6">
                <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-300">Student Name</label>
                        <input 
                            type="text" 
                            name="studentName"
                            value={formData.studentName}
                            onChange={handleChange}
                            required
                            className="w-full bg-slate-900/50 border border-white/10 rounded-lg px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none transition-all" 
                            placeholder="e.g. John Doe" 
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
                            placeholder="e.g. CS2024001" 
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
                            <option>B.Tech Mechanical</option>
                            <option>B.Tech Electronics</option>
                            <option>MBA</option>
                        </select>
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-300">Graduation Date</label>
                        <input 
                            type="date" 
                            name="graduationDate"
                            value={formData.graduationDate}
                            onChange={handleChange}
                            required
                            className="w-full bg-slate-900/50 border border-white/10 rounded-lg px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none transition-all" 
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-300">Grade / Class</label>
                        <input 
                            type="text" 
                            name="grade"
                            value={formData.grade}
                            onChange={handleChange}
                            className="w-full bg-slate-900/50 border border-white/10 rounded-lg px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none transition-all" 
                            placeholder="e.g. First Class with Distinction" 
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-300">Issuer Name</label>
                        <input 
                            type="text" 
                            name="issuerName"
                            value={formData.issuerName}
                            onChange={handleChange}
                            className="w-full bg-slate-900/50 border border-white/10 rounded-lg px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none transition-all" 
                            placeholder="e.g. Dean of Engineering" 
                        />
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* PDF Upload */}
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-300">Certificate File (PDF)</label>
                        <div className="relative border-2 border-dashed border-white/10 rounded-xl p-8 text-center hover:border-indigo-500/50 transition-colors bg-slate-900/20">
                            <input 
                                type="file" 
                                accept=".pdf"
                                onChange={(e) => handleFileChange(e, 'pdf')}
                                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                            />
                            <Upload className="mx-auto text-slate-500 mb-4" size={32} />
                            <p className="text-slate-300 font-medium">
                                {files.pdf ? files.pdf.name : 'Click to upload PDF'}
                            </p>
                            <p className="text-sm text-slate-500 mt-1">Max file size 5MB</p>
                        </div>
                    </div>

                    {/* Photo Upload */}
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-300">Student Photo</label>
                        <div className="relative border-2 border-dashed border-white/10 rounded-xl p-8 text-center hover:border-indigo-500/50 transition-colors bg-slate-900/20">
                            <input 
                                type="file" 
                                accept="image/*"
                                onChange={(e) => handleFileChange(e, 'photo')}
                                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                            />
                            <ImageIcon className="mx-auto text-slate-500 mb-4" size={32} />
                            <p className="text-slate-300 font-medium">
                                {files.photo ? files.photo.name : 'Click to upload Photo'}
                            </p>
                            <p className="text-sm text-slate-500 mt-1">JPG or PNG</p>
                        </div>
                    </div>
                </div>

                <div className="pt-4">
                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-indigo-600 hover:bg-indigo-500 disabled:bg-indigo-600/50 text-white font-bold py-4 rounded-xl transition-all flex items-center justify-center gap-2"
                    >
                        {loading ? (
                            <>
                                <Loader2 className="animate-spin" />
                                Anchoring to Blockchain...
                            </>
                        ) : (
                            <>
                                <FileCheck />
                                Issue Certificate
                            </>
                        )}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default IssueCertificate;
