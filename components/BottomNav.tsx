import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';

export default function BottomNav() {
  const location = useLocation();
  
  const navItems = [
    { name: '首页', path: '/', icon: 'home' },
    { name: '消息', path: '/messages', icon: 'chat_bubble', badge: true },
    { name: '投递', path: '/applications', icon: 'work' }, // Placeholder path
    { name: '我的', path: '/profile', icon: 'person' },
  ];

  return (
    <div className="sticky bottom-0 left-0 right-0 z-50 border-t border-slate-200 dark:border-surface-lighter bg-white/95 dark:bg-surface-dark/95 backdrop-blur-md px-4 pb-6 pt-2">
      <div className="flex justify-between items-end">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <NavLink
              key={item.name}
              to={item.path}
              className={`flex flex-1 flex-col items-center justify-end gap-1 transition-colors group ${isActive ? 'text-primary' : 'text-gray-400 hover:text-gray-200'}`}
            >
              <div className="flex h-8 items-center justify-center relative">
                <span className={`material-symbols-outlined text-[26px] ${isActive ? "font-variation-settings-'FILL'1" : ""} group-hover:scale-110 transition-transform`}>
                  {item.icon}
                </span>
                {item.badge && (
                  <span className="absolute top-0 right-1 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-surface-lighter"></span>
                )}
              </div>
              <p className="text-xs font-medium leading-normal tracking-[0.015em]">{item.name}</p>
            </NavLink>
          );
        })}
      </div>
    </div>
  );
}