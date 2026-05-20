import { Html, Head, Main, NextScript } from "next/document";

const CSS_FILES = [
  "themify-icons.css","font-awesome.min.css","flaticon.css","bootstrap.min.css",
  "animate.css","owl.carousel.css","owl.theme.css","slick.css","slick-theme.css",
  "swiper.min.css","nice-select.css","owl.transitions.css","magnific-popup.css",
  "jquery.fancybox.css","odometer-theme-default.css","jquery-ui.css","auth-pages.css",
];

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        {CSS_FILES.map((f) => (
          <link key={f} rel="stylesheet" href={`/assets/css/${f}`} />
        ))}
        <link rel="stylesheet" href="/assets/sass/style.css" />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
