import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="relative py-16 md:pt-20 md:pb-8 px-5 md:px-[30px]">
      <div className="max-w-[1136px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-8">
          {/* Left side */}
          <div className="max-w-[360px]">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <svg width="36" height="36" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="32" height="32" rx="8" fill="#f97518"/>
                <path d="M10 8L18 8L13 17H20L11 26L14 18H10L10 8Z" fill="white"/>
              </svg>
              <span className="font-geist text-xl font-medium tracking-tight" style={{ color: 'var(--vs-text)' }}>VibeStack</span>
            </Link>
            <p className="text-sm font-medium leading-[1.7em] mb-6" style={{ color: 'var(--vs-text-muted)' }}>
              The AI-native platform that takes you from idea to product. Build, launch, and scale with intelligent automation.
            </p>

            {/* Social icons */}
            <div className="flex items-center gap-3">
              <a href="#" className="w-10 h-10 rounded-full border flex items-center justify-center opacity-50 hover:opacity-100 transition-opacity" style={{ borderColor: 'rgba(30,13,1,0.12)' }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 4l11.733 16h4.267l-11.733 -16h-4.267z" />
                  <path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772" />
                </svg>
              </a>
              <a href="#" className="w-10 h-10 rounded-full border flex items-center justify-center opacity-50 hover:opacity-100 transition-opacity" style={{ borderColor: 'rgba(30,13,1,0.12)' }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 4m0 2a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2z" />
                  <path d="M8 11l0 5" />
                  <path d="M8 8l0 .01" />
                  <path d="M12 16l0 -5" />
                  <path d="M16 16v-3a2 2 0 0 0 -4 0" />
                </svg>
              </a>
              <a href="#" className="w-10 h-10 rounded-full border flex items-center justify-center opacity-50 hover:opacity-100 transition-opacity" style={{ borderColor: 'rgba(30,13,1,0.12)' }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="18" cy="6" r="1" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-6 border-t" style={{ borderColor: 'rgba(30,13,1,0.08)' }}>
          <p className="text-sm font-medium" style={{ color: 'var(--vs-text-muted)' }}>
            © 2025 VibeStack. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
