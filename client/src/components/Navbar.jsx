import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShieldCheck, Menu, X } from 'lucide-react';

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Close mobile menu when route changes
    useEffect(() => {
        setIsMobileMenuOpen(false);
    }, [location]);

    // Prevent body scroll when mobile menu is open
    useEffect(() => {
        if (isMobileMenuOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isMobileMenuOpen]);

    const navLinks = [
        { to: '/verify', label: 'Verify Certificate', primary: true },
        { to: '/login', label: 'Login', primary: false },
        { to: '/signup', label: 'Staff Signup', primary: false }
    ];

    return (
        <>
            <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
                isScrolled 
                    ? 'bg-slate-900/80 backdrop-blur-xl border-b border-white/10 shadow-lg' 
                    : 'bg-transparent'
            }`}>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-20">
                        {/* Logo */}
                        <Link to="/" className="flex items-center gap-3 group">
                            <div className="relative">
                                <div className="absolute inset-0 bg-indigo-500 rounded-xl blur-lg opacity-50 group-hover:opacity-75 transition-opacity" />
                                <div className="relative bg-gradient-to-br from-indigo-600 to-cyan-600 p-2.5 rounded-xl">
                                    <ShieldCheck className="w-6 h-6 text-white" />
                                </div>
                            </div>
                            <span className="text-xl font-bold bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">
                                VerifyCert
                            </span>
                        </Link>

                        {/* Desktop Navigation */}
                        <div className="hidden md:flex items-center gap-2">
                            {navLinks.map((link) => (
                                link.primary ? (
                                    <Link
                                        key={link.to}
                                        to={link.to}
                                        className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-semibold transition-all shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 hover:-translate-y-0.5"
                                    >
                                        {link.label}
                                    </Link>
                                ) : (
                                    <Link
                                        key={link.to}
                                        to={link.to}
                                        className="px-6 py-2.5 text-slate-300 hover:text-white transition-colors font-medium"
                                    >
                                        {link.label}
                                    </Link>
                                )
                            ))}
                        </div>

                        {/* Mobile Menu Button */}
                        <button
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            className="md:hidden p-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 transition-colors"
                            aria-label="Toggle menu"
                        >
                            {isMobileMenuOpen ? (
                                <X className="w-6 h-6 text-white" />
                            ) : (
                                <Menu className="w-6 h-6 text-white" />
                            )}
                        </button>
                    </div>
                </div>
            </nav>

            {/* Mobile Menu Overlay */}
            {isMobileMenuOpen && (
                <div 
                    className="fixed inset-0 z-40 md:hidden animate-fade-in"
                    onClick={() => setIsMobileMenuOpen(false)}
                >
                    <div className="absolute inset-0 mobile-menu-overlay" />
                </div>
            )}

            {/* Mobile Menu */}
            <div className={`fixed top-20 right-0 bottom-0 w-80 max-w-[85vw] z-50 md:hidden transition-transform duration-300 ${
                isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
            }`}>
                <div className="h-full bg-slate-900/95 backdrop-blur-xl border-l border-white/10 shadow-2xl">
                    <div className="flex flex-col p-6 gap-4">
                        {/* Mobile Menu Header */}
                        <div className="pb-4 border-b border-white/10">
                            <h3 className="text-lg font-semibold text-white">Navigation</h3>
                        </div>

                        {/* Mobile Menu Links */}
                        <div className="flex flex-col gap-3">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.to}
                                    to={link.to}
                                    className={`px-6 py-4 rounded-xl font-semibold transition-all ${
                                        link.primary
                                            ? 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-500/25'
                                            : 'bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white border border-white/10'
                                    }`}
                                >
                                    {link.label}
                                </Link>
                            ))}
                        </div>

                        {/* Mobile Menu Footer */}
                        <div className="mt-auto pt-6 border-t border-white/10">
                            <div className="flex items-center gap-3 px-4 py-3 bg-white/5 rounded-xl border border-white/10">
                                <div className="relative">
                                    <div className="absolute inset-0 bg-cyan-500 rounded-lg blur-md opacity-50" />
                                    <div className="relative bg-gradient-to-br from-cyan-600 to-indigo-600 p-2 rounded-lg">
                                        <ShieldCheck className="w-5 h-5 text-white" />
                                    </div>
                                </div>
                                <div>
                                    <p className="text-sm font-semibold text-white">VerifyCert</p>
                                    <p className="text-xs text-slate-400">Blockchain Verification</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Navbar;
