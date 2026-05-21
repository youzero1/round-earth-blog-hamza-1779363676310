import { Link } from 'react-router-dom';
import { ArrowRight, Leaf, Sparkles, Waves } from 'lucide-react';
import { usePosts } from '@/hooks/usePosts';
import PostCard from '@/components/PostCard';

export default function HomePage() {
  const { posts } = usePosts();
  const featured = posts[0];
  const rest = posts.slice(1, 7);

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-earth-50 via-white to-leaf-50" />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12 md:pt-24 md:pb-16">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-earth-200 text-earth-700 text-xs font-medium">
              <Sparkles className="w-3.5 h-3.5" /> A blog about our beautiful, round planet
            </span>
            <h1 className="mt-5 text-4xl md:text-6xl font-extrabold tracking-tight text-slate-900 leading-tight">
              Stories from the <span className="text-earth-600">blue</span> and{' '}
              <span className="text-leaf-600">green</span> world.
            </h1>
            <p className="mt-5 text-lg text-slate-600 max-w-2xl">
              roundEarth is a quiet corner of the internet for curious minds — exploring science,
              climate, oceans, and the small habits that keep our home worth coming back to.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                to="/blog"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-earth-600 text-white font-medium hover:bg-earth-700 transition-colors shadow-sm"
              >
                Read the blog <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/write"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-white border border-slate-200 text-slate-800 font-medium hover:border-earth-300 hover:text-earth-700 transition-colors"
              >
                Write a story
              </Link>
            </div>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-3 max-w-3xl">
            <FeatureChip icon={<Sparkles className="w-4 h-4" />} label="Curious science" />
            <FeatureChip icon={<Waves className="w-4 h-4" />} label="Ocean dispatches" />
            <FeatureChip icon={<Leaf className="w-4 h-4" />} label="Everyday eco wins" />
          </div>
        </div>
      </section>

      {/* Featured */}
      {featured && (
        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-2">
          <PostCard post={featured} featured />
        </section>
      )}

      {/* Latest grid */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-14">
        <div className="flex items-end justify-between mb-6">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900">Latest stories</h2>
            <p className="text-slate-600 mt-1">Fresh perspectives from our writers.</p>
          </div>
          <Link
            to="/blog"
            className="hidden sm:inline-flex items-center gap-1 text-earth-700 font-medium hover:underline"
          >
            View all <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((p) => (
            <PostCard key={p.id} post={p} />
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-20">
        <div className="rounded-2xl bg-gradient-to-br from-earth-600 to-leaf-600 text-white p-8 md:p-12 shadow-lg">
          <h3 className="text-2xl md:text-3xl font-bold max-w-2xl">
            Have a story about our planet? Share it with the roundEarth community.
          </h3>
          <p className="mt-3 text-white/90 max-w-2xl">
            Every post lives right here in your browser — no account needed. Just write.
          </p>
          <Link
            to="/write"
            className="mt-6 inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-white text-earth-700 font-semibold hover:bg-earth-50 transition-colors"
          >
            Start writing <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}

function FeatureChip({ icon, label }: { icon: any; label: string }) {
  return (
    <div className="flex items-center gap-2 px-4 py-3 rounded-lg bg-white border border-slate-200 text-sm text-slate-700">
      <span className="text-earth-600">{icon}</span>
      {label}
    </div>
  );
}
