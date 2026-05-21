import { Link } from 'react-router-dom';
import { Clock, User } from 'lucide-react';
import type { Post } from '@/types';
import { formatDate } from '@/lib/format';

type PostCardProps = {
  post: Post;
  featured?: boolean;
};

export default function PostCard({ post, featured = false }: PostCardProps) {
  if (featured) {
    return (
      <Link
        to={`/post/${post.slug}`}
        className="group block relative overflow-hidden rounded-2xl shadow-lg bg-slate-900"
      >
        <div className="aspect-[16/9] md:aspect-[21/9] w-full overflow-hidden">
          <img
            src={post.coverImage}
            alt={post.title}
            className="w-full h-full object-cover opacity-80 group-hover:scale-105 group-hover:opacity-90 transition-all duration-500"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/40 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10 text-white">
          <span className="inline-block text-xs font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-earth-500/90">
            {post.category}
          </span>
          <h2 className="mt-3 text-2xl md:text-4xl font-bold leading-tight max-w-3xl">
            {post.title}
          </h2>
          <p className="mt-2 text-slate-200 max-w-2xl md:text-lg">{post.excerpt}</p>
          <div className="mt-4 flex items-center gap-4 text-sm text-slate-200">
            <span className="flex items-center gap-1.5"><User className="w-4 h-4" />{post.author}</span>
            <span className="flex items-center gap-1.5"><Clock className="w-4 h-4" />{post.readTime} min read</span>
            <span>{formatDate(post.publishedAt)}</span>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link
      to={`/post/${post.slug}`}
      className="group block bg-white rounded-xl overflow-hidden border border-slate-200 hover:border-earth-300 hover:shadow-md transition-all"
    >
      <div className="aspect-[16/10] w-full overflow-hidden bg-slate-100">
        <img
          src={post.coverImage}
          alt={post.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>
      <div className="p-5">
        <div className="flex items-center gap-2 text-xs">
          <span className="font-semibold uppercase tracking-wider text-earth-600">
            {post.category}
          </span>
          <span className="text-slate-300">•</span>
          <span className="text-slate-500">{formatDate(post.publishedAt)}</span>
        </div>
        <h3 className="mt-2 text-lg font-bold text-slate-900 group-hover:text-earth-700 transition-colors leading-snug">
          {post.title}
        </h3>
        <p className="mt-2 text-sm text-slate-600 line-clamp-3">{post.excerpt}</p>
        <div className="mt-4 flex items-center justify-between text-xs text-slate-500">
          <span className="flex items-center gap-1.5"><User className="w-3.5 h-3.5" />{post.author}</span>
          <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" />{post.readTime} min</span>
        </div>
      </div>
    </Link>
  );
}
