import { useCallback, useEffect, useState } from 'react';
import type { Comment } from '@/types';
import { readJSON, writeJSON } from '@/lib/storage';

const STORAGE_KEY = 'roundEarth.comments.v1';

export function useComments(postId: string) {
  const [comments, setComments] = useState<Comment[]>([]);

  useEffect(() => {
    const all = readJSON<Comment[]>(STORAGE_KEY, []);
    setComments(all.filter((c) => c.postId === postId));
  }, [postId]);

  const addComment = useCallback(
    (author: string, content: string) => {
      const all = readJSON<Comment[]>(STORAGE_KEY, []);
      const newComment: Comment = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        postId,
        author: author.trim() || 'Anonymous',
        content: content.trim(),
        createdAt: new Date().toISOString(),
      };
      const next = [...all, newComment];
      writeJSON(STORAGE_KEY, next);
      setComments(next.filter((c) => c.postId === postId));
    },
    [postId]
  );

  return { comments, addComment };
}
