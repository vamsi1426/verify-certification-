import React, { useState } from 'react';
import { Link } from 'react-router-dom';
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';
import { ShieldCheck, FileCheck, Database, Lock, Upload, QrCode, Search, Users, Building, Briefcase, CheckCircle, ChevronDown } from 'lucide-react';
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
                            <Link to="/verify" className="px-8 py-4 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-semibold transition-all shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 hover:-translate-y-1">
                                Verify a Certificate
                            </Link>
                            <Link to="/verify?demo=true" className="px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/10 text-white rounded-xl font-semibold transition-all hover:-translate-y-1 backdrop-blur-sm">
                                Try Demo
                            </Link>
                        </div>
                    </motion.div>

                    <HeroCertificateCard />
                </div>
            </section>

            {/* Features Section */}
            <FeaturesSection />

            {/* How It Works Section */}
            <HowItWorksSection />

            {/* Use Cases Section */}
            <UseCasesSection />

            {/* Demo Section */}
            <DemoSection />

            {/* Pricing Section */}
            <PricingSection />

            {/* FAQ Section */}
            <FAQSection />

            {/* Footer */}
            <Footer />
        </div>
    );
};

const HeroCertificateCard = () => (
    <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="relative"
    >
        <div className="relative z-10 bg-slate-900/50 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-2xl transform rotate-[-2deg] hover:rotate-0 transition-transform duration-500">
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 to-cyan-500/10 rounded-2xl" />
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
                            <div className="w-full h-full bg-white/10 flex items-center justify-center text-[8px] text-center leading-none">QR CODE</div>
                        </div>
                    </div>
                </div>
            </div>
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
);

const FeaturesSection = () => (
    <section className="py-20 px-6 relative z-10">
        <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">Why VerifyCert?</h2>
                <p className="text-slate-400 max-w-2xl mx-auto">
                    We combine IPFS storage with blockchain smart contracts to ensure certificates are immutable and instantly verifiable.
                </p>
            </div>
            <div className="grid md:grid-cols-4 gap-6">
                <FeatureCard icon={<Lock className="w-8 h-8 text-cyan-400" />} title="Tamper Proof" description="Once issued, the certificate hash is anchored on the blockchain. Any alteration invalidates the hash immediately." />
                <FeatureCard icon={<Database className="w-8 h-8 text-purple-400" />} title="Decentralized Storage" description="Certificate files are stored on IPFS, ensuring they are always accessible and never lost to server failures." />
                <FeatureCard icon={<ShieldCheck className="w-8 h-8 text-indigo-400" />} title="Instant Verification" description="Verify any certificate in seconds using the Certificate ID, QR Code, or by uploading the PDF file." />
                <FeatureCard icon={<FileCheck className="w-8 h-8 text-green-400" />} title="Full Audit Logs" description="Every certificate issuance and revocation is logged immutably with blockchain transaction hashes." />
            </div>
        </div>
    </section>
);

const HowItWorksSection = () => (
    <section className="py-20 px-6 relative z-10 bg-white/5">
        <div className="max-w-5xl mx-auto">
            <div className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">How It Works</h2>
                <p className="text-slate-400">Three simple steps to secure academic credentials</p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
                <StepCard number="1" title="Staff Issues Certificate" description="Upload student photo and certificate PDF. Files are stored on IPFS and a unique hash is generated." icon={<Upload className="w-6 h-6" />} />
                <StepCard number="2" title="Hash Anchored on Blockchain" description="The IPFS hash is anchored on Polygon blockchain via smart contract, making it tamper-proof." icon={<Lock className="w-6 h-6" />} />
                <StepCard number="3" title="Anyone Can Verify" description="Use Certificate ID, QR code, or upload PDF to instantly verify authenticity against blockchain records." icon={<Search className="w-6 h-6" />} />
            </div>
        </div>
    </section>
);

