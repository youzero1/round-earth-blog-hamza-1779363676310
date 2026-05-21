import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { PenLine } from 'lucide-react';
import { usePosts } from '@/hooks/usePosts';
import { slugify } from '@/lib/format';
import type { Post } from '@/types';

const DEFAULT_COVER =
  'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1600&q=80';

export default function WritePage() {
  const { addPost } = usePosts();
  const navigate = useNavigate();

  const [title, setTitle] = useState('');
  const [excerpt, setExcerpt] = useState('');
  const [content, setContent] = useState('');
  const [author, setAuthor] = useState('');
  const [category, setCategory] = useState('Science');
  const [coverImage, setCoverImage] = useState('');
  const [tags, setTags] = useState('');

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;

    const words = content.trim().split(/\s+/).length;
    const readTime = Math.max(1, Math.round(words / 200));

    const post: Post = {
      id: `${Date.now()}`,
      slug: slugify(title) || `post-${Date.now()}`,
      title: title.trim(),
      excerpt: excerpt.trim() || content.trim().slice(0, 140) + '…',
      content: content.trim(),
      author: author.trim() || 'Anonymous',
      category: category.trim() || 'General',
      coverImage: coverImage.trim() || DEFAULT_COVER,
      tags: tags
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
      readTime,
      publishedAt: new Date().toISOString(),
    };

    addPost(post);
    navigate(`/post/${post.slug}`);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-20">
      <header className="mb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-earth-100 text-earth-700 text-xs font-medium">
          <PenLine className="w-3.5 h-3.5" /> New story
        </div>
        <h1 className="mt-3 text-3xl md:text-4xl font-bold text-slate-900">Write for roundEarth</h1>
        <p className="mt-2 text-slate-600">
          Your post will be saved in this browser. Use a blank line between paragraphs.
          Start a line with <code className="bg-slate-100 px-1 rounded">## </code> for a heading
          or <code className="bg-slate-100 px-1 rounded">&gt; </code> for a quote.
        </p>
      </header>

      <form onSubmit={handleSubmit} className="grid gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <Field label="Title" required>
          <input
            value={title}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setTitle(e.target.value)}
            required
            placeholder="A great title about our planet"
            className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-earth-400 focus:border-earth-400"
          />
        </Field>

        <Field label="Short excerpt">
          <input
            value={excerpt}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setExcerpt(e.target.value)}
            placeholder="A one-line summary (optional)"
            className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-earth-400 focus:border-earth-400"
          />
        </Field>

        <div className="grid sm:grid-cols-2 gap-4">
          <Field label="Author">
            <input
              value={author}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setAuthor(e.target.value)}
              placeholder="Your name"
              className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-earth-400 focus:border-earth-400"
            />
          </Field>
          <Field label="Category">
            <select
              value={category}
              onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setCategory(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-earth-400 focus:border-earth-400"
            >
              <option>Science</option>
              <option>Climate</option>
              <option>Oceans</option>
              <option>Lifestyle</option>
              <option>Travel</option>
              <option>General</option>
            </select>
          </Field>
        </div>

        <Field label="Cover image URL">
          <input
            value={coverImage}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setCoverImage(e.target.value)}
            placeholder="https://..."
            className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-earth-400 focus:border-earth-400"
          />
        </Field>

        <Field label="Tags" hint="Comma-separated">
          <input
            value={tags}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setTags(e.target.value)}
            placeholder="climate, nature, hope"
            className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-earth-400 focus:border-earth-400"
          />
        </Field>

        <Field label="Content" required>
          <textarea
            value={content}
            onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setContent(e.target.value)}
            required
            rows={12}
            placeholder={'Tell your story...\n\nUse blank lines between paragraphs.'}
            className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-earth-400 focus:border-earth-400 resize-y font-mono text-sm leading-relaxed"
          />
        </Field>

        <div className="flex items-center gap-3 mt-2">
          <button
            type="submit"
            className="px-5 py-2.5 rounded-lg bg-earth-600 text-white font-medium hover:bg-earth-700 transition-colors"
          >
            Publish story
          </button>
          <button
            type="button"
            onClick={() => navigate('/blog')}
            className="px-5 py-2.5 rounded-lg border border-slate-200 text-slate-700 font-medium hover:bg-slate-50"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

function Field({
  label,
  hint,
  required,
  children,
}: {
  label: string;
  hint?: string;
  required?: boolean;
  children: any;
}) {
  return (
    <label className="block">
      <div className="flex items-center justify-between mb-1.5">
        <span className="text-sm font-medium text-slate-800">
          {label}
          {required && <span className="text-rose-500"> *</span>}
        </span>
        {hint && <span className="text-xs text-slate-400">{hint}</span>}
      </div>
      {children}
    </label>
  );
}
