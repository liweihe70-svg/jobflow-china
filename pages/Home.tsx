import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { jobService } from '@/src/services/job-service';
import type { Job } from '@/src/services/job-service';

const hotTags = ['产品经理', '前端开发', '设计师', '数据分析', '运营', '后端开发'];

export default function Home() {
    const navigate = useNavigate();
    const [searchQuery, setSearchQuery] = useState('');
    const [jobs, setJobs] = useState<Job[]>([]);
    const [loading, setLoading] = useState(true);
    const [activeTag, setActiveTag] = useState<string | null>(null);

    useEffect(() => {
        loadJobs();
    }, []);

    /**
     * 加载职位列表，支持搜索关键词和标签筛选
     */
    const loadJobs = async (search?: string, tag?: string) => {
        setLoading(true);
        try {
            const data = await jobService.getJobs({ search, tag });
            setJobs(data);
        } catch (err) {
            console.error('Failed to load jobs:', err);
        } finally {
            setLoading(false);
        }
    };

    const handleSearch = () => {
        loadJobs(searchQuery, activeTag || undefined);
    };

    const handleTagClick = (tag: string) => {
        const newTag = activeTag === tag ? null : tag;
        setActiveTag(newTag);
        loadJobs(searchQuery, newTag || undefined);
    };

    return (
        <div className="flex-1 flex flex-col bg-background-light dark:bg-background-dark pb-24">
            {/* Header */}
            <div className="sticky top-0 z-10 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-md pt-6 pb-2 px-4 space-y-4">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">发现好工作</h1>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">为你推荐优质职位</p>
                    </div>
                    <button className="flex items-center justify-center w-10 h-10 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors relative">
                        <span className="material-symbols-outlined text-slate-600 dark:text-slate-300" style={{ fontSize: '26px' }}>notifications</span>
                        <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-background-light dark:border-background-dark"></span>
                    </button>
                </div>

                {/* 搜索栏 */}
                <div className="relative group">
                    <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                        <span className="material-symbols-outlined text-slate-400 dark:text-slate-500">search</span>
                    </div>
                    <input
                        className="block w-full p-3 pl-10 pr-12 text-sm rounded-xl border-none ring-1 ring-slate-200 dark:ring-slate-700 bg-white dark:bg-surface-dark placeholder-slate-400 dark:placeholder-slate-500 focus:ring-2 focus:ring-primary focus:outline-none transition-all shadow-sm"
                        placeholder="搜索职位、公司..."
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                    />
                    {searchQuery && (
                        <button
                            onClick={() => { setSearchQuery(''); loadJobs('', activeTag || undefined); }}
                            className="absolute inset-y-0 right-0 flex items-center pr-3 text-slate-400 hover:text-slate-600"
                        >
                            <span className="material-symbols-outlined text-[20px]">close</span>
                        </button>
                    )}
                </div>

                {/* 热门标签 */}
                <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
                    {hotTags.map(tag => (
                        <button
                            key={tag}
                            onClick={() => handleTagClick(tag)}
                            className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all ${activeTag === tag
                                    ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 shadow-md'
                                    : 'bg-white dark:bg-surface-dark text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-surface-lighter hover:bg-slate-50 dark:hover:bg-surface-lighter'
                                }`}
                        >
                            {tag}
                        </button>
                    ))}
                </div>
            </div>

            {/* 职位列表 */}
            <div className="px-4 space-y-3 mt-2">
                {loading ? (
                    // 骨架屏加载态
                    Array.from({ length: 4 }).map((_, i) => (
                        <div key={i} className="bg-white dark:bg-surface-dark rounded-xl p-4 border border-slate-100 dark:border-surface-lighter shadow-sm animate-pulse">
                            <div className="flex gap-3 mb-3">
                                <div className="w-12 h-12 rounded-lg bg-slate-200 dark:bg-slate-700" />
                                <div className="flex-1 space-y-2">
                                    <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-3/4" />
                                    <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded w-1/2" />
                                </div>
                            </div>
                            <div className="flex gap-2">
                                <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded-full w-16" />
                                <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded-full w-12" />
                            </div>
                        </div>
                    ))
                ) : jobs.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-16 text-center">
                        <div className="w-16 h-16 bg-slate-100 dark:bg-surface-lighter rounded-full flex items-center justify-center mb-3">
                            <span className="material-symbols-outlined text-slate-300 text-3xl">work_off</span>
                        </div>
                        <p className="text-slate-500 dark:text-slate-400 text-sm">暂无匹配的职位</p>
                        <p className="text-slate-400 dark:text-slate-500 text-xs mt-1">试试换个关键词搜索</p>
                    </div>
                ) : (
                    jobs.map(job => (
                        <div
                            key={job.id}
                            className="bg-white dark:bg-surface-dark rounded-xl p-4 border border-slate-100 dark:border-surface-lighter shadow-sm active:scale-[0.99] transition-transform cursor-pointer"
                            onClick={() => navigate(`/job/${job.id}`)}
                        >
                            <div className="flex justify-between items-start mb-3">
                                <div className="flex gap-3">
                                    <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${job.logoColor} flex items-center justify-center text-white font-bold text-sm shadow-sm`}>
                                        {job.logo}
                                    </div>
                                    <div>
                                        <h3 className="text-slate-900 dark:text-white font-bold text-base leading-tight mb-1">{job.title}</h3>
                                        <p className="text-slate-500 dark:text-slate-400 text-xs">{job.company} · {job.location}</p>
                                    </div>
                                </div>
                                <span className="text-primary font-bold text-sm whitespace-nowrap">{job.salary}</span>
                            </div>

                            {/* 标签 */}
                            {job.tags && job.tags.length > 0 && (
                                <div className="flex flex-wrap gap-1.5">
                                    {job.tags.map(tag => (
                                        <span key={tag} className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 text-[10px] font-medium">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            )}
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}
