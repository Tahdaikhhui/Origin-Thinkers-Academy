/** @type {import('next').NextConfig} */
const basePath=process.env.NEXT_PUBLIC_BASE_PATH||"";
if(basePath && !/^\/[A-Za-z0-9_-]+(?:\/[A-Za-z0-9_-]+)*$/.test(basePath))throw new Error("Invalid base path");
export default {output:"export",trailingSlash:true,images:{unoptimized:true},basePath,reactStrictMode:true};
