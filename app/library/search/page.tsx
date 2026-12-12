/**
 * /library/search?q=xxx — 搜索结果页
 */

import { Suspense } from 'react';
import SearchClient from './search-client';

export const metadata = {
  title: 'Search · Classics Library',
};

export default function SearchPage() {
  // 静态导出不支持服务端 searchParams,搜索逻辑已移入客户端组件
  return (
    <Suspense fallback={null}>
      <SearchClient />
    </Suspense>
  );
}
