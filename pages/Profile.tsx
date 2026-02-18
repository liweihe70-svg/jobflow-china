import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { profileService } from '@/src/services/profile-service';
import type { Profile as ProfileType } from '@/src/services/profile-service';

export default function Profile() {
  const navigate = useNavigate();
  const [profile, setProfile] = useState<ProfileType | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProfile();
  }, []);

  /**
   * 从 API 加载用户信息
   */
  const loadProfile = async () => {
    setLoading(true);
    try {
      const data = await profileService.getProfile();
      setProfile(data);
    } catch (err) {
      console.error('Failed to load profile:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex-1 flex flex-col bg-white dark:bg-[#1a2632] pb-24 animate-pulse">
        <div className="flex flex-col items-center pt-8 pb-6 px-4">
          <div className="h-28 w-28 rounded-full bg-slate-200 dark:bg-slate-700 mb-4" />
          <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded w-32 mb-2" />
          <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-40" />
        </div>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="flex-1 flex items-center justify-center bg-white dark:bg-[#1a2632]">
        <p className="text-slate-500">加载失败</p>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col bg-white dark:bg-[#1a2632] pb-24">
      {/* Profile Header */}
      <div className="flex flex-col items-center pt-8 pb-6 px-4 bg-gradient-to-b from-primary/5 to-transparent">
        <div className="relative mb-4">
          <div
            className="bg-center bg-no-repeat bg-cover rounded-full h-28 w-28 border-4 border-white dark:border-[#1a2632] shadow-lg"
            style={{ backgroundImage: `url("${profile.avatarUrl || ''}")` }}
          ></div>
          <div className="absolute bottom-1 right-1 bg-green-500 h-5 w-5 rounded-full border-2 border-white dark:border-[#1a2632]"></div>
        </div>
        <div className="flex flex-col items-center gap-1 text-center">
          <h1 className="text-slate-900 dark:text-white text-2xl font-bold leading-tight tracking-[-0.015em]">{profile.name}</h1>
          <p className="text-slate-500 dark:text-gray-400 text-sm font-medium">{profile.title}</p>
          {profile.statusText && (
            <div className="mt-2 inline-flex items-center px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold">
              {profile.statusText}
            </div>
          )}
        </div>
      </div>

      {/* Stats */}
      <div className="px-4 pb-6">
        <div className="flex gap-3 justify-between">
          <div className="flex flex-1 flex-col items-center justify-center gap-1 rounded-xl bg-white dark:bg-[#23303e] p-4 shadow-sm border border-gray-100 dark:border-gray-800">
            <span className="text-slate-500 dark:text-gray-400 text-xs font-medium uppercase tracking-wide">已投递</span>
            <span className="text-primary text-2xl font-bold">{profile.statsApplied}</span>
          </div>
          <div className="flex flex-1 flex-col items-center justify-center gap-1 rounded-xl bg-white dark:bg-[#23303e] p-4 shadow-sm border border-gray-100 dark:border-gray-800">
            <span className="text-slate-500 dark:text-gray-400 text-xs font-medium uppercase tracking-wide">面试</span>
            <span className="text-primary text-2xl font-bold">{profile.statsInterview}</span>
          </div>
          <div className="flex flex-1 flex-col items-center justify-center gap-1 rounded-xl bg-white dark:bg-[#23303e] p-4 shadow-sm border border-gray-100 dark:border-gray-800">
            <span className="text-slate-500 dark:text-gray-400 text-xs font-medium uppercase tracking-wide">收藏</span>
            <span className="text-primary text-2xl font-bold">{profile.statsSaved}</span>
          </div>
        </div>
      </div>

      {/* Menu Links */}
      <div className="flex-1 flex flex-col gap-0 px-4">
        <h3 className="text-slate-900 dark:text-white text-lg font-bold mb-3 px-1">求职与文件</h3>
        <button
          onClick={() => navigate('/resume')}
          className="group flex items-center gap-4 bg-white dark:bg-[#23303e] p-4 rounded-t-xl border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors w-full text-left"
        >
          <div className="text-primary flex items-center justify-center rounded-lg bg-primary/10 shrink-0 size-10">
            <span className="material-symbols-outlined">description</span>
          </div>
          <div className="flex flex-col flex-1 min-w-0">
            <div className="flex justify-between items-center mb-1">
              <p className="text-slate-900 dark:text-white text-base font-medium truncate">我的在线简历</p>
              <span className="text-xs font-semibold text-primary">85%</span>
            </div>
            <div className="w-full h-1.5 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden">
              <div className="h-full bg-primary rounded-full" style={{ width: '85%' }}></div>
            </div>
          </div>
          <span className="material-symbols-outlined text-gray-400">chevron_right</span>
        </button>
        <button className="group flex items-center gap-4 bg-white dark:bg-[#23303e] p-4 rounded-b-xl hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors w-full text-left mb-6">
          <div className="text-primary flex items-center justify-center rounded-lg bg-primary/10 shrink-0 size-10">
            <span className="material-symbols-outlined">attach_file</span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-slate-900 dark:text-white text-base font-medium truncate">已上传文件</p>
            <p className="text-slate-500 dark:text-gray-400 text-xs truncate">PDF 简历, 作品集.zip</p>
          </div>
          <span className="material-symbols-outlined text-gray-400">chevron_right</span>
        </button>

        <h3 className="text-slate-900 dark:text-white text-lg font-bold mb-3 px-1">设置与支持</h3>
        <div className="flex flex-col bg-white dark:bg-[#23303e] rounded-xl overflow-hidden border border-gray-100 dark:border-gray-800">
          <button className="flex items-center gap-4 p-4 border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors w-full text-left">
            <div className="text-slate-500 dark:text-gray-400 flex items-center justify-center size-6">
              <span className="material-symbols-outlined">security</span>
            </div>
            <p className="text-slate-900 dark:text-white text-base font-medium flex-1">隐私设置</p>
            <span className="material-symbols-outlined text-gray-400">chevron_right</span>
          </button>
          <button className="flex items-center gap-4 p-4 border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors w-full text-left">
            <div className="text-slate-500 dark:text-gray-400 flex items-center justify-center size-6">
              <span className="material-symbols-outlined">help</span>
            </div>
            <p className="text-slate-900 dark:text-white text-base font-medium flex-1">帮助与反馈</p>
            <span className="material-symbols-outlined text-gray-400">chevron_right</span>
          </button>
          <button className="flex items-center gap-4 p-4 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors w-full text-left">
            <div className="text-slate-500 dark:text-gray-400 flex items-center justify-center size-6">
              <span className="material-symbols-outlined">info</span>
            </div>
            <p className="text-slate-900 dark:text-white text-base font-medium flex-1">关于我们</p>
            <span className="material-symbols-outlined text-gray-400">chevron_right</span>
          </button>
        </div>
      </div>

      {/* Buttons */}
      <div className="p-4 flex flex-col gap-3 mt-4">
        <button className="w-full py-3 rounded-lg bg-primary/10 text-primary hover:bg-primary/20 transition-colors font-medium text-sm flex items-center justify-center gap-2">
          <span className="material-symbols-outlined text-lg">swap_horiz</span>
          切换至招聘者端
        </button>
        <button className="w-full py-3 rounded-lg text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors font-medium text-sm">
          退出登录
        </button>
      </div>
    </div>
  );
}