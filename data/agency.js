// اطلاعات آژانس — تماس، لینک‌ها و اعضای تیم فقط از همین فایل خوانده می‌شوند.
// هر لینکی که خالی ('') باشد در سایت نمایش داده نمی‌شود.
const agency = {
  name: 'FasaDev',
  initials: 'FD',
  // TODO: ایمیل آژانس را جایگزین کنید. فعلاً ایمیل فرهاد است و فرم رزرو جلسه هم به همین آدرس می‌رود.
  email: 'farhadabasi1377fasa@gmail.com',
  whatsappNumber: '989109380416', // بدون + ؛ برای دکمه «ارسال با واتساپ» در فرم
  social: {
    linkedin: '', // صفحه لینکدین خود آژانس (لینکدین شخصی‌ها پایین، در team است)
    github: '',
    instagram: '', // TODO: اینستاگرام FasaDev
    whatsapp: 'https://wa.me/989109380416',
    telegram: 'https://t.me/+989109380416',
  },
  // آدرس سایت؛ روی ورسل خودکار پر می‌شود (next.config.mjs). برای دامنه اختصاصی NEXT_PUBLIC_SITE_URL را تنظیم کنید.
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL,
  ogImage: '/img/og.png',
  // job و bio کلید ترجمه‌اند (public/locales).
  team: [
    {
      id: 'maryam',
      name: 'Maryam Alipour',
      photo: '/img/mar.webp',
      job: 'member_maryam_job',
      bio: 'member_maryam_bio',
      skills: ['Next.js', 'React', 'WordPress', 'WooCommerce', 'Tailwind CSS'],
      links: {
        portfolio: 'https://maryamalipour.vercel.app/',
        linkedin: 'https://www.linkedin.com/in/maryam-alipour',
        instagram: 'https://www.instagram.com/alipourdev',
        whatsapp: 'https://wa.me/989193429924',
        telegram: 'https://t.me/+989193429924',
      },
    },
    {
      id: 'farhad',
      name: 'Farhad Abbasi',
      photo: '/img/farhadabbasi.webp',
      job: 'member_farhad_job',
      bio: 'member_farhad_bio',
      skills: ['Python', 'Django', 'FastAPI', 'Docker', 'SEO', 'Google Ads'],
      links: {
        portfolio: 'https://farhadabasi.vercel.app',
        linkedin: 'https://www.linkedin.com/in/farhadabbasidev',
        instagram: 'https://www.instagram.com/codedeutsch/',
        whatsapp: 'https://wa.me/989109380416',
        telegram: 'https://t.me/+989109380416',
      },
    },
  ],
};

export default agency;
