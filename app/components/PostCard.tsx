import type { Post } from '../types';

interface PostCardProps {
  post: Post;
}

export function PostCard({ post }: PostCardProps) {
  return (
    <article className="rounded-lg border border-zinc-200 p-4 transition-shadow hover:shadow-md dark:border-zinc-800">
      <div className="mb-2 flex items-center gap-2">
        <span className="rounded-full bg-zinc-100 px-2 py-0.5 text-xs text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400">
          #{post.id}
        </span>
        <span className="text-xs text-zinc-400">User {post.userId}</span>
      </div>
      <h3 className="mb-2 line-clamp-2 text-sm font-medium text-zinc-900 dark:text-zinc-100">
        {post.title}
      </h3>
      <p className="line-clamp-3 text-xs text-zinc-600 dark:text-zinc-400">
        {post.body}
      </p>
    </article>
  );
}
