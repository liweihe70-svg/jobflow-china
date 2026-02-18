import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { applicationService } from '@/src/services/application-service';
import type { Application } from '@/src/services/application-service';

const tabs = [
    { id: 'all', label: '全部' },
    { id: 'interview', label: '待面试' },
    { id: 'sent', label: '已投递' },
    { id: 'rejected', label: '不合适' },
];

export default function Applications() {
    const [activeTab, setActiveTab] = useState('all');
    const [applications, setApplications] = useState<Application[]>([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        loadApplications();
    }, []);

    /**
     * 从 API 加载投递记录
     */
    const loadApplications = async () => {
        setLoading(true);
        try {
            const data = await applicationService.getApplications();
            setApplications(data);
        } catch (err) {
            console.error('Failed to load applications:', err);
        } finally {
            setLoading(false);
        }
    };

    const filteredApps = activeTab === 'all'
        ? applications
        : applications.filter(app => {
            if (activeTab === 'interview') return app.statusType === 'interview' || app.statusType === 'offer';
            if (activeTab === 'sent') return app.statusType === 'sent' || app.statusType === 'viewed';
            if (activeTab === 'rejected') return app.statusType === 'rejected';
            return true;
        });

    const getStatusColor = (type: string) => {
        switch (type) {
            case 'interview': return 'text-orange-500 bg-orange-50 dark:bg-orange-500/10 border-orange-100 dark:border-orange-500/20';
            case 'offer': return 'text-green-500 bg-green-50 dark:bg-green-500/10 border-green-100 dark:border-green-500/20';
            case 'rejected': return 'text-slate-500 bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700';
            case 'viewed': return 'text-primary bg-blue-50 dark:bg-blue-500/10 border-blue-100 dark:border-blue-500/20';
            default: return 'text-slate-600 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700';
        }
    };

    /**
     * 格式化投递日期为友好文本
     */
    const formatDate = (dateStr: string) => {
        const date = new Date(dateStr);
        const now = new Date();
        const diffDays = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24));
        if (diffDays === 0) return '今天';
        if (diffDays === 1) return '昨天';
        if (diffDays < 7) return `${diffDays}天前`;
        return `${date.getMonth() + 1}月${date.getDate()}日`;
    };

    return (
        <div className="flex-1 flex flex-col bg-background-light dark:bg-background-dark pb-24">
            {/* Header */}
            <div className="sticky top-0 z-10 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-md pt-6 pb-2 px-4 space-y-4">
                <div className="flex items-center justify-between">
                    <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">我的投递</h1>
                    <button className="flex items-center justify-center w-8 h-8 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors">
                        <span className="material-symbols-outlined text-slate-500 dark:text-slate-400">filter_list</span>
                    </button>
                </div>

                {/* Tabs */}
                <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2">
                    {tabs.map(tab => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-all ${activeTab === tab.id
                                ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 shadow-md'
                                : 'bg-white dark:bg-surface-dark text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-surface-lighter hover:bg-slate-50 dark:hover:bg-surface-lighter'
                                }`}
                        >
                            {tab.label}
                        </button>
                    ))}
                </div>
            </div>

            {/* List */}
            <div className="px-4 space-y-3 mt-2">
                {loading ? (
                    Array.from({ length: 3 }).map((_, i) => (
                        <div key={i} className="bg-white dark:bg-surface-dark rounded-xl p-4 border border-slate-100 dark:border-surface-lighter shadow-sm animate-pulse">
                            <div className="flex gap-3 mb-3">
                                <div className="w-12 h-12 rounded-lg bg-slate-200 dark:bg-slate-700" />
                                <div className="flex-1 space-y-2">
                                    <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-3/4" />
                                    <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded w-1/2" />
                                </div>
                            </div>
                        </div>
                    ))
                ) : (
                    filteredApps.map(app => (
                        <div key={app.id} className="bg-white dark:bg-surface-dark rounded-xl p-4 border border-slate-100 dark:border-surface-lighter shadow-sm active:scale-[0.99] transition-transform cursor-pointer" onClick={() => navigate(`/job/${app.id}`)}>
                            <div className="flex justify-between items-start mb-3">
                                <div className="flex gap-3">
                                    <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${app.logoColor} flex items-center justify-center text-white font-bold text-sm shadow-sm`}>
                                        {app.logo}
                                    </div>
                                    <div>
                                        <h3 className="text-slate-900 dark:text-white font-bold text-base leading-tight mb-1">{app.jobTitle}</h3>
                                        <p className="text-slate-500 dark:text-slate-400 text-xs">{app.company} · {app.location}</p>
                                    </div>
                                </div>
                                <div className="flex flex-col items-end gap-1">
                                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold border ${getStatusColor(app.statusType)}`}>
                                        {app.status}
                                    </span>
                                    <span className="text-slate-400 text-[10px]">{formatDate(app.appliedAt)}</span>
                                </div>
                            </div>

                            {/* Status Progress Bar */}
                            <div className="mt-4 mb-2">
                                <div className="flex justify-between items-center text-[10px] text-slate-400 mb-1.5 px-1">
                                    <span>已投递</span>
                                    <span>被查看</span>
                                    <span>面试</span>
                                    <span>录用</span>
                                </div>
                                <div className="h-1.5 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden flex">
                                    <div className={`h-full ${['sent', 'viewed', 'interview', 'offer'].includes(app.statusType) || app.statusType === 'rejected' ? 'bg-primary' : 'bg-transparent'} w-1/4 border-r border-white dark:border-surface-dark`}></div>
                                    <div className={`h-full ${['viewed', 'interview', 'offer'].includes(app.statusType) ? 'bg-primary' : 'bg-transparent'} w-1/4 border-r border-white dark:border-surface-dark`}></div>
                                    <div className={`h-full ${['interview', 'offer'].includes(app.statusType) ? 'bg-primary' : 'bg-transparent'} w-1/4 border-r border-white dark:border-surface-dark`}></div>
                                    <div className={`h-full ${['offer'].includes(app.statusType) ? 'bg-green-500' : 'bg-transparent'} w-1/4`}></div>
                                </div>
                            </div>

                            <div className="flex items-center justify-between mt-3 pt-3 border-t border-slate-50 dark:border-surface-lighter">
                                <span className="text-primary font-bold text-sm">{app.salary}</span>
                                {app.statusType === 'interview' ? (
                                    <button className="text-xs bg-slate-900 dark:bg-white text-white dark:text-slate-900 px-3 py-1.5 rounded-lg font-bold">
                                        确认时间
                                    </button>
                                ) : (
                                    <div className="flex items-center gap-1 text-slate-400 text-xs">
                                        <span className="material-symbols-outlined text-[16px]">chat_bubble_outline</span>
                                        联系HR
                                    </div>
                                )}
                            </div>
                        </div>
                    ))
                )}

                {!loading && filteredApps.length === 0 && (
                    <div className="flex flex-col items-center justify-center py-12 text-center">
                        <div className="w-16 h-16 bg-slate-100 dark:bg-surface-lighter rounded-full flex items-center justify-center mb-3">
                            <span className="material-symbols-outlined text-slate-300 text-3xl">inbox</span>
                        </div>
                        <p className="text-slate-500 dark:text-slate-400 text-sm">暂无相关记录</p>
                    </div>
                )}
            </div>
        </div>
    );
}