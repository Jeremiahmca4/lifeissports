/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ["@lis/ui", "@lis/commerce", "@lis/printful", "@lis/stripe", "@lis/seo"],
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "files.cdn.printful.com" },
      { protocol: "https", hostname: "printful-upload.s3-accelerate.amazonaws.com" },
    ],
  },
};

export default nextConfig;
