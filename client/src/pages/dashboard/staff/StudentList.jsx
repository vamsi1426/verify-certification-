
import React, { useState, useEffect, useCallback } from 'react';
import { Search, Filter, Download, MoreVertical, UserPlus, Trash2, AlertTriangle, X, Pin, Edit, Mail } from 'lucide-react';
import { studentAPI } from '../../../services/api';

const StudentList = () => {
    const [students, setStudents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [filters] = useState({
        branch: '',
        section: ''
    });
    const [activeMenu, setActiveMenu] = useState(null);
    const [deleteModal, setDeleteModal] = useState({ show: false, student: null });
    const [editModal, setEditModal] = useState({ show: false, student: null });
    const [pinnedStudents, setPinnedStudents] = useState(() => {
        const saved = localStorage.getItem('pinnedStudents');
        return saved ? JSON.parse(saved) : [];
    });

    const fetchStudents = useCallback(async (search = '', currentFilters = filters) => {
        try {
            setLoading(true);
            const params = {
                search,
                ...currentFilters
            };
            const { data } = await studentAPI.getAll(params);
            setStudents(data.students);
        } catch (error) {
            console.error('Failed to fetch students:', error);
        } finally {
            setLoading(false);
        }
    }, [filters]);

    // Debounced search effect
    useEffect(() => {
        const timer = setTimeout(() => {
            fetchStudents(searchTerm);
        }, 500);

        return () => clearTimeout(timer);
    }, [fetchStudents, searchTerm]);

    const handleSearchChange = (e) => {
        setSearchTerm(e.target.value);
    };

    const handleDeleteClick = (student) => {
        setDeleteModal({ show: true, student });
        setActiveMenu(null);
    };

    const handleEditClick = (student) => {
        setEditModal({ show: true, student });
        setActiveMenu(null);
    };

    const togglePin = (studentId) => {
        let newPinned;
        if (pinnedStudents.includes(studentId)) {
            newPinned = pinnedStudents.filter(id => id !== studentId);
        } else {
            newPinned = [...pinnedStudents, studentId];
        }
        setPinnedStudents(newPinned);
        localStorage.setItem('pinnedStudents', JSON.stringify(newPinned));
        setActiveMenu(null);
    };

    const confirmDelete = async () => {
        if (!deleteModal.student) return;

        try {
            await studentAPI.delete(deleteModal.student._id);
            setDeleteModal({ show: false, student: null });
            fetchStudents(searchTerm); // Refresh list
        } catch (error) {
            console.error('Failed to delete student:', error);
            alert('Failed to delete student. Please try again.');
        }
    };

    const handleEditSubmit = async (e) => {
        e.preventDefault();
        try {
            const { _id, name, email, rollNumber, course, branch } = editModal.student;
            await studentAPI.update(_id, { name, email, rollNumber, course, branch });
            setEditModal({ show: false, student: null });
            fetchStudents(searchTerm);
        } catch (error) {
            console.error('Failed to update student:', error);
            alert('Failed to update student.');
        }
    };

    // Sort students: Pinned first (Memoized for performance)
    const sortedStudents = React.useMemo(() => {
        return [...students].sort((a, b) => {
            const isAPinned = pinnedStudents.includes(a._id);
            const isBPinned = pinnedStudents.includes(b._id);
            if (isAPinned && !isBPinned) return -1;
            if (!isAPinned && isBPinned) return 1;
            return 0;
        });
    }, [students, pinnedStudents]);

    return (
        <div>
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-bold mb-2">Student Directory</h1>
                    <p className="text-slate-400">Manage registered students and their account status.</p>
                </div>
                <div className="flex gap-3">
                    <button className="flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg transition-colors">
                        <Download size={18} />
                        Export CSV
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg transition-colors">
                        <Filter size={18} />
                        Filters
                    </button>
                </div>
            </div>

            {/* Search Bar */}
            <div className="bg-white/5 border border-white/10 rounded-xl p-4 mb-6">
                <div className="relative">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                    <input 
                        type="text" 
                        placeholder="Search by name or roll number..." 
                        value={searchTerm}
                        onChange={handleSearchChange}
                        className="w-full bg-slate-900/50 border border-white/10 rounded-lg pl-12 pr-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                    />
                </div>
            </div>

            {/* Student List Table */}
            <div className="bg-white/5 border border-white/10 rounded-xl overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="bg-white/5 border-b border-white/10">
                                <th className="text-left py-4 px-6 text-xs font-medium text-slate-400 uppercase tracking-wider">Student Name</th>
                                <th className="text-left py-4 px-6 text-xs font-medium text-slate-400 uppercase tracking-wider">Roll Number</th>
                                <th className="text-left py-4 px-6 text-xs font-medium text-slate-400 uppercase tracking-wider">Course</th>
                                <th className="text-left py-4 px-6 text-xs font-medium text-slate-400 uppercase tracking-wider">Branch</th>
                                <th className="text-right py-4 px-6 text-xs font-medium text-slate-400 uppercase tracking-wider">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/10">
                            {loading ? (
                                <tr>
                                    <td colSpan="5" className="text-center py-8 text-slate-400">Loading students...</td>
                                </tr>
                            ) : sortedStudents.length === 0 ? (
                                <tr>
                                    <td colSpan="5" className="text-center py-8 text-slate-400">No students found.</td>
                                </tr>
                            ) : (
                                sortedStudents.map((student) => (
                                    <tr key={student._id} className={`hover:bg-white/5 transition-colors group ${pinnedStudents.includes(student._id) ? 'bg-indigo-500/5' : ''}`}>
                                        <td className="py-4 px-6">
                                            <div className="flex items-center gap-3">
                                                {pinnedStudents.includes(student._id) && <Pin size={14} className="text-indigo-400 rotate-45" />}
                                                <div>
                                                    <p className="font-medium text-white">{student.name}</p>
                                                    <p className="text-sm text-slate-400">{student.email}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="py-4 px-6 text-slate-300">{student.rollNumber}</td>
                                        <td className="py-4 px-6 text-slate-300">{student.course}</td>
                                        <td className="py-4 px-6 text-slate-300">{student.branch}</td>
                                        <td className="py-4 px-6 text-right relative">
                                            <button 
                                                onClick={() => setActiveMenu(activeMenu === student._id ? null : student._id)}
                                                className="p-2 hover:bg-white/10 rounded-lg transition-colors text-slate-400 hover:text-white"
                                            >
                                                <MoreVertical size={18} />
                                            </button>
                                            
                                            {/* Dropdown Menu */}
                                            {activeMenu === student._id && (
                                                <div className="absolute right-8 top-12 w-48 bg-slate-900 border border-white/10 rounded-xl shadow-xl z-10 overflow-hidden">
                                                    <button 
                                                        onClick={() => togglePin(student._id)}
                                                        className="w-full text-left px-4 py-3 text-sm text-slate-300 hover:bg-white/5 flex items-center gap-2 transition-colors"
                                                    >
                                                        <Pin size={16} className={pinnedStudents.includes(student._id) ? 'fill-indigo-500 text-indigo-500' : ''} />
                                                        {pinnedStudents.includes(student._id) ? 'Unpin Student' : 'Pin to Top'}
                                                    </button>
                                                    <button 
                                                        onClick={() => handleEditClick(student)}
                                                        className="w-full text-left px-4 py-3 text-sm text-slate-300 hover:bg-white/5 flex items-center gap-2 transition-colors"
                                                    >
                                                        <Edit size={16} />
                                                        Edit Details
                                                    </button>
                                                    <a 
                                                        href={`mailto:${student.email}`}
                                                        className="w-full text-left px-4 py-3 text-sm text-slate-300 hover:bg-white/5 flex items-center gap-2 transition-colors"
                                                    >
                                                        <Mail size={16} />
                                                        Send Email
                                                    </a>
                                                    <div className="h-px bg-white/10 my-1"></div>
                                                    <button 
                                                        onClick={() => handleDeleteClick(student)}
                                                        className="w-full text-left px-4 py-3 text-sm text-red-400 hover:bg-red-500/10 flex items-center gap-2 transition-colors"
                                                    >
                                                        <Trash2 size={16} />
                                                        Delete Student
                                                    </button>
                                                </div>
                                            )}
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Edit Modal */}
            {editModal.show && (
                <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                    <div className="bg-slate-900 border border-white/10 rounded-2xl p-8 max-w-lg w-full relative">
                        <button 
                            onClick={() => setEditModal({ show: false, student: null })}
                            className="absolute top-4 right-4 text-slate-400 hover:text-white"
                        >
                            <X size={24} />
                        </button>
                        
                        <h3 className="text-xl font-bold mb-6">Edit Student Details</h3>
                        
                        <form onSubmit={handleEditSubmit} className="space-y-4">
                            <div>
                                <label className="text-sm text-slate-400 block mb-1">Full Name</label>
                                <input 
                                    type="text" 
                                    value={editModal.student.name} 
                                    onChange={(e) => setEditModal({ ...editModal, student: { ...editModal.student, name: e.target.value } })}
                                    className="w-full bg-slate-800 border border-white/10 rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 outline-none"
                                />
                            </div>
                            <div>
                                <label className="text-sm text-slate-400 block mb-1">Email Address</label>
                                <input 
                                    type="email" 
                                    value={editModal.student.email} 
                                    onChange={(e) => setEditModal({ ...editModal, student: { ...editModal.student, email: e.target.value } })}
                                    className="w-full bg-slate-800 border border-white/10 rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 outline-none"
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="text-sm text-slate-400 block mb-1">Roll Number</label>
                                    <input 
                                        type="text" 
                                        value={editModal.student.rollNumber} 
                                        onChange={(e) => setEditModal({ ...editModal, student: { ...editModal.student, rollNumber: e.target.value } })}
                                        className="w-full bg-slate-800 border border-white/10 rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 outline-none"
                                    />
                                </div>
                                <div>
                                    <label className="text-sm text-slate-400 block mb-1">Branch</label>
                                    <input 
                                        type="text" 
                                        value={editModal.student.branch} 
                                        onChange={(e) => setEditModal({ ...editModal, student: { ...editModal.student, branch: e.target.value } })}
                                        className="w-full bg-slate-800 border border-white/10 rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 outline-none"
                                    />
                                </div>
                            </div>

                            <div className="pt-4 grid grid-cols-2 gap-4">
                                <button 
                                    type="button"
                                    onClick={() => setEditModal({ show: false, student: null })}
                                    className="bg-white/5 hover:bg-white/10 border border-white/10 text-white font-bold py-3 rounded-xl transition-all"
                                >
                                    Cancel
                                </button>
                                <button 
                                    type="submit"
                                    className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-3 rounded-xl transition-all"
                                >
                                    Save Changes
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Delete Confirmation Modal */}
            {deleteModal.show && (
                <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                    <div className="bg-slate-900 border border-white/10 rounded-2xl p-8 max-w-md w-full relative">
                        <button 
                            onClick={() => setDeleteModal({ show: false, student: null })}
                            className="absolute top-4 right-4 text-slate-400 hover:text-white"
                        >
                            <X size={24} />
                        </button>
                        
                        <div className="w-16 h-16 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                            <AlertTriangle className="text-red-500" size={32} />
                        </div>

                        <h3 className="text-xl font-bold mb-2 text-center">Delete Student Account?</h3>
                        <p className="text-center text-slate-400 mb-8">
                            Are you sure you want to delete <strong>{deleteModal.student?.name}</strong>? This action cannot be undone and will permanently remove their data from the database.
                        </p>

                        <div className="grid grid-cols-2 gap-4">
                            <button 
                                onClick={() => setDeleteModal({ show: false, student: null })}
                                className="bg-white/5 hover:bg-white/10 border border-white/10 text-white font-bold py-3 rounded-xl transition-all"
                            >
                                No, Cancel
                            </button>
                            <button 
                                onClick={confirmDelete}
                                className="bg-red-600 hover:bg-red-500 text-white font-bold py-3 rounded-xl transition-all"
                            >
                                Yes, Delete
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default StudentList;
