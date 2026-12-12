/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ['lunar-javascript'],
  // GitHub Pages 静态托管:全站 SSG 导出,排盘为客户端计算(iztro)
  output: 'export',
};

module.exports = nextConfig;
