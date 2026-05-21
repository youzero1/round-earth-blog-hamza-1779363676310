import { useCallback, useEffect, useMemo, useState } from 'react';
import type { Post } from '@/types';
import { seedPosts } from '@/lib/seed';
import { readJSON, writeJSON } from '@/lib/storage';

const STORAGE_KEY = 'roundEarth.posts.v1';

export function usePosts() {
  const [posts, setPosts] = useState<Post[]>([]);

  useEffect(() => {
    const stored = readJSON<Post[]>(STORAGE_KEY, []);
    if (stored && stored.length > 0) {
      setPosts(stored);
    } else {
      setPosts(seedPosts);
      writeJSON(STORAGE_KEY, seedPosts);
    }
  }, []);

  const persist = useCallback((next: Post[]) => {
    setPosts(next);
    writeJSON(STORAGE_KEY, next);
  }, []);

  const addPost = useCallback(
    (post: Post) => {
      persist([post, ...posts]);
    },
    [posts, persist]
  );

  const removePost = useCallback(
    (id: string) => {
      persist(posts.filter((p) => p.id !== id));
    },
    [posts, persist]
  );

  const getBySlug = useCallback(
    (slug: string) => posts.find((p) => p.slug === slug),
    [posts]
  );

  const categories = useMemo(() => {
    const set = new Set<string>();
    posts.forEach((p) => set.add(p.category));
    return Array.from(set).sort();
  }, [posts]);

  return { posts, addPost, removePost, getBySlug, categories };
}
