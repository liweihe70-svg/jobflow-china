import React from 'react';
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import Home from './pages/Home';
import JobDetail from './pages/JobDetail';
import Messages from './pages/Messages';
import Profile from './pages/Profile';
import Resume from './pages/Resume';
import Applications from './pages/Applications';
import BottomNav from './components/BottomNav';

const Layout = ({ children }: { children?: React.ReactNode }) => {
  const location = useLocation();
  const hideBottomNavPaths = ['/job', '/resume'];
  const showBottomNav = !hideBottomNavPaths.some(path => location.pathname.startsWith(path));

  return (
    <div className="relative flex h-full min-h-screen w-full flex-col overflow-x-hidden max-w-md mx-auto shadow-2xl bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-white antialiased">
      <div className="flex-1 flex flex-col">
        {children}
      </div>
      {showBottomNav && <BottomNav />}
    </div>
  );
};

export default function App() {
  return (
    <HashRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/job/:id" element={<JobDetail />} />
          <Route path="/messages" element={<Messages />} />
          <Route path="/applications" element={<Applications />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/resume" element={<Resume />} />
        </Routes>
      </Layout>
    </HashRouter>
  );
}