import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950">
      <div className="mx-auto max-w-4xl px-4 py-16">
        {/* Hero Section */}
        <header className="mb-16 text-center">
          <h1 className="text-4xl font-bold tracking-tight text-zinc-900 dark:text-white sm:text-5xl">
            Next.js 16 + React 19
          </h1>
          <h2 className="mt-2 text-2xl font-semibold text-zinc-600 dark:text-zinc-400">
            Server Component Study
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-zinc-500 dark:text-zinc-400">
            서버 자원을 활용한 렌더링의 이점을 직접 체험하고 비교해보세요
          </p>
        </header>

        {/* Demo Cards */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {/* Server Component Demo */}
          <Link
            href="/demo/server"
            className="group rounded-xl border border-zinc-200 bg-white p-6 transition-all hover:border-green-300 hover:shadow-lg dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-green-700"
          >
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-green-100 text-2xl dark:bg-green-900">
              🖥️
            </div>
            <h3 className="mb-2 text-xl font-semibold text-zinc-900 group-hover:text-green-600 dark:text-white dark:group-hover:text-green-400">
              Server Component
            </h3>
            <p className="mb-4 text-sm text-zinc-600 dark:text-zinc-400">
              서버에서 데이터를 fetch하고 HTML을 스트리밍으로 전송합니다.
            </p>
            <ul className="space-y-1 text-xs text-zinc-500 dark:text-zinc-500">
              <li>✓ Zero Bundle Size</li>
              <li>✓ Streaming SSR</li>
              <li>✓ Suspense 활용</li>
            </ul>
          </Link>

          {/* Client Component Demo */}
          <Link
            href="/demo/client"
            className="group rounded-xl border border-zinc-200 bg-white p-6 transition-all hover:border-blue-300 hover:shadow-lg dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-blue-700"
          >
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-blue-100 text-2xl dark:bg-blue-900">
              💻
            </div>
            <h3 className="mb-2 text-xl font-semibold text-zinc-900 group-hover:text-blue-600 dark:text-white dark:group-hover:text-blue-400">
              Client Component
            </h3>
            <p className="mb-4 text-sm text-zinc-600 dark:text-zinc-400">
              브라우저에서 JS를 실행하고 데이터를 fetch합니다.
            </p>
            <ul className="space-y-1 text-xs text-zinc-500 dark:text-zinc-500">
              <li>✓ useState/useEffect</li>
              <li>✓ 브라우저 API 접근</li>
              <li>✓ 인터랙션 처리</li>
            </ul>
          </Link>

          {/* Comparison */}
          <Link
            href="/demo/compare"
            className="group rounded-xl border border-zinc-200 bg-white p-6 transition-all hover:border-purple-300 hover:shadow-lg dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-purple-700"
          >
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-purple-100 text-2xl dark:bg-purple-900">
              📊
            </div>
            <h3 className="mb-2 text-xl font-semibold text-zinc-900 group-hover:text-purple-600 dark:text-white dark:group-hover:text-purple-400">
              비교 분석
            </h3>
            <p className="mb-4 text-sm text-zinc-600 dark:text-zinc-400">
              Server와 Client 방식의 성능, 번들 크기를 비교합니다.
            </p>
            <ul className="space-y-1 text-xs text-zinc-500 dark:text-zinc-500">
              <li>✓ TTFB 비교</li>
              <li>✓ 번들 크기 분석</li>
              <li>✓ 아키텍처 비교</li>
            </ul>
          </Link>
        </div>

        {/* Key Concepts */}
        <section className="mt-16">
          <h2 className="mb-8 text-center text-2xl font-bold text-zinc-900 dark:text-white">
            핵심 개념
          </h2>

          <div className="grid gap-6 md:grid-cols-2">
            {/* Server Component Benefits */}
            <div className="rounded-xl border border-green-200 bg-green-50 p-6 dark:border-green-800 dark:bg-green-950">
              <h3 className="mb-4 text-lg font-semibold text-green-800 dark:text-green-200">
                Server Component의 이점
              </h3>
              <ul className="space-y-3 text-sm text-green-700 dark:text-green-300">
                <li className="flex items-start gap-2">
                  <span className="mt-0.5">📦</span>
                  <div>
                    <strong>Zero Bundle Size</strong>
                    <p className="text-green-600 dark:text-green-400">
                      컴포넌트 코드가 클라이언트로 전송되지 않음
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-0.5">🔐</span>
                  <div>
                    <strong>보안 강화</strong>
                    <p className="text-green-600 dark:text-green-400">
                      API 키, DB 연결 정보가 클라이언트에 노출되지 않음
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-0.5">⚡</span>
                  <div>
                    <strong>빠른 TTFB</strong>
                    <p className="text-green-600 dark:text-green-400">
                      서버에서 직접 데이터를 fetch하여 렌더링
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-0.5">🌊</span>
                  <div>
                    <strong>Streaming</strong>
                    <p className="text-green-600 dark:text-green-400">
                      준비된 부분부터 점진적으로 사용자에게 전송
                    </p>
                  </div>
                </li>
              </ul>
            </div>

            {/* Client Component Use Cases */}
            <div className="rounded-xl border border-blue-200 bg-blue-50 p-6 dark:border-blue-800 dark:bg-blue-950">
              <h3 className="mb-4 text-lg font-semibold text-blue-800 dark:text-blue-200">
                Client Component가 필요한 경우
              </h3>
              <ul className="space-y-3 text-sm text-blue-700 dark:text-blue-300">
                <li className="flex items-start gap-2">
                  <span className="mt-0.5">🖱️</span>
                  <div>
                    <strong>인터랙션</strong>
                    <p className="text-blue-600 dark:text-blue-400">
                      onClick, onChange 등 이벤트 핸들러 필요시
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-0.5">🔄</span>
                  <div>
                    <strong>상태 관리</strong>
                    <p className="text-blue-600 dark:text-blue-400">
                      useState, useReducer 등 리액트 상태 사용시
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-0.5">🌐</span>
                  <div>
                    <strong>브라우저 API</strong>
                    <p className="text-blue-600 dark:text-blue-400">
                      localStorage, geolocation 등 브라우저 전용 API
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-0.5">📡</span>
                  <div>
                    <strong>실시간 업데이트</strong>
                    <p className="text-blue-600 dark:text-blue-400">
                      WebSocket, Server-Sent Events 등
                    </p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* API Info */}
        <section className="mt-16">
          <h2 className="mb-6 text-center text-2xl font-bold text-zinc-900 dark:text-white">
            사용된 외부 API
          </h2>
          <div className="rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <h4 className="font-medium text-zinc-900 dark:text-white">
                  JSONPlaceholder
                </h4>
                <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                  무료 REST API 테스트 서비스. Posts, Users, Comments 등 다양한 엔드포인트 제공.
                </p>
                <code className="mt-2 block text-xs text-zinc-500">
                  https://jsonplaceholder.typicode.com/
                </code>
              </div>
              <div>
                <h4 className="font-medium text-zinc-900 dark:text-white">
                  httpbin.org
                </h4>
                <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                  HTTP 요청 테스트 서비스. 지연 시간 테스트를 위한 /delay 엔드포인트 제공.
                </p>
                <code className="mt-2 block text-xs text-zinc-500">
                  https://httpbin.org/delay/:seconds
                </code>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="mt-16 text-center text-sm text-zinc-500 dark:text-zinc-500">
          <p>Built with Next.js 16 & React 19</p>
          <p className="mt-1">Server Component & Streaming SSR Study Project</p>
        </footer>
      </div>
    </div>
  );
}
