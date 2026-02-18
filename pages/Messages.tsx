import React, { useState, useEffect } from 'react';
import { messageService } from '@/src/services/message-service';
import type { Message } from '@/src/services/message-service';

export default function Messages() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadMessages();
  }, []);

  /**
   * 从 API 加载消息列表
   */
  const loadMessages = async () => {
    setLoading(true);
    try {
      const data = await messageService.getMessages();
      setMessages(data);
    } catch (err) {
      console.error('Failed to load messages:', err);
    } finally {
      setLoading(false);
    }
  };

  const unreadCount = messages.filter(m => m.unread).length;

  return (
    <div className="flex-1 overflow-y-auto pb-24 px-4">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-md pt-6 pb-2 space-y-4">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">消息中心</h1>
          <button className="flex items-center justify-center w-10 h-10 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors">
            <span className="material-symbols-outlined text-primary" style={{ fontSize: '28px' }}>edit_square</span>
          </button>
        </div>

        <div className="relative group">
          <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
            <span className="material-symbols-outlined text-slate-400 dark:text-slate-500">search</span>
          </div>
          <input
            className="block w-full p-3 pl-10 text-sm rounded-xl border-none ring-1 ring-slate-200 dark:ring-slate-700 bg-white dark:bg-surface-dark placeholder-slate-400 dark:placeholder-slate-500 focus:ring-2 focus:ring-primary focus:outline-none transition-all shadow-sm"
            placeholder="搜索联系人或公司..."
            type="text"
          />
        </div>

        <div className="flex gap-3 overflow-x-auto pb-2 no-scrollbar">
          <button className="flex items-center justify-center px-4 py-1.5 text-sm font-medium text-white bg-primary rounded-full shadow-sm hover:bg-primary/90 transition-colors whitespace-nowrap">
            全部
          </button>
          <button className="flex items-center justify-center px-4 py-1.5 text-sm font-medium text-slate-600 dark:text-slate-300 bg-slate-200 dark:bg-surface-dark rounded-full hover:bg-slate-300 dark:hover:bg-surface-lighter transition-colors whitespace-nowrap">
            未读
            {unreadCount > 0 && (
              <span className="ml-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] text-white">{unreadCount}</span>
            )}
          </button>
          <button className="flex items-center justify-center px-4 py-1.5 text-sm font-medium text-slate-600 dark:text-slate-300 bg-slate-200 dark:bg-surface-dark rounded-full hover:bg-slate-300 dark:hover:bg-surface-lighter transition-colors whitespace-nowrap">
            已存档
          </button>
          <button className="flex items-center justify-center px-4 py-1.5 text-sm font-medium text-slate-600 dark:text-slate-300 bg-slate-200 dark:bg-surface-dark rounded-full hover:bg-slate-300 dark:hover:bg-surface-lighter transition-colors whitespace-nowrap">
            求职申请
          </button>
        </div>
      </div>

      {/* Messages List */}
      <div className="space-y-1 mt-2">
        {loading ? (
          Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="flex gap-4 p-3 rounded-xl animate-pulse">
              <div className="h-14 w-14 rounded-full bg-slate-200 dark:bg-slate-700 shrink-0" />
              <div className="flex-1 space-y-2 py-1">
                <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-1/3" />
                <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded w-2/3" />
                <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded w-1/2" />
              </div>
            </div>
          ))
        ) : (
          messages.map((msg) => (
            <div key={msg.id} className="group flex gap-4 p-3 rounded-xl hover:bg-black/5 dark:hover:bg-white/5 cursor-pointer transition-colors relative">
              <div className="relative shrink-0">
                {msg.avatar ? (
                  <img
                    alt={`${msg.name} Avatar`}
                    className="h-14 w-14 rounded-full object-cover ring-2 ring-white dark:ring-surface-dark"
                    src={msg.avatar}
                  />
                ) : (
                  <div className={`h-14 w-14 rounded-full bg-gradient-to-br ${msg.color} flex items-center justify-center text-white font-bold text-lg ring-2 ring-white dark:ring-surface-dark`}>
                    {msg.initials}
                  </div>
                )}
                {msg.online && (
                  <div className="absolute bottom-0 right-0 h-3.5 w-3.5 rounded-full bg-green-500 ring-2 ring-white dark:ring-background-dark"></div>
                )}
              </div>

              <div className="flex flex-1 flex-col justify-center min-w-0">
                <div className="flex justify-between items-baseline mb-0.5">
                  <h3 className="text-base font-semibold text-slate-900 dark:text-white truncate pr-2">{msg.name}</h3>
                  <span className={`text-xs whitespace-nowrap ${msg.unread ? 'font-medium text-primary' : 'text-slate-400 dark:text-slate-500'}`}>{msg.time}</span>
                </div>
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400 truncate mb-1">
                  {msg.company} <span className="mx-1 text-slate-300 dark:text-slate-600">•</span> <span className={`${msg.unread ? 'text-primary/90 dark:text-primary' : 'text-slate-500 dark:text-slate-400'}`}>{msg.role}</span>
                </p>
                <div className="flex justify-between items-center">
                  <p className={`text-sm truncate pr-4 ${msg.unread ? 'font-medium text-slate-900 dark:text-slate-100' : 'text-slate-500 dark:text-slate-400'}`}>{msg.preview}</p>
                  {msg.unread && <div className="h-2.5 w-2.5 rounded-full bg-primary shrink-0"></div>}
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {!loading && (
        <div className="py-8 flex items-center justify-center">
          <p className="text-xs text-slate-400 dark:text-slate-600">你已经看完了所有消息！</p>
        </div>
      )}
    </div>
  );
}