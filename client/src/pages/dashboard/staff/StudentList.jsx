import React from 'react';
import { Search, Filter, MoreVertical, Download } from 'lucide-react';

const StudentList = () => {
    const students = [
        { id: 1, name: 'Alex Johnson', roll: 'CS2024001', course: 'B.Tech CS', email: 'alex@uni.edu', status: 'Active' },
        { id: 2, name: 'Sarah Williams', roll: 'CS2024002', course: 'B.Tech CS', email: 'sarah@uni.edu', status: 'Active' },
        { id: 3, name: 'Michael Brown', roll: 'ME2024045', course: 'B.Tech ME', email: 'mike@uni.edu', status: 'Inactive' },
        { id: 4, name: 'Emily Davis', roll: 'MB2024012', course: 'MBA', email: 'emily@uni.edu', status: 'Active' },
    ];

    return (
        <div>
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-3xl font-bold mb-2">Student Directory</h1>
                    <p className="text-slate-400">Manage registered students and their account status.</p>
                </div>
                <button className="bg-white/5 hover:bg-white/10 border border-white/10 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors">
                    <Download size={18} />
                    Export CSV
                </button>
            </div>

            {/* Filters */}
            <div className="flex gap-4 mb-6">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={20} />
                    <input
                        type="text"
                        placeholder="Search by name or roll number..."
                        className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                    />
                </div>
                <button className="bg-white/5 border border-white/10 px-4 rounded-xl flex items-center gap-2 hover:bg-white/10 transition-colors">
                    <Filter size={20} />
                    Filters
                </button>
            </div>

            {/* Table */}
            <div className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-white/5 text-slate-400 text-xs uppercase tracking-wider">
                        <tr>
                            <th className="p-6 font-medium">Student Name</th>
                            <th className="p-6 font-medium">Roll Number</th>
                            <th className="p-6 font-medium">Course</th>
                            <th className="p-6 font-medium">Status</th>
                            <th className="p-6 font-medium text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                        {students.map((student) => (
                            <tr key={student.id} className="hover:bg-white/5 transition-colors">
                                <td className="p-6">
                                    <div>
                                        <p className="font-semibold text-white">{student.name}</p>
                                        <p className="text-xs text-slate-500">{student.email}</p>
                                    </div>
                                </td>
                                <td className="p-6 text-slate-300">{student.roll}</td>
                                <td className="p-6 text-slate-300">{student.course}</td>
                                <td className="p-6">
                                    <span className={`px-3 py-1 rounded-full text-xs font-medium border ${student.status === 'Active'
                                        ? 'bg-green-500/10 text-green-400 border-green-500/20'
                                        : 'bg-slate-500/10 text-slate-400 border-slate-500/20'
                                        }`}>
                                        {student.status}
                                    </span>
                                </td>
                                <td className="p-6 text-right">
                                    <button className="p-2 hover:bg-white/10 rounded-lg transition-colors text-slate-400 hover:text-white">
                                        <MoreVertical size={18} />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default StudentList;
