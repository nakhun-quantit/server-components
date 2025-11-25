'use client';

import { formatBytes, formatDuration } from '../lib/api';

interface MetricsDisplayProps {
  label: string;
  duration: number;
  size: number;
  renderType: 'server' | 'client';
}

export function MetricsDisplay({
  label,
  duration,
  size,
  renderType,
}: MetricsDisplayProps) {
  const bgColor =
    renderType === 'server'
      ? 'bg-green-50 border-green-200 dark:bg-green-950 dark:border-green-800'
      : 'bg-blue-50 border-blue-200 dark:bg-blue-950 dark:border-blue-800';

  const textColor =
    renderType === 'server'
      ? 'text-green-700 dark:text-green-300'
      : 'text-blue-700 dark:text-blue-300';

  return (
    <div className={`rounded-lg border p-4 ${bgColor}`}>
      <div className="flex items-center gap-2">
        <span
          className={`inline-flex items-center rounded-full px-2 py-1 text-xs font-medium ${textColor} ${
            renderType === 'server'
              ? 'bg-green-100 dark:bg-green-900'
              : 'bg-blue-100 dark:bg-blue-900'
          }`}
        >
          {renderType === 'server' ? '🖥️ Server' : '💻 Client'}
        </span>
        <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
          {label}
        </span>
      </div>
      <div className="mt-3 grid grid-cols-2 gap-4">
        <div>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">응답 시간</p>
          <p className={`text-lg font-semibold ${textColor}`}>
            {formatDuration(duration)}
          </p>
        </div>
        <div>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">데이터 크기</p>
          <p className={`text-lg font-semibold ${textColor}`}>
            {formatBytes(size)}
          </p>
        </div>
      </div>
    </div>
  );
}

interface ComparisonMetricsProps {
  serverMetrics: { duration: number; size: number };
  clientMetrics: { duration: number; size: number };
}

export function ComparisonMetrics({
  serverMetrics,
  clientMetrics,
}: ComparisonMetricsProps) {
  const timeDiff = clientMetrics.duration - serverMetrics.duration;
  const sizeDiff = clientMetrics.size - serverMetrics.size;

  return (
    <div className="rounded-lg border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-700 dark:bg-zinc-900">
      <h4 className="mb-3 text-sm font-medium text-zinc-700 dark:text-zinc-300">
        📊 비교 분석
      </h4>
      <div className="space-y-2 text-sm">
        <div className="flex justify-between">
          <span className="text-zinc-600 dark:text-zinc-400">시간 차이</span>
          <span
            className={
              timeDiff > 0
                ? 'text-green-600 dark:text-green-400'
                : 'text-red-600 dark:text-red-400'
            }
          >
            {timeDiff > 0 ? `서버가 ${formatDuration(timeDiff)} 빠름` : `클라이언트가 ${formatDuration(Math.abs(timeDiff))} 빠름`}
          </span>
        </div>
        <div className="flex justify-between">
          <span className="text-zinc-600 dark:text-zinc-400">
            클라이언트 전송량
          </span>
          <span className="text-zinc-700 dark:text-zinc-300">
            {formatBytes(clientMetrics.size)}
          </span>
        </div>
      </div>
    </div>
  );
}