const UseCasesSection = () => (
    <section className="py-20 px-6 relative z-10">
        <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">Who Uses VerifyCert?</h2>
                <p className="text-slate-400">Trusted by institutions, employers, and students worldwide</p>
            </div>
            <div className="grid md:grid-cols-4 gap-6">
                <UseCaseCard icon={<Building className="w-10 h-10 text-indigo-400" />} title="Universities" description="Issue tamper-proof degrees and transcripts" />
                <UseCaseCard icon={<Briefcase className="w-10 h-10 text-cyan-400" />} title="Employers" description="Verify candidate credentials instantly" />
                <UseCaseCard icon={<Users className="w-10 h-10 text-purple-400" />} title="Students" description="Share verified certificates with confidence" />
                <UseCaseCard icon={<ShieldCheck className="w-10 h-10 text-green-400" />} title="HR Agencies" description="Streamline background verification" />
            </div>
        </div>
    </section>
);

const DemoSection = () => (
    <section className="py-20 px-6 relative z-10 bg-gradient-to-r from-indigo-900/20 to-purple-900/20">
        <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">See It In Action</h2>
            <p className="text-slate-300 text-lg mb-8">Try verifying a sample certificate right now</p>
            <Link to="/verify?demo=true" className="inline-flex items-center gap-2 px-10 py-5 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white rounded-xl font-bold text-lg transition-all shadow-2xl shadow-indigo-500/30 hover:-translate-y-1">
                <QrCode size={24} />
                Verify Sample Certificate
            </Link>
        </div>
    </section>
);

const PricingSection = () => (
    <section className="py-20 px-6 relative z-10">
        <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">Simple, Transparent Pricing</h2>
                <p className="text-slate-400">Choose the plan that fits your institution</p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
                <PricingCard title="Free" price="$0" features={["Read-only verification", "Unlimited verifications", "Public verification portal", "QR code scanning"]} cta="Start Verifying" />
                <PricingCard title="Pro" price="$99" period="/month" features={["Everything in Free", "Certificate issuance", "IPFS storage included", "Up to 500 certificates/month", "Email support"]} cta="Get Started" highlighted />
                <PricingCard title="Enterprise" price="Custom" features={["Everything in Pro", "Unlimited certificates", "Branded verification portal", "Custom domain", "Dedicated support", "SLA guarantee"]} cta="Contact Sales" />
            </div>
        </div>
    </section>
);

