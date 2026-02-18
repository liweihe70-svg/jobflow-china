import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { resumeService } from '@/src/services/resume-service';
import type { Resume as ResumeType } from '@/src/services/resume-service';

export default function Resume() {
  const navigate = useNavigate();
  const [resume, setResume] = useState<ResumeType | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadResume();
  }, []);

  /**
   * 从 API 加载简历数据
   */
  const loadResume = async () => {
    setLoading(true);
    try {
      const data = await resumeService.getResume();
      setResume(data);
    } catch (err) {
      console.error('Failed to load resume:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-white pb-24 animate-pulse">
        <div className="p-4 space-y-4">
          <div className="h-8 bg-slate-200 dark:bg-slate-700 rounded w-1/3" />
          <div className="h-20 bg-slate-200 dark:bg-slate-700 rounded-xl" />
          <div className="h-40 bg-slate-200 dark:bg-slate-700 rounded-xl" />
        </div>
      </div>
    );
  }

  if (!resume) {
    return (
      <div className="flex-1 flex items-center justify-center bg-background-light dark:bg-background-dark">
        <p className="text-slate-500">简历加载失败</p>
      </div>
    );
  }

  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-white pb-24">
      {/* Header */}
      <div className="sticky top-0 z-50 bg-background-light/90 dark:bg-background-dark/90 backdrop-blur-md border-b border-gray-200 dark:border-gray-800">
        <div className="flex items-center p-4 justify-between max-w-md mx-auto">
          <button
            onClick={() => navigate(-1)}
            className="text-slate-900 dark:text-white flex size-10 shrink-0 items-center justify-center rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
          >
            <span className="material-symbols-outlined">arrow_back_ios_new</span>
          </button>
          <h2 className="text-slate-900 dark:text-white text-lg font-bold leading-tight tracking-[-0.015em]">我的在线简历</h2>
          <button className="text-slate-900 dark:text-white flex size-10 shrink-0 items-center justify-center rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors">
            <span className="material-symbols-outlined">more_horiz</span>
          </button>
        </div>
      </div>

      <div className="max-w-md mx-auto flex flex-col gap-4 px-4 pt-2">
        {/* Completion Card */}
        <div className="rounded-xl bg-white dark:bg-card-dark p-4 shadow-sm border border-gray-200 dark:border-gray-800/50">
          <div className="flex items-center justify-between mb-3">
            <span className="text-slate-900 dark:text-white font-bold text-sm">简历完善度</span>
            <span className="text-primary font-bold text-sm">{resume.completion}%</span>
          </div>
          <div className="h-2 w-full rounded-full bg-gray-200 dark:bg-gray-700 overflow-hidden">
            <div className="h-full rounded-full bg-primary" style={{ width: `${resume.completion}%` }}></div>
          </div>
          <p className="mt-3 text-xs text-text-secondary">建议补充 "项目经历" 以提升竞争力</p>
        </div>

        {/* Basic Info */}
        <section className="rounded-xl bg-white dark:bg-card-dark p-5 shadow-sm border border-gray-200 dark:border-gray-800/50 relative group">
          <button className="absolute top-4 right-4 text-primary hover:text-primary/80 p-2 rounded-full hover:bg-primary/10 transition-colors">
            <span className="material-symbols-outlined text-[20px]">edit</span>
          </button>
          <div className="flex flex-col items-center text-center">
            <div className="relative mb-4">
              <div
                className="size-20 rounded-full bg-cover bg-center border-2 border-white dark:border-gray-700 shadow-md"
                style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAKw4S0MmiuAbKuZ3VFot83V-vtMTEJLWWfahJKvuS33S-6xJz6nBTgZGBMEnJgLvDf7B0P-zNCDpHUXS343WpG-mo1hdylIeCYiPnfae18jlLH2zgveP3UKd6fWP2F01roaRdbsCQ-SJArfz37vwbyboyuFlPt1vfKApqMG-lxCf5cGSPN33RX_NIp7vGSXFV-9BZ8i6FyI88iaPDeyIFMh5qcQReNgMQ1xdjjEvBgckPIyzAzZkMWmNEocZYRrs_Rhqnqx1gUOdEO")' }}
              ></div>
              <div className="absolute bottom-0 right-0 bg-primary text-white rounded-full p-1 border-2 border-white dark:border-card-dark flex items-center justify-center">
                <span className="material-symbols-outlined text-[12px] block">photo_camera</span>
              </div>
            </div>
            <h1 className="text-xl font-bold text-slate-900 dark:text-white mb-1">{resume.name}</h1>
            <p className="text-sm text-text-secondary mb-3">
              {resume.age ? `${resume.age}岁` : ''} {resume.city ? `• 现居${resume.city}` : ''}
            </p>
            <div className="flex flex-wrap justify-center gap-2 w-full mt-2 border-t border-gray-100 dark:border-gray-700 pt-4">
              {resume.phone && (
                <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-gray-300 bg-gray-100 dark:bg-gray-800 px-3 py-1.5 rounded-lg">
                  <span className="material-symbols-outlined text-[16px]">call</span>
                  {resume.phone}
                </div>
              )}
              {resume.email && (
                <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-gray-300 bg-gray-100 dark:bg-gray-800 px-3 py-1.5 rounded-lg">
                  <span className="material-symbols-outlined text-[16px]">mail</span>
                  {resume.email}
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Intention */}
        <section className="rounded-xl bg-white dark:bg-card-dark p-5 shadow-sm border border-gray-200 dark:border-gray-800/50">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <span className="material-symbols-outlined text-primary text-[20px]">target</span>
              求职意向
            </h3>
            <button className="text-primary hover:text-primary/80 p-1">
              <span className="material-symbols-outlined text-[20px]">edit</span>
            </button>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              { label: '期望职位', value: resume.expectedPosition || '未设置' },
              { label: '期望城市', value: resume.expectedCity || '未设置' },
              { label: '期望薪资', value: resume.expectedSalary || '未设置' },
              { label: '求职状态', value: resume.jobStatus || '未设置', color: resume.jobStatus ? 'text-green-500' : undefined }
            ].map((item, idx) => (
              <div key={idx} className="bg-background-light dark:bg-background-dark p-3 rounded-lg">
                <p className="text-xs text-text-secondary mb-1">{item.label}</p>
                <p className={`text-sm font-semibold truncate ${item.color || 'text-slate-900 dark:text-white'}`}>{item.value}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Work Experience */}
        <section className="rounded-xl bg-white dark:bg-card-dark p-5 shadow-sm border border-gray-200 dark:border-gray-800/50">
          <div className="flex items-center justify-between mb-5">
            <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <span className="material-symbols-outlined text-primary text-[20px]">work</span>
              工作经历
            </h3>
            <button className="text-primary hover:text-primary/80 flex items-center gap-1 text-sm font-medium">
              <span className="material-symbols-outlined text-[18px]">add</span> 添加
            </button>
          </div>
          <div className="relative pl-2 border-l border-gray-200 dark:border-gray-700 space-y-8">
            {resume.workExperiences.map((work, idx) => (
              <div key={work.id || idx} className="relative pl-6">
                <div className={`absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full ${idx === 0 ? 'bg-primary' : 'bg-gray-300 dark:bg-gray-600'} ring-4 ring-white dark:ring-card-dark`}></div>
                <div className="flex justify-between items-start mb-1">
                  <div>
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white">{work.position}</h4>
                    <p className="text-xs text-slate-700 dark:text-gray-300 font-medium">{work.company}</p>
                  </div>
                  <button className="text-text-secondary hover:text-primary p-1">
                    <span className="material-symbols-outlined text-[18px]">edit</span>
                  </button>
                </div>
                <p className="text-xs text-text-secondary mb-2">{work.startDate} - {work.endDate}</p>
                {work.descriptions.length > 0 && (
                  <ul className="list-disc list-outside ml-3 space-y-1 text-xs text-slate-600 dark:text-gray-400 leading-relaxed">
                    {work.descriptions.map((desc, dIdx) => (
                      <li key={dIdx}>{desc}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Education */}
        <section className="rounded-xl bg-white dark:bg-card-dark p-5 shadow-sm border border-gray-200 dark:border-gray-800/50">
          <div className="flex items-center justify-between mb-5">
            <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <span className="material-symbols-outlined text-primary text-[20px]">school</span>
              教育经历
            </h3>
            <button className="text-primary hover:text-primary/80 p-1">
              <span className="material-symbols-outlined text-[18px]">add</span>
            </button>
          </div>
          {resume.educations.map((edu, idx) => (
            <div key={edu.id || idx} className="flex items-start gap-4">
              <div className="size-10 rounded-lg bg-primary/10 flex-shrink-0 flex items-center justify-center">
                <span className="material-symbols-outlined text-primary text-[20px]">school</span>
              </div>
              <div className="flex-1 border-b border-gray-100 dark:border-gray-700 pb-4 last:border-0 last:pb-0">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white">{edu.school}</h4>
                    <p className="text-xs text-slate-700 dark:text-gray-300">{edu.major} · {edu.degree}</p>
                    <p className="text-xs text-text-secondary mt-1">{edu.startYear} - {edu.endYear}</p>
                  </div>
                  <button className="text-text-secondary hover:text-primary p-1">
                    <span className="material-symbols-outlined text-[18px]">edit</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </section>

        {/* Skills */}
        <section className="rounded-xl bg-white dark:bg-card-dark p-5 shadow-sm border border-gray-200 dark:border-gray-800/50">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <span className="material-symbols-outlined text-primary text-[20px]">psychology</span>
              技能标签
            </h3>
            <button className="text-primary hover:text-primary/80 p-1">
              <span className="material-symbols-outlined text-[18px]">add</span>
            </button>
          </div>
          <div className="flex flex-wrap gap-2">
            {resume.skills.filter(s => s.isPrimary).map(skill => (
              <span key={skill.id || skill.name} className="px-3 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-medium border border-primary/20">
                {skill.name}
              </span>
            ))}
            {resume.skills.filter(s => !s.isPrimary).map(skill => (
              <span key={skill.id || skill.name} className="px-3 py-1.5 rounded-full bg-background-light dark:bg-background-dark text-slate-600 dark:text-gray-300 text-xs font-medium border border-gray-200 dark:border-gray-700">
                {skill.name}
              </span>
            ))}
          </div>
        </section>

        <div className="h-8"></div>
      </div>

      {/* Sticky Footer Button */}
      <div className="fixed bottom-0 left-0 w-full p-4 bg-gradient-to-t from-background-light dark:from-background-dark to-transparent z-40 pointer-events-none flex justify-center">
        <div className="w-full max-w-md pointer-events-auto">
          <button className="w-full bg-primary hover:bg-blue-600 text-white font-bold py-3.5 px-4 rounded-xl shadow-lg shadow-blue-500/20 active:scale-[0.98] transition-all flex items-center justify-center gap-2">
            <span className="material-symbols-outlined">visibility</span>
            预览简历
          </button>
        </div>
      </div>
    </div>
  );
}