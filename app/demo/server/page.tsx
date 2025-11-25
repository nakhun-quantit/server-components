import { Suspense } from 'react';
import Link from 'next/link';
import { PostCard } from '../../components/PostCard';
import { LoadingCard, LoadingGrid } from '../../components/LoadingCard';
import { API_ENDPOINTS, formatBytes, formatDuration } from '../../lib/api';
import type { Post, User, Comment } from '../../types';

// 서버에서 Posts 데이터 가져오기
async function PostsSection() {
  const startTime = Date.now();
  const response = await fetch(API_ENDPOINTS.posts + '?_limit=6');
  const posts: Post[] = await response.json();
  const duration = Date.now() - startTime;
  const size = JSON.stringify(posts).length;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-zinc-900 dark:text-white">
          📝 Posts (서버에서 fetch)
        </h3>
        <div className="flex gap-2 text-xs">
          <span className="rounded bg-green-100 px-2 py-1 text-green-700 dark:bg-green-900 dark:text-green-300">
            {formatDuration(duration)}
          </span>
          <span className="rounded bg-zinc-100 px-2 py-1 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
            {formatBytes(size)}
          </span>
        </div>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
    </div>
  );
}

// 서버에서 Users 데이터 가져오기 (약간의 지연 시뮬레이션)
async function UsersSection() {
  const startTime = Date.now();

  // 지연 시뮬레이션 (실제 느린 API 대신 사용)
  await new Promise((resolve) => setTimeout(resolve, 1000));

  const response = await fetch(API_ENDPOINTS.users + '?_limit=4');
  const users: User[] = await response.json();
  const duration = Date.now() - startTime;
  const size = JSON.stringify(users).length;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-zinc-900 dark:text-white">
          👥 Users (1초 지연 + fetch)
        </h3>
        <div className="flex gap-2 text-xs">
          <span className="rounded bg-green-100 px-2 py-1 text-green-700 dark:bg-green-900 dark:text-green-300">
            {formatDuration(duration)}
          </span>
          <span className="rounded bg-zinc-100 px-2 py-1 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
            {formatBytes(size)}
          </span>
        </div>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {users.map((user) => (
          <div
            key={user.id}
            className="rounded-lg border border-zinc-200 p-4 dark:border-zinc-800"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-purple-500 text-sm font-bold text-white">
                {user.name.charAt(0)}
              </div>
              <div>
                <p className="font-medium text-zinc-900 dark:text-white">
                  {user.name}
                </p>
                <p className="text-xs text-zinc-500">@{user.username}</p>
              </div>
            </div>
            <div className="mt-3 text-xs text-zinc-600 dark:text-zinc-400">
              <p>📧 {user.email}</p>
              <p>🏢 {user.company.name}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// 서버에서 Comments 데이터 가져오기 (더 긴 지연)
async function CommentsSection() {
  const startTime = Date.now();

  // 2초 지연 시뮬레이션
  await new Promise((resolve) => setTimeout(resolve, 2000));

  const response = await fetch(API_ENDPOINTS.comments + '?_limit=5');
  const comments: Comment[] = await response.json();
  const duration = Date.now() - startTime;
  const size = JSON.stringify(comments).length;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-zinc-900 dark:text-white">
          💬 Comments (2초 지연 + fetch)
        </h3>
        <div className="flex gap-2 text-xs">
          <span className="rounded bg-green-100 px-2 py-1 text-green-700 dark:bg-green-900 dark:text-green-300">
            {formatDuration(duration)}
          </span>
          <span className="rounded bg-zinc-100 px-2 py-1 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
            {formatBytes(size)}
          </span>
        </div>
      </div>
      <div className="space-y-3">
        {comments.map((comment) => (
          <div
            key={comment.id}
            className="rounded-lg border border-zinc-200 p-4 dark:border-zinc-800"
          >
            <div className="mb-2 flex items-center justify-between">
              <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
                {comment.name}
              </span>
              <span className="text-xs text-zinc-400">{comment.email}</span>
            </div>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              {comment.body}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function ServerDemoPage() {
  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950">
      <div className="mx-auto max-w-6xl px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <Link
            href="/"
            className="mb-4 inline-flex items-center text-sm text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300"
          >
            ← 메인으로
          </Link>
          <h1 className="text-3xl font-bold text-zinc-900 dark:text-white">
            🖥️ Server Component Demo
          </h1>
          <p className="mt-2 text-zinc-600 dark:text-zinc-400">
            React 19 Server Component + Streaming을 활용한 데이터 페칭
          </p>
        </div>

        {/* 설명 */}
        <div className="mb-8 rounded-lg border border-green-200 bg-green-50 p-6 dark:border-green-800 dark:bg-green-950">
          <h2 className="mb-3 text-lg font-semibold text-green-800 dark:text-green-200">
            ✨ Server Component의 이점
          </h2>
          <ul className="space-y-2 text-sm text-green-700 dark:text-green-300">
            <li>
              • <strong>Zero Bundle Size</strong>: 이 컴포넌트의 JS는 클라이언트로 전송되지 않음
            </li>
            <li>
              • <strong>Streaming</strong>: 각 섹션이 준비되는 대로 순차적으로 표시됨
            </li>
            <li>
              • <strong>Data Fetching</strong>: 서버에서 직접 API 호출 (CORS 문제 없음)
            </li>
            <li>
              • <strong>보안</strong>: API 키, DB 연결 등이 클라이언트에 노출되지 않음
            </li>
          </ul>
        </div>

        {/* Streaming Demo */}
        <div className="space-y-8">
          {/* Posts - 빠름 */}
          <Suspense fallback={<LoadingGrid />}>
            <PostsSection />
          </Suspense>

          {/* Users - 1초 지연 */}
          <Suspense
            fallback={
              <LoadingCard title="👥 Users 로딩 중... (Streaming 대기)" />
            }
          >
            <UsersSection />
          </Suspense>

          {/* Comments - 2초 지연 */}
          <Suspense
            fallback={
              <LoadingCard title="💬 Comments 로딩 중... (Streaming 대기)" />
            }
          >
            <CommentsSection />
          </Suspense>
        </div>

        {/* 핵심 포인트 */}
        <div className="mt-8 rounded-lg border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
          <h3 className="mb-4 text-lg font-semibold text-zinc-900 dark:text-white">
            🎯 관찰 포인트
          </h3>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-lg bg-zinc-50 p-4 dark:bg-zinc-800">
              <p className="font-medium text-zinc-900 dark:text-white">
                1. 순차적 렌더링
              </p>
              <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                Posts → Users → Comments 순으로 각각 준비되는 대로 화면에 표시됩니다.
              </p>
            </div>
            <div className="rounded-lg bg-zinc-50 p-4 dark:bg-zinc-800">
              <p className="font-medium text-zinc-900 dark:text-white">
                2. Network 탭 확인
              </p>
              <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                DevTools에서 HTML 응답이 chunked로 스트리밍되는 것을 확인하세요.
              </p>
            </div>
            <div className="rounded-lg bg-zinc-50 p-4 dark:bg-zinc-800">
              <p className="font-medium text-zinc-900 dark:text-white">
                3. JS Bundle 없음
              </p>
              <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                이 페이지의 데이터 페칭 로직은 클라이언트 번들에 포함되지 않습니다.
              </p>
            </div>
            <div className="rounded-lg bg-zinc-50 p-4 dark:bg-zinc-800">
              <p className="font-medium text-zinc-900 dark:text-white">
                4. 초기 로드 시간
              </p>
              <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                전체 페이지가 로드될 때까지 기다리지 않고 빠르게 콘텐츠를 볼 수 있습니다.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
