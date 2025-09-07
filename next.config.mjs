/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export', // 👈 this tells Next.js to statically export the site
  images: {
    unoptimized: true, // needed for export if you're using <Image />
  },
};

export default nextConfig;
