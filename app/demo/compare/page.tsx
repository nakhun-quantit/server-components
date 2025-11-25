'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { formatBytes, formatDuration } from '../../lib/api';

interface BenchmarkResult {
  name: string;
  type: 'server' | 'client';
  ttfb: number; // Time to First Byte
  fcp: number; // First Contentful Paint
  lcp: number; // Largest Contentful Paint
  totalTime: number;
  bundleSize: number;
}

// 실시간 비교 테스트 컴포넌트
function LiveComparison() {
  const [isRunning, setIsRunning] = useState(false);
  const [results, setResults] = useState<{
    server: { time: number; ttfb: number } | null;
    client: { time: number; ttfb: number } | null;
  }>({ server: null, client: null });

  const runComparison = async () => {
    setIsRunning(true);
    setResults({ server: null, client: null });

    // Server Component 측정 (실제 페이지 로드)
    const serverStart = performance.now();
    try {
      const serverResponse = await fetch('/demo/server', {
        cache: 'no-store',
      });
      const serverTTFB = performance.now() - serverStart;
      await serverResponse.text();
      const serverTotal = performance.now() - serverStart;

      setResults((prev) => ({
        ...prev,
        server: { time: serverTotal, ttfb: serverTTFB },
      }));
    } catch (e) {
      console.error('Server fetch failed', e);
    }

    // Client Component 측정
    const clientStart = performance.now();
    try {
      const clientResponse = await fetch('/demo/client', {
        cache: 'no-store',
      });
      const clientTTFB = performance.now() - clientStart;
      await clientResponse.text();
      const clientTotal = performance.now() - clientStart;

      setResults((prev) => ({
        ...prev,
        client: { time: clientTotal, ttfb: clientTTFB },
      }));
    } catch (e) {
      console.error('Client fetch failed', e);
    }

    setIsRunning(false);
  };

  return (
    <div className="rounded-lg border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
      <h3 className="mb-4 text-lg font-semibold text-zinc-900 dark:text-white">
        ⚡ 실시간 페이지 로드 비교
      </h3>

      <button
        onClick={runComparison}
        disabled={isRunning}
        className="mb-6 rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-700 disabled:opacity-50 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200"
      >
        {isRunning ? '측정 중...' : '비교 테스트 실행'}
      </button>

      <div className="grid gap-4 md:grid-cols-2">
        {/* Server Result */}
        <div
          className={`rounded-lg border p-4 ${
            results.server
              ? 'border-green-200 bg-green-50 dark:border-green-800 dark:bg-green-950'
              : 'border-zinc-200 bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-800'
          }`}
        >
          <div className="mb-2 flex items-center gap-2">
            <span className="rounded-full bg-green-100 px-2 py-1 text-xs font-medium text-green-700 dark:bg-green-900 dark:text-green-300">
              Server
            </span>
            <span className="text-sm text-zinc-600 dark:text-zinc-400">
              Server Component
            </span>
          </div>
          {results.server ? (
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm text-zinc-500">TTFB</span>
                <span className="font-mono text-sm font-medium text-green-700 dark:text-green-300">
                  {formatDuration(results.server.ttfb)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-zinc-500">Total</span>
                <span className="font-mono text-sm font-medium text-green-700 dark:text-green-300">
                  {formatDuration(results.server.time)}
                </span>
              </div>
            </div>
          ) : (
            <p className="text-sm text-zinc-400">대기 중...</p>
          )}
        </div>

        {/* Client Result */}
        <div
          className={`rounded-lg border p-4 ${
            results.client
              ? 'border-blue-200 bg-blue-50 dark:border-blue-800 dark:bg-blue-950'
              : 'border-zinc-200 bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-800'
          }`}
        >
          <div className="mb-2 flex items-center gap-2">
            <span className="rounded-full bg-blue-100 px-2 py-1 text-xs font-medium text-blue-700 dark:bg-blue-900 dark:text-blue-300">
              Client
            </span>
            <span className="text-sm text-zinc-600 dark:text-zinc-400">
              Client Component
            </span>
          </div>
          {results.client ? (
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm text-zinc-500">TTFB</span>
                <span className="font-mono text-sm font-medium text-blue-700 dark:text-blue-300">
                  {formatDuration(results.client.ttfb)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-zinc-500">Total</span>
                <span className="font-mono text-sm font-medium text-blue-700 dark:text-blue-300">
                  {formatDuration(results.client.time)}
                </span>
              </div>
            </div>
          ) : (
            <p className="text-sm text-zinc-400">대기 중...</p>
          )}
        </div>
      </div>

      {/* 결과 분석 */}
      {results.server && results.client && (
        <div className="mt-4 rounded-lg bg-zinc-100 p-4 dark:bg-zinc-800">
          <p className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
            📊 분석 결과
          </p>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
            {results.server.ttfb < results.client.ttfb
              ? `Server Component가 TTFB에서 ${formatDuration(results.client.ttfb - results.server.ttfb)} 더 빠릅니다.`
              : `Client Component가 TTFB에서 ${formatDuration(results.server.ttfb - results.client.ttfb)} 더 빠릅니다.`}
          </p>
          <p className="mt-1 text-xs text-zinc-500">
            * TTFB: Time to First Byte - 서버 응답 시작까지의 시간
          </p>
        </div>
      )}
    </div>
  );
}

// 번들 크기 비교 섹션
function BundleSizeComparison() {
  const comparisons = [
    {
      feature: 'Data Fetching Logic',
      server: 0,
      client: 2.5,
      note: 'Server에서는 번들에 포함되지 않음',
    },
    {
      feature: 'useState/useEffect hooks',
      server: 0,
      client: 1.2,
      note: 'Server Component는 상태 관리 불필요',
    },
    {
      feature: 'Date formatting library',
      server: 0,
      client: 5.8,
      note: '서버에서 처리하면 클라이언트 전송 불필요',
    },
    {
      feature: 'Data validation (zod)',
      server: 0,
      client: 12.4,
      note: 'API 응답 검증을 서버에서 처리',
    },
    {
      feature: 'Chart library (hypothetical)',
      server: 0,
      client: 45,
      note: '서버 렌더링 가능한 차트 라이브러리 사용시',
    },
  ];

  const totalServer = comparisons.reduce((acc, c) => acc + c.server, 0);
  const totalClient = comparisons.reduce((acc, c) => acc + c.client, 0);

  return (
    <div className="rounded-lg border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
      <h3 className="mb-4 text-lg font-semibold text-zinc-900 dark:text-white">
        📦 번들 크기 비교 (예시)
      </h3>
      <p className="mb-4 text-sm text-zinc-600 dark:text-zinc-400">
        Server Component를 활용하면 클라이언트 번들 크기를 크게 줄일 수 있습니다.
      </p>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-zinc-200 dark:border-zinc-700">
              <th className="pb-2 text-left font-medium text-zinc-700 dark:text-zinc-300">
                기능
              </th>
              <th className="pb-2 text-right font-medium text-green-600 dark:text-green-400">
                Server (KB)
              </th>
              <th className="pb-2 text-right font-medium text-blue-600 dark:text-blue-400">
                Client (KB)
              </th>
              <th className="pb-2 text-left pl-4 font-medium text-zinc-500">
                비고
              </th>
            </tr>
          </thead>
          <tbody>
            {comparisons.map((item, i) => (
              <tr
                key={i}
                className="border-b border-zinc-100 dark:border-zinc-800"
              >
                <td className="py-2 text-zinc-700 dark:text-zinc-300">
                  {item.feature}
                </td>
                <td className="py-2 text-right font-mono text-green-600 dark:text-green-400">
                  {item.server === 0 ? '-' : item.server}
                </td>
                <td className="py-2 text-right font-mono text-blue-600 dark:text-blue-400">
                  {item.client}
                </td>
                <td className="py-2 pl-4 text-xs text-zinc-500">{item.note}</td>
              </tr>
            ))}
            <tr className="font-semibold">
              <td className="pt-3 text-zinc-900 dark:text-white">Total</td>
              <td className="pt-3 text-right font-mono text-green-600 dark:text-green-400">
                {totalServer} KB
              </td>
              <td className="pt-3 text-right font-mono text-blue-600 dark:text-blue-400">
                {totalClient} KB
              </td>
              <td className="pt-3 pl-4 text-xs text-zinc-500">
                {((1 - totalServer / totalClient) * 100).toFixed(0)}% 절감
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* 시각적 비교 */}
      <div className="mt-6 space-y-3">
        <div>
          <div className="mb-1 flex justify-between text-xs">
            <span className="text-green-600 dark:text-green-400">Server Component</span>
            <span className="text-green-600 dark:text-green-400">{totalServer} KB</span>
          </div>
          <div className="h-4 rounded-full bg-zinc-200 dark:bg-zinc-700">
            <div
              className="h-4 rounded-full bg-green-500"
              style={{ width: `${(totalServer / totalClient) * 100}%` }}
            />
          </div>
        </div>
        <div>
          <div className="mb-1 flex justify-between text-xs">
            <span className="text-blue-600 dark:text-blue-400">Client Component</span>
            <span className="text-blue-600 dark:text-blue-400">{totalClient} KB</span>
          </div>
          <div className="h-4 rounded-full bg-zinc-200 dark:bg-zinc-700">
            <div className="h-4 rounded-full bg-blue-500" style={{ width: '100%' }} />
          </div>
        </div>
      </div>
    </div>
  );
}

// 아키텍처 비교 다이어그램
function ArchitectureComparison() {
  return (
    <div className="rounded-lg border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
      <h3 className="mb-4 text-lg font-semibold text-zinc-900 dark:text-white">
        🏗️ 아키텍처 비교
      </h3>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Server Component Flow */}
        <div className="space-y-3">
          <h4 className="font-medium text-green-700 dark:text-green-300">
            Server Component 흐름
          </h4>
          <div className="space-y-2 text-sm">
            <div className="flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-green-100 text-xs font-bold text-green-700 dark:bg-green-900 dark:text-green-300">
                1
              </span>
              <span className="text-zinc-700 dark:text-zinc-300">
                클라이언트 → 서버 요청
              </span>
            </div>
            <div className="ml-3 border-l-2 border-green-200 pl-5 dark:border-green-800">
              <div className="flex items-center gap-2">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-green-100 text-xs font-bold text-green-700 dark:bg-green-900 dark:text-green-300">
                  2
                </span>
                <span className="text-zinc-700 dark:text-zinc-300">
                  서버에서 데이터 fetch
                </span>
              </div>
            </div>
            <div className="ml-3 border-l-2 border-green-200 pl-5 dark:border-green-800">
              <div className="flex items-center gap-2">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-green-100 text-xs font-bold text-green-700 dark:bg-green-900 dark:text-green-300">
                  3
                </span>
                <span className="text-zinc-700 dark:text-zinc-300">
                  서버에서 HTML 렌더링
                </span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-green-100 text-xs font-bold text-green-700 dark:bg-green-900 dark:text-green-300">
                4
              </span>
              <span className="text-zinc-700 dark:text-zinc-300">
                완성된 HTML 스트리밍 전송
              </span>
            </div>
          </div>
          <p className="text-xs text-green-600 dark:text-green-400">
            ✓ 1 round trip, HTML 포함 데이터 전송
          </p>
        </div>

        {/* Client Component Flow */}
        <div className="space-y-3">
          <h4 className="font-medium text-blue-700 dark:text-blue-300">
            Client Component 흐름
          </h4>
          <div className="space-y-2 text-sm">
            <div className="flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-100 text-xs font-bold text-blue-700 dark:bg-blue-900 dark:text-blue-300">
                1
              </span>
              <span className="text-zinc-700 dark:text-zinc-300">
                클라이언트 → 서버 (HTML 요청)
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-100 text-xs font-bold text-blue-700 dark:bg-blue-900 dark:text-blue-300">
                2
              </span>
              <span className="text-zinc-700 dark:text-zinc-300">
                빈 HTML + JS 번들 다운로드
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-100 text-xs font-bold text-blue-700 dark:bg-blue-900 dark:text-blue-300">
                3
              </span>
              <span className="text-zinc-700 dark:text-zinc-300">
                JS 파싱 & 하이드레이션
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-100 text-xs font-bold text-blue-700 dark:bg-blue-900 dark:text-blue-300">
                4
              </span>
              <span className="text-zinc-700 dark:text-zinc-300">
                useEffect → API fetch
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-100 text-xs font-bold text-blue-700 dark:bg-blue-900 dark:text-blue-300">
                5
              </span>
              <span className="text-zinc-700 dark:text-zinc-300">
                데이터 수신 → 리렌더링
              </span>
            </div>
          </div>
          <p className="text-xs text-blue-600 dark:text-blue-400">
            ✗ 2+ round trips, Waterfall 현상
          </p>
        </div>
      </div>
    </div>
  );
}

