const path = require('path');

module.exports = {
  i18n: {
    locales: ['en', 'de'],
    defaultLocale: 'en',
    localeDetection: false,
  },
  localePath: path.resolve('./public/locales'),
  // در حالت توسعه، تغییر فایل‌های ترجمه بدون ری‌استارت سرور دیده می‌شود
  reloadOnPrerender: process.env.NODE_ENV === 'development',
};
