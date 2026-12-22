import { Html, Head, Main, NextScript } from 'next/document';

// Applies the theme before the first paint, so it doesn't flash. Dark is the
// default; light only when the visitor chose it.
const themeScript = `(function(){var t;try{t=localStorage.getItem('fasadev-theme')}catch(e){}if(t!=='light'){document.documentElement.classList.add('dark')}})();`;

export default function Document(props) {
  const locale = props.__NEXT_DATA__?.locale || 'en';
  return (
    <Html dir="ltr" lang={locale}>
      <Head>
        <meta name="theme-color" content="#0c1115" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
