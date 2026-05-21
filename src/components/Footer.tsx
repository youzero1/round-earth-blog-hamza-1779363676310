import { Globe2, Github, Twitter, Rss } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-slate-200 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid gap-8 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-gradient-to-br from-earth-400 to-leaf-500 text-white">
              <Globe2 className="w-4 h-4" />
            </span>
            <span className="font-bold">
              <span className="text-earth-600">round</span>
              <span className="text-leaf-600">Earth</span>
            </span>
          </div>
          <p className="mt-3 text-sm text-slate-600 max-w-xs">
            Stories, science and small ideas about the planet we share.
          </p>
        </div>
        <div>
          <h4 className="font-semibold text-slate-800 text-sm uppercase tracking-wide">Explore</h4>
          <ul className="mt-3 space-y-2 text-sm text-slate-600">
            <li>Science</li>
            <li>Climate</li>
            <li>Oceans</li>
            <li>Lifestyle</li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold text-slate-800 text-sm uppercase tracking-wide">Follow</h4>
          <div className="mt-3 flex items-center gap-3 text-slate-500">
            <a href="#" aria-label="Twitter" className="hover:text-earth-600"><Twitter className="w-5 h-5" /></a>
            <a href="#" aria-label="GitHub" className="hover:text-earth-600"><Github className="w-5 h-5" /></a>
            <a href="#" aria-label="RSS" className="hover:text-earth-600"><Rss className="w-5 h-5" /></a>
          </div>
        </div>
      </div>
      <div className="border-t border-slate-200 py-4 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} roundEarth. Made with care for one small planet.
      </div>
    </footer>
  );
}
