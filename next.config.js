/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ['lunar-javascript'],
  // GitHub Pages 静态托管:全站 SSG 导出,排盘为客户端计算(iztro)
  output: 'export',
  // Pages 子路径部署:资源与链接前缀
  basePath: '/ziwei-doushu-en',
  // /chart 链接生成 chart/index.html,子路径下可直达
  trailingSlash: true,
};

module.exports = nextConfig;