const FAQSection = () => {
    const [openIndex, setOpenIndex] = useState(null);
    const faqs = [
        { q: "Do I need to pay gas fees?", a: "We batch certificate anchoring on Polygon to minimize gas costs. Enterprise plans include gas fees." },
        { q: "Is student data private?", a: "Yes. Only certificate hashes are stored on-chain. Personal data remains in our encrypted database." },
        { q: "Can students sign up on their own?", a: "No. Only staff can create student accounts to maintain institutional control." },
        { q: "What blockchain do you use?", a: "We use Polygon (Matic) for fast, low-cost transactions while maintaining Ethereum-level security." },
    ];

    return (
        <section className="py-20 px-6 relative z-10 bg-white/5">
            <div className="max-w-3xl mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">Frequently Asked Questions</h2>
                </div>
                <div className="space-y-4">
                    {faqs.map((faq, i) => (
                        <div key={i} className="bg-slate-900/50 border border-white/10 rounded-xl overflow-hidden">
                            <button onClick={() => setOpenIndex(openIndex === i ? null : i)} className="w-full p-6 text-left flex items-center justify-between hover:bg-white/5 transition-colors">
                                <span className="font-semibold text-lg">{faq.q}</span>
                                <ChevronDown className={`transition-transform ${openIndex === i ? 'rotate-180' : ''}`} />
                            </button>
                            {openIndex === i && (
                                <div className="px-6 pb-6 text-slate-400">
                                    {faq.a}
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

const Footer = () => (
    <footer className="py-12 px-6 border-t border-white/10 relative z-10">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-8">
            <div>
                <div className="flex items-center gap-2 mb-4">
                    <ShieldCheck className="text-indigo-400" size={24} />
                    <span className="font-bold text-xl">VerifyCert</span>
                </div>
                <p className="text-slate-500 text-sm">Blockchain-powered academic certificate verification</p>
            </div>
            <div>
                <h4 className="font-semibold mb-4">Product</h4>
                <ul className="space-y-2 text-slate-400 text-sm">
                    <li><Link to="/verify" className="hover:text-white transition-colors">Verify Certificate</Link></li>
                    <li><Link to="/signup" className="hover:text-white transition-colors">Staff Signup</Link></li>
                    <li><Link to="/login" className="hover:text-white transition-colors">Login</Link></li>
                </ul>
            </div>
            <div>
                <h4 className="font-semibold mb-4">Resources</h4>
                <ul className="space-y-2 text-slate-400 text-sm">
                    <li><a href="#" className="hover:text-white transition-colors">Documentation</a></li>
                    <li><a href="#" className="hover:text-white transition-colors">API Reference</a></li>
                    <li><a href="#" className="hover:text-white transition-colors">Support</a></li>
                </ul>
            </div>
            <div>
                <h4 className="font-semibold mb-4">Legal</h4>
                <ul className="space-y-2 text-slate-400 text-sm">
                    <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
                    <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
                    <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
                </ul>
            </div>
        </div>
        <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-white/10 text-center text-slate-500 text-sm">
            © 2024 VerifyCert. All rights reserved.
        </div>
    </footer>
);

const FeatureCard = ({ icon, title, description }) => (
    <div className="p-8 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors backdrop-blur-sm">
        <div className="mb-6 p-4 bg-white/5 rounded-xl inline-block">{icon}</div>
        <h3 className="text-xl font-bold mb-3">{title}</h3>
        <p className="text-slate-400 leading-relaxed">{description}</p>
    </div>
);

const StepCard = ({ number, title, description, icon }) => (
    <div className="relative">
        <div className="bg-gradient-to-br from-indigo-600 to-purple-600 text-white rounded-2xl p-8 shadow-xl">
            <div className="flex items-center gap-4 mb-4">
                <div className="h-12 w-12 rounded-full bg-white/20 flex items-center justify-center text-2xl font-bold">{number}</div>
                <div className="p-2 bg-white/10 rounded-lg">{icon}</div>
            </div>
            <h3 className="text-xl font-bold mb-3">{title}</h3>
            <p className="text-indigo-100 leading-relaxed">{description}</p>
        </div>
    </div>
);

const UseCaseCard = ({ icon, title, description }) => (
    <div className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all hover:-translate-y-1">
        <div className="mb-4">{icon}</div>
        <h3 className="text-lg font-bold mb-2">{title}</h3>
        <p className="text-slate-400 text-sm">{description}</p>
    </div>
);

const PricingCard = ({ title, price, period, features, cta, highlighted }) => (
    <div className={`p-8 rounded-2xl border transition-all hover:-translate-y-1 ${highlighted ? 'bg-gradient-to-br from-indigo-600/20 to-purple-600/20 border-indigo-500/50 shadow-xl shadow-indigo-500/20' : 'bg-white/5 border-white/10'}`}>
        <h3 className="text-2xl font-bold mb-2">{title}</h3>
        <div className="mb-6">
            <span className="text-4xl font-bold">{price}</span>
            {period && <span className="text-slate-400">{period}</span>}
        </div>
        <ul className="space-y-3 mb-8">
            {features.map((f, i) => (
                <li key={i} className="flex items-start gap-2 text-slate-300">
                    <CheckCircle size={20} className="text-green-400 flex-shrink-0 mt-0.5" />
                    <span>{f}</span>
                </li>
            ))}
        </ul>
        <button className={`w-full py-3 rounded-xl font-semibold transition-all ${highlighted ? 'bg-indigo-600 hover:bg-indigo-500 text-white' : 'bg-white/10 hover:bg-white/20 text-white'}`}>
            {cta}
        </button>
    </div>
);

export default LandingPage;
