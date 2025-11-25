// API Endpoints
// JSONPlaceholder: 무료 테스트 API (빠른 응답)
// httpbin.org/delay: 지연 테스트 API (설정 가능한 지연)

export const API_ENDPOINTS = {
  // 빠른 응답 API
  posts: 'https://jsonplaceholder.typicode.com/posts',
  users: 'https://jsonplaceholder.typicode.com/users',
  comments: 'https://jsonplaceholder.typicode.com/comments',
  photos: 'https://jsonplaceholder.typicode.com/photos',

  // 지연 응답 API (초 단위)
  delay: (seconds: number) => `https://httpbin.org/delay/${seconds}`,

  // 큰 데이터셋
  allPosts: 'https://jsonplaceholder.typicode.com/posts', // 100개
  allPhotos: 'https://jsonplaceholder.typicode.com/photos', // 5000개
} as const;

// 데이터 페칭 유틸리티
export async function fetchWithMetrics<T>(url: string): Promise<{
  data: T;
  metrics: {
    duration: number;
    size: number;
  };
}> {
  const startTime = performance.now();
  const response = await fetch(url);
  const text = await response.text();
  const endTime = performance.now();

  return {
    data: JSON.parse(text) as T,
    metrics: {
      duration: Math.round(endTime - startTime),
      size: new Blob([text]).size,
    },
  };
}

// 바이트를 읽기 쉬운 형식으로 변환
export function formatBytes(bytes: number): string {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

// 밀리초를 읽기 쉬운 형식으로 변환
export function formatDuration(ms: number): string {
  if (ms < 1000) return `${ms}ms`;
  return `${(ms / 1000).toFixed(2)}s`;
}
