const nextConfig = {
  webpack(config) {
    // قانون قبلی برای فایل‌های SVG را پیدا کن
    const fileLoaderRule = config.module.rules.find(rule => rule.test?.test?.('.svg'));

    // قانون جدید برای تبدیل SVG به کامپوننت (زمانی که به صورت import عادی بیاید)
    config.module.rules.push(
      {
        ...fileLoaderRule,
        test: /\.svg$/i,
        resourceQuery: /url/, // *.svg?url
      },
      {
        test: /\.svg$/i,
        issuer: fileLoaderRule.issuer,
        resourceQuery: { not: [...(fileLoaderRule.resourceQuery?.not || []), /url/] },
        use: ['@svgr/webpack'],
      }
    );

    // قانون قبلی را از پردازش SVGها معاف کن
    fileLoaderRule.exclude = /\.svg$/i;

    return config;
  },
};

export default nextConfig;