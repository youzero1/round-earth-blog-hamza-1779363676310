import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Clock, Trash2, User } from 'lucide-react';
import { usePosts } from '@/hooks/usePosts';
import { useComments } from '@/hooks/useComments';
import { formatDate } from '@/lib/format';

export default function PostPage() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { getBySlug, removePost } = usePosts();
  const post = slug ? getBySlug(slug) : undefined;

  if (!post) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-slate-900">Story not found</h1>
        <p className="mt-2 text-slate-600">
          It may have drifted off the map. Try heading back to the blog.
        </p>
        <Link
          to="/blog"
          className="mt-6 inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-earth-600 text-white font-medium hover:bg-earth-700"
        >
          <ArrowLeft className="w-4 h-4" /> Back to blog
        </Link>
      </div>
    );
  }

  return (
    <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
      <Link
        to="/blog"
        className="inline-flex items-center gap-1 text-sm text-slate-500 hover:text-earth-700"
      >
        <ArrowLeft className="w-4 h-4" /> Back to all stories
      </Link>

      <header className="mt-6">
        <span className="inline-block text-xs font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-earth-100 text-earth-700">
          {post.category}
        </span>
        <h1 className="mt-3 text-3xl md:text-5xl font-extrabold text-slate-900 leading-tight">
          {post.title}
        </h1>
        <p className="mt-4 text-lg text-slate-600">{post.excerpt}</p>
        <div className="mt-5 flex flex-wrap items-center gap-4 text-sm text-slate-500">
          <span className="flex items-center gap-1.5"><User className="w-4 h-4" />{post.author}</span>
          <span className="flex items-center gap-1.5"><Clock className="w-4 h-4" />{post.readTime} min read</span>
          <span>{formatDate(post.publishedAt)}</span>
          <button
            type="button"
            onClick={() => {
              if (confirm('Delete this post? This cannot be undone.')) {
                removePost(post.id);
                navigate('/blog');
              }
            }}
            className="ml-auto inline-flex items-center gap-1 text-rose-600 hover:text-rose-700 text-sm"
          >
            <Trash2 className="w-4 h-4" /> Delete
          </button>
        </div>
      </header>

      <div className="mt-8 aspect-[16/9] w-full overflow-hidden rounded-2xl bg-slate-100">
        <img src={post.coverImage} alt={post.title} className="w-full h-full object-cover" />
      </div>

      <div className="prose-content mt-10 text-slate-800 text-[1.05rem]">
        {renderContent(post.content)}
      </div>

      <div className="mt-10 flex flex-wrap gap-2">
        {post.tags.map((t) => (
          <span
            key={t}
            className="px-2.5 py-1 text-xs rounded-full bg-slate-100 text-slate-600"
          >
            #{t}
          </span>
        ))}
      </div>

      <CommentsSection postId={post.id} />
    </article>
  );
}

function renderContent(content: string) {
  const blocks = content.split(/\n\n+/);
  return blocks.map((block, idx) => {
    if (block.startsWith('## ')) {
      return <h2 key={idx}>{block.replace(/^##\s+/, '')}</h2>;
    }
    if (block.startsWith('> ')) {
      return <blockquote key={idx}>{block.replace(/^>\s+/, '')}</blockquote>;
    }
    return <p key={idx}>{block}</p>;
  });
}

function CommentsSection({ postId }: { postId: string }) {
  const { comments, addComment } = useComments(postId);
  const [author, setAuthor] = useState('');
  const [content, setContent] = useState('');

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!content.trim()) return;
    addComment(author, content);
    setAuthor('');
    setContent('');
  };

  return (
    <section className="mt-14 mb-20 border-t border-slate-200 pt-10">
      <h3 className="text-xl font-bold text-slate-900">
        Comments <span className="text-slate-400 font-medium">({comments.length})</span>
      </h3>

      <form onSubmit={handleSubmit} className="mt-5 bg-white p-5 rounded-xl border border-slate-200">
        <div className="grid gap-3">
          <input
            value={author}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setAuthor(e.target.value)}
            placeholder="Your name (optional)"
            className="px-3 py-2 rounded-lg border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-earth-400 focus:border-earth-400"
          />
          <textarea
            value={content}
            onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setContent(e.target.value)}
            placeholder="Share your thoughts..."
            rows={3}
            required
            className="px-3 py-2 rounded-lg border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-earth-400 focus:border-earth-400 resize-y"
          />
          <div>
            <button
              type="submit"
              className="px-4 py-2 rounded-lg bg-earth-600 text-white font-medium hover:bg-earth-700 transition-colors"
            >
              Post comment
            </button>
          </div>
        </div>
      </form>

      <ul className="mt-6 space-y-4">
        {comments.length === 0 ? (
          <li className="text-slate-500 text-sm">Be the first to comment.</li>
        ) : (
          comments.map((c) => (
            <li key={c.id} className="p-4 rounded-xl bg-white border border-slate-200">
              <div className="flex items-center justify-between text-sm">
                <span className="font-semibold text-slate-800">{c.author}</span>
                <span className="text-slate-400 text-xs">
                  {new Date(c.createdAt).toLocaleString()}
                </span>
              </div>
              <p className="mt-2 text-slate-700 whitespace-pre-wrap">{c.content}</p>
            </li>
          ))
        )}
      </ul>
    </section>
  );
}