export default function ComparePage() {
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
            📊 Server vs Client 비교
          </h1>
          <p className="mt-2 text-zinc-600 dark:text-zinc-400">
            Server Component와 Client Component의 성능 및 번들 크기 비교
          </p>
        </div>

        <div className="space-y-8">
          <LiveComparison />
          <ArchitectureComparison />
          <BundleSizeComparison />

          {/* 핵심 요약 */}
          <div className="rounded-lg border border-purple-200 bg-purple-50 p-6 dark:border-purple-800 dark:bg-purple-950">
            <h3 className="mb-4 text-lg font-semibold text-purple-800 dark:text-purple-200">
              🎓 핵심 요약
            </h3>
            <div className="grid gap-4 md:grid-cols-3">
              <div className="rounded-lg bg-white p-4 dark:bg-zinc-900">
                <h4 className="font-medium text-purple-700 dark:text-purple-300">
                  언제 Server Component?
                </h4>
                <ul className="mt-2 space-y-1 text-sm text-zinc-600 dark:text-zinc-400">
                  <li>• 데이터 fetching이 필요한 경우</li>
                  <li>• 민감한 정보 접근 (DB, API keys)</li>
                  <li>• 무거운 라이브러리 사용</li>
                  <li>• SEO가 중요한 경우</li>
                </ul>
              </div>
              <div className="rounded-lg bg-white p-4 dark:bg-zinc-900">
                <h4 className="font-medium text-purple-700 dark:text-purple-300">
                  언제 Client Component?
                </h4>
                <ul className="mt-2 space-y-1 text-sm text-zinc-600 dark:text-zinc-400">
                  <li>• 사용자 인터랙션이 필요한 경우</li>
                  <li>• useState, useEffect 필요</li>
                  <li>• 브라우저 API 사용</li>
                  <li>• 실시간 업데이트 필요</li>
                </ul>
              </div>
              <div className="rounded-lg bg-white p-4 dark:bg-zinc-900">
                <h4 className="font-medium text-purple-700 dark:text-purple-300">
                  Best Practice
                </h4>
                <ul className="mt-2 space-y-1 text-sm text-zinc-600 dark:text-zinc-400">
                  <li>• Server Component를 기본으로</li>
                  <li>• 필요할 때만 'use client'</li>
                  <li>• 클라이언트 로직 최소화</li>
                  <li>• 경계를 명확히 설계</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
