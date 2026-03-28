import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-5 md:px-[30px] py-5">
      <div className="max-w-[1240px] mx-auto flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <svg width="36" height="36" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="32" height="32" rx="8" fill="#f97518"/>
            <path d="M10 8L18 8L13 17H20L11 26L14 18H10L10 8Z" fill="white"/>
          </svg>
          <span className="font-geist text-xl font-medium tracking-tight" style={{ color: 'var(--vs-text)' }}>VibeStack</span>
        </Link>
        <Link
          to="/waitlist"
          className="group flex items-center gap-2 bg-white rounded-full px-5 py-2.5 text-sm font-semibold border border-[rgba(30,13,1,0.08)] hover:shadow-md transition-all duration-300"
          style={{ color: 'var(--vs-text)' }}
        >
          <span>Join Waitlist</span>
          <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </div>
    </nav>
  );
}
