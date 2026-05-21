import { Link } from 'react-router-dom';
import { Globe2 } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-24 text-center">
      <Globe2 className="w-12 h-12 mx-auto text-earth-500" />
      <h1 className="mt-4 text-4xl font-extrabold text-slate-900">Lost in orbit</h1>
      <p className="mt-3 text-slate-600">
        We couldn't find that page. Maybe it slipped behind the moon.
      </p>
      <Link
        to="/"
        className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-earth-600 text-white font-medium hover:bg-earth-700"
      >
        Back home
      </Link>
    </div>
  );
}
