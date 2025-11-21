import React from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { ShieldCheck, PlusCircle, FileText, Users, LogOut, LayoutDashboard, UserPlus, Activity, Settings, User, GraduationCap } from 'lucide-react';

const DashboardLayout = () => {
    const location = useLocation();
    const navigate = useNavigate();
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

    return (
        <div className="min-h-screen bg-slate-900 text-white font-inter flex">
            {/* Sidebar */}
            <aside className="w-64 border-r border-white/10 bg-slate-900/50 backdrop-blur-xl fixed h-full z-10 flex flex-col">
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
                            className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${isActive(item.path)
                                ? isStaff ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/25' : 'bg-cyan-600 text-white shadow-lg shadow-cyan-500/25'
                                : 'text-slate-400 hover:bg-white/5 hover:text-white'
                                }`}
                        >
                            <item.icon size={20} />
                            <span className="font-medium">{item.label}</span>
                        </Link>
                    ))}
                </nav>

                <div className="p-4 border-t border-white/10">
                    <button
                        onClick={handleLogout}
                        className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:bg-red-500/10 hover:text-red-400 w-full transition-colors"
                    >
                        <LogOut size={20} />
                        <span className="font-medium">Logout</span>
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 ml-64 p-8">
                <Outlet />
            </main>
        </div>
    );
};

export default DashboardLayout;
