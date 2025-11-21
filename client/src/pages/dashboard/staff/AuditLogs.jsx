import React from 'react';
import { Clock, FileCheck, UserPlus, AlertTriangle } from 'lucide-react';

const AuditLogs = () => {
    const logs = [
        { id: 1, action: 'Certificate Issued', user: 'Admin Staff (ID: 882)', details: 'Issued to Alex Johnson (CS2024001)', time: '2 mins ago', icon: FileCheck, color: 'text-green-400', bg: 'bg-green-500/10' },
        { id: 2, action: 'New Student Registered', user: 'Admin Staff (ID: 882)', details: 'Registered Jane Smith (CS2024002)', time: '1 hour ago', icon: UserPlus, color: 'text-indigo-400', bg: 'bg-indigo-500/10' },
        { id: 3, action: 'Certificate Revoked', user: 'Super Admin', details: 'Revoked CERT-REV-01 due to error', time: '5 hours ago', icon: AlertTriangle, color: 'text-red-400', bg: 'bg-red-500/10' },
        { id: 4, action: 'System Login', user: 'Admin Staff (ID: 882)', details: 'Successful login from IP 192.168.1.1', time: '6 hours ago', icon: Clock, color: 'text-slate-400', bg: 'bg-slate-500/10' },
    ];

    return (
        <div className="max-w-4xl mx-auto">
            <div className="mb-8">
                <h1 className="text-3xl font-bold mb-2">System Audit Logs</h1>
                <p className="text-slate-400">Immutable record of all administrative actions.</p>
            </div>

            <div className="relative border-l border-white/10 ml-4 space-y-8">
                {logs.map((log) => (
                    <div key={log.id} className="relative pl-8">
                        <div className={`absolute -left-3 top-1 h-6 w-6 rounded-full border-4 border-[#0f172a] ${log.bg} flex items-center justify-center`}>
                            <div className={`h-2 w-2 rounded-full ${log.color.replace('text-', 'bg-')}`} />
                        </div>
                        <div className="bg-white/5 border border-white/10 rounded-xl p-6 hover:bg-white/10 transition-colors">
                            <div className="flex items-start justify-between mb-2">
                                <div className="flex items-center gap-2">
                                    <log.icon className={`w-5 h-5 ${log.color}`} />
                                    <h3 className="font-bold text-lg">{log.action}</h3>
                                </div>
                                <span className="text-xs text-slate-500 font-mono">{log.time}</span>
                            </div>
                            <p className="text-slate-300 mb-2">{log.details}</p>
                            <p className="text-xs text-slate-500">Performed by: <span className="text-indigo-400">{log.user}</span></p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default AuditLogs;
