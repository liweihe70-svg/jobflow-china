import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { jobService } from '@/src/services/job-service';
import { applicationService } from '@/src/services/application-service';
import type { JobDetail as JobDetailType } from '@/src/services/job-service';

export default function JobDetail() {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const [job, setJob] = useState<JobDetailType | null>(null);
    const [loading, setLoading] = useState(true);
    const [applying, setApplying] = useState(false);
    const [applied, setApplied] = useState(false);

    useEffect(() => {
        if (!id) return;
        loadJobDetail(id);
    }, [id]);

    /**
     * 加载职位详情信息
     */
    const loadJobDetail = async (jobId: string) => {
        setLoading(true);
        try {
            const data = await jobService.getJobDetail(jobId);
            setJob(data);
        } catch (err) {
            console.error('Failed to load job detail:', err);
        } finally {
            setLoading(false);
        }
    };

    /**
     * 投递职位
     */
    const handleApply = async () => {
        if (!id || applying || applied) return;
        setApplying(true);
        try {
            await applicationService.createApplication(id);
            setApplied(true);
        } catch (err) {
            console.error('Failed to apply:', err);
        } finally {
            setApplying(false);
        }
    };

    if (loading) {
        return (
            <div className="flex-1 bg-background-light dark:bg-background-dark">
                <div className="animate-pulse p-4 space-y-4">
                    <div className="h-8 bg-slate-200 dark:bg-slate-700 rounded w-1/3" />
                    <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded w-2/3" />
                    <div className="h-20 bg-slate-200 dark:bg-slate-700 rounded" />
                    <div className="h-40 bg-slate-200 dark:bg-slate-700 rounded" />
                </div>
            </div>
        );
    }

    if (!job) {
        return (
            <div className="flex-1 flex items-center justify-center bg-background-light dark:bg-background-dark">
                <div className="text-center">
                    <span className="material-symbols-outlined text-slate-300 text-5xl mb-3 block">error_outline</span>
                    <p className="text-slate-500 dark:text-slate-400">职位不存在或已下架</p>
                    <button onClick={() => navigate(-1)} className="mt-4 text-primary font-medium text-sm">返回</button>
                </div>
            </div>
        );
    }

    return (
        <div className="flex-1 flex flex-col bg-background-light dark:bg-background-dark pb-24">
            {/* Header */}
            <div className="sticky top-0 z-50 bg-background-light/90 dark:bg-background-dark/90 backdrop-blur-md border-b border-gray-200 dark:border-gray-800">
                <div className="flex items-center p-4 justify-between">
                    <button
                        onClick={() => navigate(-1)}
                        className="text-slate-900 dark:text-white flex size-10 shrink-0 items-center justify-center rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
                    >
                        <span className="material-symbols-outlined">arrow_back_ios_new</span>
                    </button>
                    <h2 className="text-slate-900 dark:text-white text-lg font-bold leading-tight tracking-[-0.015em]">职位详情</h2>
                    <button className="text-slate-900 dark:text-white flex size-10 shrink-0 items-center justify-center rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors">
                        <span className="material-symbols-outlined">bookmark_border</span>
                    </button>
                </div>
            </div>

            <div className="flex-1 overflow-y-auto px-4 space-y-4 pt-4">
                {/* 职位头部信息 */}
                <div className="bg-white dark:bg-surface-dark rounded-xl p-5 border border-slate-100 dark:border-surface-lighter shadow-sm">
                    <div className="flex gap-4 items-start">
                        <div className={`w-14 h-14 rounded-lg bg-gradient-to-br ${job.logoColor} flex items-center justify-center text-white font-bold text-lg shadow-sm flex-shrink-0`}>
                            {job.logo}
                        </div>
                        <div className="flex-1 min-w-0">
                            <h1 className="text-xl font-bold text-slate-900 dark:text-white mb-1">{job.title}</h1>
                            <p className="text-sm text-slate-600 dark:text-slate-300 font-medium">{job.company}</p>
                            <div className="flex items-center gap-2 mt-2 text-xs text-slate-500 dark:text-slate-400">
                                <span className="flex items-center gap-1">
                                    <span className="material-symbols-outlined text-[14px]">location_on</span>
                                    {job.location}
                                </span>
                                {job.companySize && (
                                    <span className="flex items-center gap-1">
                                        <span className="material-symbols-outlined text-[14px]">people</span>
                                        {job.companySize}
                                    </span>
                                )}
                            </div>
                        </div>
                    </div>
                    <div className="mt-4 pt-4 border-t border-slate-100 dark:border-surface-lighter flex items-center justify-between">
                        <span className="text-primary font-bold text-lg">{job.salary}</span>
                        {job.industry && (
                            <span className="text-xs bg-primary/10 text-primary px-2.5 py-1 rounded-full font-medium">{job.industry}</span>
                        )}
                    </div>
                </div>

                {/* 标签 */}
                {job.tags && job.tags.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                        {job.tags.map(tag => (
                            <span key={tag} className="px-3 py-1.5 rounded-full bg-white dark:bg-surface-dark text-slate-600 dark:text-slate-400 text-xs font-medium border border-slate-200 dark:border-surface-lighter">
                                {tag}
                            </span>
                        ))}
                    </div>
                )}

                {/* 职位描述 */}
                {job.description && (
                    <section className="bg-white dark:bg-surface-dark rounded-xl p-5 border border-slate-100 dark:border-surface-lighter shadow-sm">
                        <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-3">
                            <span className="material-symbols-outlined text-primary text-[20px]">description</span>
                            职位描述
                        </h3>
                        <div className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed whitespace-pre-line">
                            {job.description}
                        </div>
                    </section>
                )}

                {/* 任职要求 */}
                {job.requirements && job.requirements.length > 0 && (
                    <section className="bg-white dark:bg-surface-dark rounded-xl p-5 border border-slate-100 dark:border-surface-lighter shadow-sm">
                        <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-3">
                            <span className="material-symbols-outlined text-primary text-[20px]">checklist</span>
                            任职要求
                        </h3>
                        <ul className="space-y-2">
                            {job.requirements.map((req, idx) => (
                                <li key={idx} className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-400">
                                    <span className="material-symbols-outlined text-primary text-[16px] mt-0.5">check_circle</span>
                                    {req}
                                </li>
                            ))}
                        </ul>
                    </section>
                )}

                {/* 福利待遇 */}
                {job.benefits && job.benefits.length > 0 && (
                    <section className="bg-white dark:bg-surface-dark rounded-xl p-5 border border-slate-100 dark:border-surface-lighter shadow-sm">
                        <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-3">
                            <span className="material-symbols-outlined text-primary text-[20px]">cardiology</span>
                            福利待遇
                        </h3>
                        <div className="flex flex-wrap gap-2">
                            {job.benefits.map(benefit => (
                                <span key={benefit} className="px-3 py-1.5 rounded-full bg-green-50 dark:bg-green-500/10 text-green-600 dark:text-green-400 text-xs font-medium border border-green-100 dark:border-green-500/20">
                                    {benefit}
                                </span>
                            ))}
                        </div>
                    </section>
                )}
            </div>

            {/* 底部操作栏 */}
            <div className="fixed bottom-0 left-0 w-full p-4 bg-gradient-to-t from-background-light dark:from-background-dark to-transparent z-40 pointer-events-none flex justify-center">
                <div className="w-full max-w-md pointer-events-auto flex gap-3">
                    <button className="flex-shrink-0 bg-white dark:bg-surface-dark border border-slate-200 dark:border-surface-lighter text-slate-600 dark:text-slate-300 font-medium py-3.5 px-5 rounded-xl shadow-sm flex items-center justify-center gap-2 hover:bg-slate-50 dark:hover:bg-surface-lighter transition-colors">
                        <span className="material-symbols-outlined text-[20px]">chat_bubble_outline</span>
                        沟通
                    </button>
                    <button
                        onClick={handleApply}
                        disabled={applying || applied}
                        className={`flex-1 font-bold py-3.5 px-4 rounded-xl shadow-lg active:scale-[0.98] transition-all flex items-center justify-center gap-2 ${applied
                                ? 'bg-green-500 text-white shadow-green-500/20'
                                : applying
                                    ? 'bg-primary/70 text-white cursor-wait'
                                    : 'bg-primary hover:bg-blue-600 text-white shadow-blue-500/20'
                            }`}
                    >
                        <span className="material-symbols-outlined">
                            {applied ? 'check_circle' : 'send'}
                        </span>
                        {applied ? '已投递' : applying ? '投递中...' : '立即投递'}
                    </button>
                </div>
            </div>
        </div>
    );
}
