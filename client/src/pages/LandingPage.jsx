import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShieldCheck, FileCheck, Database, Lock } from 'lucide-react';
import AntigravityBackground from '../components/AntigravityBackground';
import Navbar from '../components/Navbar';

const LandingPage = () => {
    return (
        <div className="min-h-screen text-white font-inter selection:bg-indigo-500/30">
            <AntigravityBackground />
            <Navbar />

            {/* Hero Section */}
            <section className="relative pt-32 pb-20 px-6">
                <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-sm font-medium mb-6">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
                            </span>
                            Live on Polygon Network
                        </div>

                        <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
                            Verify Academic <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-cyan-400 to-indigo-400 animate-gradient-x">
                                Certificates
                            </span> Instantly
                        </h1>

                        <p className="text-lg text-slate-400 mb-8 max-w-xl leading-relaxed">
                            A tamper-proof, blockchain-anchored verification system.
                            Secure your academic credentials with the power of decentralized storage and smart contracts.
                        </p>

                        <div className="flex flex-wrap gap-4">
                            <Link
                                to="/verify"
                                className="px-8 py-4 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-semibold transition-all shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 hover:-translate-y-1"
                            >
                                Verify a Certificate
                            </Link>
                            <Link
                                to="/demo"
                                className="px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/10 text-white rounded-xl font-semibold transition-all hover:-translate-y-1 backdrop-blur-sm"
                            >
                                Try Demo
                            </Link>
                        </div>
                    </motion.div>

                    {/* Hero Illustration */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="relative"
                    >
                        <div className="relative z-10 bg-slate-900/50 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-2xl transform rotate-[-2deg] hover:rotate-0 transition-transform duration-500">
                            <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 to-cyan-500/10 rounded-2xl" />

                            {/* Mock Certificate Card */}
                            <div className="bg-white text-slate-900 p-8 rounded-lg shadow-lg relative overflow-hidden">
                                <div className="absolute top-0 right-0 p-4 opacity-10">
                                    <ShieldCheck size={120} />
                                </div>
                                <div className="border-b-2 border-slate-100 pb-4 mb-4 flex justify-between items-center">
                                    <div>
                                        <h3 className="font-bold text-xl">University of Technology</h3>
                                        <p className="text-xs text-slate-500">Official Academic Record</p>
                                    </div>
                                    <div className="h-12 w-12 bg-slate-100 rounded-full" />
                                </div>
                                <div className="space-y-4">
                                    <div>
                                        <p className="text-xs text-slate-500 uppercase tracking-wider">Student Name</p>
                                        <p className="font-semibold text-lg">Alex Johnson</p>
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <p className="text-xs text-slate-500 uppercase tracking-wider">Course</p>
                                            <p className="font-medium">B.Tech Computer Science</p>
                                        </div>
                                        <div>
                                            <p className="text-xs text-slate-500 uppercase tracking-wider">Grade</p>
                                            <p className="font-medium">A+ (Distinction)</p>
                                        </div>
                                    </div>
                                    <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                                        <div className="text-xs text-green-600 font-bold flex items-center gap-1">
                                            <ShieldCheck size={14} />
                                            Verified on Blockchain
                                        </div>
                                        <div className="h-16 w-16 bg-slate-900 text-white p-1">
                                            {/* Mock QR */}
                                            <div className="w-full h-full bg-white/10 flex items-center justify-center text-[8px] text-center leading-none">
                                                QR CODE
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Floating Status Badge */}
                            <motion.div
                                animate={{ y: [0, -10, 0] }}
                                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                                className="absolute -bottom-6 -right-6 bg-white text-slate-900 px-6 py-3 rounded-xl shadow-xl flex items-center gap-3"
                            >
                                <div className="h-3 w-3 bg-green-500 rounded-full animate-pulse" />
                                <div>
                                    <p className="text-xs text-slate-500 font-bold">STATUS</p>
                                    <p className="font-bold text-green-600">Valid & Anchored</p>
                                </div>
                            </motion.div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Features Section */}
            <section className="py-20 px-6 relative z-10">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">Why VerifyCert?</h2>
                        <p className="text-slate-400 max-w-2xl mx-auto">
                            We combine IPFS storage with Ethereum-based smart contracts to ensure certificates are immutable and instantly verifiable.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        <FeatureCard
                            icon={<Lock className="w-8 h-8 text-cyan-400" />}
                            title="Tamper Proof"
                            description="Once issued, the certificate hash is anchored on the blockchain. Any alteration invalidates the hash immediately."
                        />
                        <FeatureCard
                            icon={<Database className="w-8 h-8 text-purple-400" />}
                            title="Decentralized Storage"
                            description="Certificate files are stored on IPFS, ensuring they are always accessible and never lost to server failures."
                        />
                        <FeatureCard
                            icon={<ShieldCheck className="w-8 h-8 text-indigo-400" />}
                            title="Instant Verification"
                            description="Verify any certificate in seconds using the Certificate ID, QR Code, or by uploading the PDF file."
                        />
                    </div>
                </div>
            </section>
        </div>
    );
};

const FeatureCard = ({ icon, title, description }) => (
    <div className="p-8 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors backdrop-blur-sm">
        <div className="mb-6 p-4 bg-white/5 rounded-xl inline-block">
            {icon}
        </div>
        <h3 className="text-xl font-bold mb-3">{title}</h3>
        <p className="text-slate-400 leading-relaxed">
            {description}
        </p>
    </div>
);

export default LandingPage;
