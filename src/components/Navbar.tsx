import { Link, NavLink } from 'react-router-dom';
import { Globe2, PenLine } from 'lucide-react';
import clsx from 'clsx';

export default function Navbar() {
  const linkClass = ({ isActive }: { isActive: boolean }) =>
    clsx(
      'px-3 py-2 rounded-md text-sm font-medium transition-colors',
      isActive
        ? 'text-earth-700 bg-earth-100'
        : 'text-slate-700 hover:text-earth-700 hover:bg-earth-50'
    );

  return (
    <header className="sticky top-0 z-30 bg-white/80 backdrop-blur border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-gradient-to-br from-earth-400 to-leaf-500 text-white shadow-sm group-hover:scale-105 transition-transform">
            <Globe2 className="w-5 h-5" />
          </span>
          <span className="font-bold text-lg tracking-tight">
            <span className="text-earth-600">round</span>
            <span className="text-leaf-600">Earth</span>
          </span>
        </Link>

        <nav className="flex items-center gap-1">
          <NavLink to="/" end className={linkClass}>
            Home
          </NavLink>
          <NavLink to="/blog" className={linkClass}>
            Blog
          </NavLink>
          <NavLink to="/about" className={linkClass}>
            About
          </NavLink>
          <Link
            to="/write"
            className="ml-2 inline-flex items-center gap-1.5 px-3 py-2 rounded-md bg-earth-600 text-white text-sm font-medium hover:bg-earth-700 transition-colors shadow-sm"
          >
            <PenLine className="w-4 h-4" />
            Write
          </Link>
        </nav>
      </div>
    </header>
  );
}
