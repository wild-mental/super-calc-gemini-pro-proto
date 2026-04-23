import { useState } from 'react';
import { Outlet, Link } from 'react-router-dom';
import { Search, Menu, X, ShieldCheck } from 'lucide-react';

export default function Layout() {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50 flex justify-center">
      <div className="w-full max-w-md bg-white min-h-screen flex flex-col relative shadow-xl overflow-x-hidden">
        
        {/* Sticky Header */}
        <header className="sticky top-0 z-40 bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 text-primary font-bold text-xl">
            <ShieldCheck className="w-6 h-6" />
            <span>Super-Calc</span>
          </Link>
          <div className="flex items-center gap-4 text-gray-700">
            <Link to="/compare">
              <Search className="w-6 h-6" />
            </Link>
            <button onClick={() => setIsDrawerOpen(true)}>
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </header>

        {/* Mobile Drawer Overlay */}
        {isDrawerOpen && (
          <div 
            className="absolute inset-0 bg-black/50 z-50 transition-opacity" 
            onClick={() => setIsDrawerOpen(false)}
          />
        )}

        {/* Mobile Drawer Panel */}
        <div className={`absolute top-0 right-0 h-full w-64 bg-white z-50 transform transition-transform duration-300 ease-in-out ${isDrawerOpen ? 'translate-x-0' : 'translate-x-full'}`}>
          <div className="p-4 flex justify-end">
            <button onClick={() => setIsDrawerOpen(false)}>
              <X className="w-6 h-6 text-gray-500" />
            </button>
          </div>
          <nav className="flex flex-col gap-4 px-6 text-lg font-medium">
            <Link to="/" onClick={() => setIsDrawerOpen(false)} className="py-2 border-b">Home</Link>
            <Link to="/compare" onClick={() => setIsDrawerOpen(false)} className="py-2 border-b">Search / Compare</Link>
            <Link to="/signup" onClick={() => setIsDrawerOpen(false)} className="py-2 border-b">Sign Up</Link>
            <Link to="/admin" onClick={() => setIsDrawerOpen(false)} className="py-2 border-b">Admin Dashboard</Link>
          </nav>
        </div>

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto">
          <Outlet />
        </main>

        {/* Footer */}
        <footer className="bg-gray-100 text-gray-500 text-xs text-center py-6 px-4 mt-auto">
          <p className="font-semibold mb-2">Super-Calc & Data Trust System</p>
          <p>본 서비스는 의료적 진단/치료 목적이 아닙니다.</p>
          <p>데이터 기반의 객관적인 비교 정보만을 제공합니다.</p>
        </footer>

      </div>
    </div>
  );
}
