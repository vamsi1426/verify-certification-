import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, LogIn, UserPlus } from 'lucide-react';

const Navbar = () => {
    return (
        <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4">
            <div className="max-w-7xl mx-auto bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl px-6 py-3 flex items-center justify-between shadow-xl">

                {/* Logo */}
                <Link to="/" className="flex items-center gap-2 group">
                    <div className="p-2 bg-indigo-600 rounded-lg group-hover:bg-indigo-500 transition-colors">
                        <ShieldCheck className="w-6 h-6 text-white" />
                    </div>
                    <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-300">
                        VerifyCert
                    </span>
                </Link>

                {/* Actions */}
                <div className="flex items-center gap-4">
                    <Link
                        to="/verify"
                        className="hidden md:flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-indigo-600/80 hover:bg-indigo-600 rounded-lg transition-all hover:shadow-lg hover:shadow-indigo-500/25 border border-indigo-500/50"
                    >
                        <ShieldCheck className="w-4 h-4" />
                        Verify Certificate
                    </Link>

                    <div className="h-6 w-px bg-white/10 hidden md:block" />

                    <Link
                        to="/login"
                        className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-300 hover:text-white transition-colors"
                    >
                        <LogIn className="w-4 h-4" />
                        Login
                    </Link>

                    <Link
                        to="/signup"
                        className="hidden md:flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-300 hover:text-white transition-colors"
                    >
                        <UserPlus className="w-4 h-4" />
                        Staff Signup
                    </Link>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
