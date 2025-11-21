import React from 'react';
import { User, Mail, GraduationCap, Calendar } from 'lucide-react';

const StudentProfile = () => {
    return (
        <div className="max-w-3xl mx-auto">
            <div className="mb-8">
                <h1 className="text-3xl font-bold mb-2">My Profile</h1>
                <p className="text-slate-400">Your registered student details.</p>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-2xl p-8">
                <div className="flex items-center gap-6 mb-8">
                    <div className="h-24 w-24 rounded-full bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center text-3xl font-bold text-white shadow-lg shadow-cyan-500/20">
                        AJ
                    </div>
                    <div>
                        <h2 className="text-2xl font-bold">Alex Johnson</h2>
                        <p className="text-cyan-400 font-medium">B.Tech Computer Science</p>
                    </div>
                </div>

                <div className="grid gap-6">
                    <div className="p-4 bg-slate-900/50 rounded-xl border border-white/5 flex items-center gap-4">
                        <div className="p-3 bg-white/5 rounded-lg">
                            <GraduationCap className="text-indigo-400" size={24} />
                        </div>
                        <div>
                            <p className="text-xs text-slate-500 uppercase tracking-wider">Roll Number</p>
                            <p className="font-semibold">CS2024001</p>
                        </div>
                    </div>

                    <div className="p-4 bg-slate-900/50 rounded-xl border border-white/5 flex items-center gap-4">
                        <div className="p-3 bg-white/5 rounded-lg">
                            <Mail className="text-purple-400" size={24} />
                        </div>
                        <div>
                            <p className="text-xs text-slate-500 uppercase tracking-wider">Email Address</p>
                            <p className="font-semibold">alex.johnson@university.edu</p>
                        </div>
                    </div>

                    <div className="p-4 bg-slate-900/50 rounded-xl border border-white/5 flex items-center gap-4">
                        <div className="p-3 bg-white/5 rounded-lg">
                            <Calendar className="text-green-400" size={24} />
                        </div>
                        <div>
                            <p className="text-xs text-slate-500 uppercase tracking-wider">Admission Year</p>
                            <p className="font-semibold">2020</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default StudentProfile;
