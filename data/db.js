// پروژه‌های نمونه‌کار. name و description کلید ترجمه در public/locales هستند.
// role = نوع کار (کلید ترجمه، روی کارت نمایش داده می‌شود):
//   role_product = محصول خودمان | role_full = طراحی، اجرا و سئو | role_team = کار تیمی با فساگستر | role_seo = فقط سئو
// فعلاً همه پروژه‌ها از فرهاد است. TODO: پروژه‌های مریم را هم به همین شکل اضافه کنید (عکس در public/img).
// برای پنهان کردن یک پروژه، کافی است آن را با /* */ کامنت کنید.
const db = {
  "projects": [
    {
      "id": 16,
      "name": "proj_fasagostar",
      "href": "https://fasagostar.org/",
      "imageSrc": "/img/fasa/fasagostar.png",
      "description": "fasagostarDescription",
      "role": "role_full",
      "tags": ["Python", "Django", "SEO"]
    },
    {
      "id": 3,
      "name": "proj_rasad",
      "href": "https://rasadkon.ir/",
      "imageSrc": "/img/fasa/rasad.jpg",
      "description": "rasadDescription",
      "role": "role_product",
      "tags": ["Startup", "Lead generation", "Maps"]
    },
    {
      "id": 2,
      "name": "proj_asoon",
      "href": "https://asoon.ai/",
      "imageSrc": "/img/fasa/asoon.jpg",
      "description": "asoonDescription",
      "role": "role_full",
      "tags": ["AI", "UI/UX", "SEO"]
    },
    {
      "id": 1,
      "name": "proj_aramgallery",
      "href": "https://aramgallerygold.com/",
      "imageSrc": "/img/fasa/aramgallery.jpg",
      "description": "aramgalleryDescription",
      "role": "role_full",
      "tags": ["E-commerce", "Tailwind CSS", "SEO"]
    },
    {
      "id": 7,
      "name": "proj_mehrfaraz",
      "href": "https://mehrfaraz.org/",
      "imageSrc": "/img/fasa/mehrfaraz.jpg",
      "description": "mehrfarazDescription",
      "role": "role_full",
      "tags": ["Wholesale", "Tailwind CSS", "SEO"]
    },
    {
      "id": 8,
      "name": "proj_faridehranjbar",
      "href": "https://faridehranjbar-scalp.com/",
      "imageSrc": "/img/fasa/faridehranjbar.webp",
      "description": "faridehranjbarDescription",
      "role": "role_full",
      "tags": ["Medical", "E-commerce", "SEO"]
    },
    {
      "id": 9,
      "name": "proj_antiqueforosh",
      "href": "https://antiqueforosh.com/",
      "imageSrc": "/img/fasa/antiqueforosh.webp",
      "description": "antiqueforoshDescription",
      "role": "role_team",
      "tags": ["Custom", "Startup"]
    },
    {
      "id": 17,
      "name": "proj_aira",
      "href": "https://airaco.ir/",
      "imageSrc": "/img/fasa/aira.png",
      "description": "airaDescription",
      "role": "role_team",
      "tags": ["WordPress", "Elementor", "Corporate"]
    },
    {
      "id": 5,
      "name": "proj_cartonroyal",
      "href": "https://cartonroyal.ir/",
      "imageSrc": "/img/fasa/cartonroyal.jpg",
      "description": "cartonroyalDescription",
      "role": "role_team",
      "tags": ["WooCommerce", "Elementor", "E-commerce"]
    },
    {
      "id": 6,
      "name": "proj_roshiga",
      "href": "https://roshigahoney.com/",
      "imageSrc": "/img/fasa/roshiga.jpg",
      "description": "roshigaDescription",
      "role": "role_team",
      "tags": ["WooCommerce", "Elementor", "E-commerce"]
    },
    {
      "id": 4,
      "name": "proj_pjlift",
      "href": "https://pjlift.ir/",
      "imageSrc": "/img/fasa/pjlift.jpg",
      "description": "pjliftDescription",
      "role": "role_seo",
      "tags": ["Technical SEO", "On-Page SEO", "Rank Math"]
    },
    {
      "id": 15,
      "name": "proj_niroucable",
      "href": "https://niroucable.com/",
      "imageSrc": "/img/fasa/niroucable.webp",
      "description": "niroucableDescription",
      "role": "role_seo",
      "tags": ["Technical SEO", "On-Page SEO"]
    }
  ]
};

export default db;
