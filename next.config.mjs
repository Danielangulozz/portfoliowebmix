/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Cada archivo que se sube a Supabase recibe un nombre nuevo, así que se puede guardar 31 días
    minimumCacheTTL: 2678400,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'wyioycujkamndrziossv.supabase.co',
        port: '',
        pathname: '/storage/v1/object/public/**',
      },
    ],
  },
  async headers() {
    return [
      {
        source: '/media/:path*',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=604800, stale-while-revalidate=86400' }],
      },
    ];
  },
};

export default nextConfig;
