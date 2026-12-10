import createMDX from '@next/mdx';

const withMDX = createMDX();
const exportForPages = process.env.PAGES_EXPORT === 'true';

/** @type {import('next').NextConfig} */
const nextConfig = {
  agentRules: false,
  pageExtensions: ['ts', 'tsx', 'mdx'],
  ...(exportForPages
    ? {
        output: 'export',
        basePath: process.env.NEXT_PUBLIC_BASE_PATH ?? '',
        trailingSlash: true,
        images: { unoptimized: true },
      }
    : {
        async redirects() {
          return [
            {
              source: '/projects/hue-pop',
              destination: '/projects/zigzen',
              permanent: true,
            },
          ];
        },
      }),
};

export default withMDX(nextConfig);
