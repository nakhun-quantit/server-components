'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { PostCard } from '../../components/PostCard';
import { LoadingCard, LoadingGrid } from '../../components/LoadingCard';
import { API_ENDPOINTS, formatBytes, formatDuration } from '../../lib/api';
import type { Post, User, Comment } from '../../types';

interface FetchState<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
  metrics: {
    duration: number;
    size: number;
  } | null;
}

function useClientFetch<T>(url: string, delay: number = 0) {
  const [state, setState] = useState<FetchState<T>>({
    data: null,
    loading: true,
    error: null,
    metrics: null,
  });

  const fetchData = useCallback(async () => {
    setState((prev) => ({ ...prev, loading: true, error: null }));
    const startTime = performance.now();

    try {
      // 지연 시뮬레이션
      if (delay > 0) {
        await new Promise((resolve) => setTimeout(resolve, delay));
      }

      const response = await fetch(url);
      const text = await response.text();
      const endTime = performance.now();

      setState({
        data: JSON.parse(text) as T,
        loading: false,
        error: null,
        metrics: {
          duration: Math.round(endTime - startTime),
          size: new Blob([text]).size,
        },
      });
    } catch (err) {
      setState({
        data: null,
        loading: false,
        error: err instanceof Error ? err.message : 'Unknown error',
        metrics: null,
      });
    }
  }, [url, delay]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return { ...state, refetch: fetchData };
}

// Posts 클라이언트 컴포넌트
function PostsSection() {
  const { data: posts, loading, metrics } = useClientFetch<Post[]>(
    API_ENDPOINTS.posts + '?_limit=6'
  );

  if (loading) {
    return <LoadingGrid />;
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-zinc-900 dark:text-white">
          📝 Posts (클라이언트에서 fetch)
        </h3>
        {metrics && (
          <div className="flex gap-2 text-xs">
            <span className="rounded bg-blue-100 px-2 py-1 text-blue-700 dark:bg-blue-900 dark:text-blue-300">
              {formatDuration(metrics.duration)}
            </span>
            <span className="rounded bg-zinc-100 px-2 py-1 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
              {formatBytes(metrics.size)}
            </span>
          </div>
        )}
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {posts?.map((post) => <PostCard key={post.id} post={post} />)}
      </div>
    </div>
  );
}

// Users 클라이언트 컴포넌트 (1초 지연)
function UsersSection() {
  const { data: users, loading, metrics } = useClientFetch<User[]>(
    API_ENDPOINTS.users + '?_limit=4',
    1000 // 1초 지연
  );

  if (loading) {
    return <LoadingCard title="👥 Users 로딩 중... (클라이언트 대기)" />;
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-zinc-900 dark:text-white">
          👥 Users (1초 지연 + fetch)
        </h3>
        {metrics && (
          <div className="flex gap-2 text-xs">
            <span className="rounded bg-blue-100 px-2 py-1 text-blue-700 dark:bg-blue-900 dark:text-blue-300">
              {formatDuration(metrics.duration)}
            </span>
            <span className="rounded bg-zinc-100 px-2 py-1 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
              {formatBytes(metrics.size)}
            </span>
          </div>
        )}
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {users?.map((user) => (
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

// Comments 클라이언트 컴포넌트 (2초 지연)
function CommentsSection() {
  const { data: comments, loading, metrics } = useClientFetch<Comment[]>(
    API_ENDPOINTS.comments + '?_limit=5',
    2000 // 2초 지연
  );

  if (loading) {
    return <LoadingCard title="💬 Comments 로딩 중... (클라이언트 대기)" />;
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-zinc-900 dark:text-white">
          💬 Comments (2초 지연 + fetch)
        </h3>
        {metrics && (
          <div className="flex gap-2 text-xs">
            <span className="rounded bg-blue-100 px-2 py-1 text-blue-700 dark:bg-blue-900 dark:text-blue-300">
              {formatDuration(metrics.duration)}
            </span>
            <span className="rounded bg-zinc-100 px-2 py-1 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
              {formatBytes(metrics.size)}
            </span>
          </div>
        )}
      </div>
      <div className="space-y-3">
        {comments?.map((comment) => (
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

export default function ClientDemoPage() {
  const [mounted, setMounted] = useState(false);
  const [hydrationTime, setHydrationTime] = useState<number | null>(null);

  useEffect(() => {
    const start = performance.now();
    setMounted(true);
    setHydrationTime(Math.round(performance.now() - start));
  }, []);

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
            💻 Client Component Demo
          </h1>
          <p className="mt-2 text-zinc-600 dark:text-zinc-400">
            기존 클라이언트 사이드 렌더링 방식의 데이터 페칭
          </p>
        </div>

        {/* 설명 */}
        <div className="mb-8 rounded-lg border border-blue-200 bg-blue-50 p-6 dark:border-blue-800 dark:bg-blue-950">
          <h2 className="mb-3 text-lg font-semibold text-blue-800 dark:text-blue-200">
            🔍 Client Component의 특징
          </h2>
          <ul className="space-y-2 text-sm text-blue-700 dark:text-blue-300">
            <li>
              • <strong>JavaScript Bundle 필요</strong>: 모든 컴포넌트 코드가 클라이언트로 전송됨
            </li>
            <li>
              • <strong>Waterfall 현상</strong>: JS 로드 → 하이드레이션 → 데이터 fetch 순서
            </li>
            <li>
              • <strong>CORS 이슈 가능</strong>: 브라우저에서 직접 API 호출시 CORS 설정 필요
            </li>
            <li>
              • <strong>SEO 제한</strong>: 초기 HTML에 데이터가 없어 검색 엔진이 인덱싱하기 어려움
            </li>
          </ul>
          {hydrationTime !== null && (
            <p className="mt-3 text-xs text-blue-600 dark:text-blue-400">
              Hydration 시간: {hydrationTime}ms
            </p>
          )}
        </div>

        {/* Data Fetching Demo */}
        {mounted && (
          <div className="space-y-8">
            <PostsSection />
            <UsersSection />
            <CommentsSection />
          </div>
        )}

        {/* 핵심 포인트 */}
        <div className="mt-8 rounded-lg border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
          <h3 className="mb-4 text-lg font-semibold text-zinc-900 dark:text-white">
            🎯 관찰 포인트
          </h3>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-lg bg-zinc-50 p-4 dark:bg-zinc-800">
              <p className="font-medium text-zinc-900 dark:text-white">
                1. Waterfall 현상
              </p>
              <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                페이지 로드 → JS 실행 → useEffect → fetch 순서로 진행됩니다.
              </p>
            </div>
            <div className="rounded-lg bg-zinc-50 p-4 dark:bg-zinc-800">
              <p className="font-medium text-zinc-900 dark:text-white">
                2. Network 탭 확인
              </p>
              <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                DevTools에서 API 호출이 클라이언트에서 발생하는 것을 확인하세요.
              </p>
            </div>
            <div className="rounded-lg bg-zinc-50 p-4 dark:bg-zinc-800">
              <p className="font-medium text-zinc-900 dark:text-white">
                3. JS Bundle 크기
              </p>
              <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                이 페이지의 컴포넌트 로직이 클라이언트 번들에 포함됩니다.
              </p>
            </div>
            <div className="rounded-lg bg-zinc-50 p-4 dark:bg-zinc-800">
              <p className="font-medium text-zinc-900 dark:text-white">
                4. 초기 로드 경험
              </p>
              <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                빈 화면 → 로딩 → 데이터 표시 순서로 사용자가 경험합니다.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
