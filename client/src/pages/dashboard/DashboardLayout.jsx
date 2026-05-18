import React, { useState, useEffect } from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { ShieldCheck, PlusCircle, FileText, Users, LogOut, LayoutDashboard, UserPlus, Activity, Settings, User, GraduationCap, Menu, X } from 'lucide-react';

const SidebarContent = ({ isStaff, navItems, isActive, handleLogout }) => (
    <>
        <div className="p-6 border-b border-white/10">
            <Link to="/" className="flex items-center gap-2">
                <div className={`p-2 rounded-lg ${isStaff ? 'bg-indigo-600' : 'bg-cyan-600'}`}>
                    {isStaff ? <ShieldCheck className="w-6 h-6 text-white" /> : <GraduationCap className="w-6 h-6 text-white" />}
                </div>
                <div>
                    <span className="text-xl font-bold block leading-none">VerifyCert</span>
                    <span className="text-xs text-slate-400 font-medium">{isStaff ? 'Staff Portal' : 'Student Portal'}</span>
                </div>
            </Link>
        </div>

        <nav className="p-4 space-y-2 flex-1 overflow-y-auto">
            {navItems.map((item) => (
                <Link
                    key={item.path}
                    to={item.path}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                        isActive(item.path)
                            ? isStaff
                                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/25'
                                : 'bg-cyan-600 text-white shadow-lg shadow-cyan-500/25'
                            : 'text-slate-400 hover:text-white hover:bg-white/5'
                    }`}
                >
                    <item.icon className="w-5 h-5" />
                    <span className="font-medium">{item.label}</span>
                </Link>
            ))}
        </nav>

        <div className="p-4 border-t border-white/10">
            <button
                onClick={handleLogout}
                className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-400 hover:text-red-300 hover:bg-red-500/10 transition-all"
            >
                <LogOut className="w-5 h-5" />
                <span className="font-medium">Logout</span>
            </button>
        </div>
    </>
);

const DashboardLayout = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const isStaff = location.pathname.includes('/staff');

    const isActive = (path) => location.pathname === path || (path !== '/dashboard/staff' && path !== '/dashboard/student' && location.pathname.startsWith(path));

    const staffNavItems = [
        { path: '/dashboard/staff', icon: LayoutDashboard, label: 'Overview' },
        { path: '/dashboard/staff/issue', icon: PlusCircle, label: 'Issue Certificate' },
        { path: '/dashboard/staff/certificates', icon: FileText, label: 'Issued Certificates' },
        { path: '/dashboard/staff/students', icon: Users, label: 'Student Directory' },
        { path: '/dashboard/staff/new-student', icon: UserPlus, label: 'Register Student' },
        { path: '/dashboard/staff/audit', icon: Activity, label: 'Audit Logs' },
        { path: '/dashboard/staff/settings', icon: Settings, label: 'Settings' },
    ];

    const studentNavItems = [
        { path: '/dashboard/student', icon: FileText, label: 'My Certificates' },
        { path: '/dashboard/student/profile', icon: User, label: 'My Profile' },
    ];

    const navItems = isStaff ? staffNavItems : studentNavItems;

    const handleLogout = () => {
        navigate('/login');
    };

    // Close mobile menu when route changes
    useEffect(() => {
        // eslint-disable-next-line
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

    return (
        <div className="min-h-screen bg-slate-900 text-white font-inter flex">
            {/* Desktop Sidebar */}
            <aside className="hidden lg:flex w-64 border-r border-white/10 bg-slate-900/50 backdrop-blur-xl fixed h-full z-10 flex-col">
                <SidebarContent isStaff={isStaff} navItems={navItems} isActive={isActive} handleLogout={handleLogout} />
            </aside>

            {/* Mobile Header */}
            <div className="lg:hidden fixed top-0 left-0 right-0 z-50 bg-slate-900/90 backdrop-blur-xl border-b border-white/10">
                <div className="flex items-center justify-between p-4">
                    <Link to="/" className="flex items-center gap-2">
                        <div className={`p-2 rounded-lg ${isStaff ? 'bg-indigo-600' : 'bg-cyan-600'}`}>
                            {isStaff ? <ShieldCheck className="w-5 h-5 text-white" /> : <GraduationCap className="w-5 h-5 text-white" />}
                        </div>
                        <div>
                            <span className="text-lg font-bold block leading-none">VerifyCert</span>
                            <span className="text-xs text-slate-400 font-medium">{isStaff ? 'Staff' : 'Student'}</span>
                        </div>
                    </Link>
                    <button
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        className="p-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 transition-colors"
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

            {/* Mobile Menu Overlay */}
            {isMobileMenuOpen && (
                <div 
                    className="fixed inset-0 z-40 lg:hidden animate-fade-in"
                    onClick={() => setIsMobileMenuOpen(false)}
                >
                    <div className="absolute inset-0 mobile-menu-overlay" />
                </div>
            )}

            {/* Mobile Sidebar */}
            <aside className={`lg:hidden fixed top-16 right-0 bottom-0 w-80 max-w-[85vw] z-50 transition-transform duration-300 ${
                isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
            }`}>
                <div className="h-full bg-slate-900/95 backdrop-blur-xl border-l border-white/10 shadow-2xl flex flex-col">
                    <SidebarContent isStaff={isStaff} navItems={navItems} isActive={isActive} handleLogout={handleLogout} />
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 lg:ml-64 min-h-screen">
                <div className="pt-16 lg:pt-0">
                    <Outlet />
                </div>
            </main>
        </div>
    );
};

export default DashboardLayout;
