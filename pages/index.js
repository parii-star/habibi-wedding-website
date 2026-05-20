import Head from "next/head";
import Script from "next/script";
import { useEffect, useState } from "react";

export default function Home() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    attending: "yes",
    guests: "",
    what: "",
    meal: "",
  });
  const [status, setStatus] = useState(null);

  const initPlugins = () => {
    const $ = window.$;
    if (!$) return;

    // Hide preloader
    $(".preloader").fadeOut("slow");

    // Nice Select
    if ($.fn.niceSelect) $(".select").niceSelect();

    // Mobile nav
    const navbar = $(".navigation-holder");
    const openBtn = $(".mobail-menu .open-btn");
    const xbutton = $(".mobail-menu .navbar-toggler");
    openBtn.off("click").on("click", function (e) {
      e.stopImmediatePropagation();
      navbar.toggleClass("slideInn");
      xbutton.toggleClass("x-close");
      return false;
    });

    // Small nav
    const windowWidth = window.innerWidth;
    const mainNav = $("#navbar > ul");
    if (windowWidth <= 991) {
      mainNav.addClass("small-nav");
      $(".navigation-holder > .small-nav .sub-menu").hide();
      $(".navigation-holder > .small-nav .menu-item-has-children > a").off("click").on("click", function (e) {
        $(this).siblings().slideToggle();
        e.preventDefault();
        e.stopImmediatePropagation();
        $(this).toggleClass("rotate");
      });
    }

    // Header search
    $(".search-toggle-btn").off("click").on("click", function () {
      $(".header-search-form").toggleClass("header-search-content-toggle");
    });

    // Owl carousel
    if ($.fn.owlCarousel) {
      $(".portfolio-slide").owlCarousel({
        loop: true, autoplay: true, margin: 10, nav: false, dots: false,
        responsive: { 0: { items: 1 }, 600: { items: 2 }, 1000: { items: 4 } },
      });
    }

    // Fancybox
    if ($.fn.fancybox) $(".fancybox").fancybox();

    // WOW animations
    if (window.WOW) new window.WOW().init();

    // Parallax scene (hero layer depth effect)
    if (window.Parallax) {
      const scene = document.getElementById("scene");
      if (scene) new window.Parallax(scene);
      const scene2 = document.getElementById("scene-2");
      if (scene2) new window.Parallax(scene2);
    }

    // Point parallax — drives the bride/groom scroll path animation
    if ($.fn.pointparallax && $(".pointparallax").length) {
      $(".pointparallax").pointparallax();
    }

    // Sticky header on scroll
    $(window).off("scroll.header").on("scroll.header", function () {
      $(".wpo-site-header, .wpo-header-style-2").toggleClass("sticky-header", $(window).scrollTop() > 80);
    });
  };

  // Fallback: if scripts already loaded and onLoad already fired before hydration
  useEffect(() => {
    if (window.$ && window.$.fn && window.$.fn.owlCarousel) {
      initPlugins();
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/rsvp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      setStatus(res.ok ? "success" : "error");
      if (res.ok) setForm({ name: "", email: "", attending: "yes", guests: "", what: "", meal: "" });
    } catch {
      setStatus("error");
    }
  };

  return (
    <>
      <Head>
        <meta charSet="utf-8" />
        <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="shortcut icon" type="image/png" href="/assets/images/favicon.png" />
        <title>Habibi - Wedding &amp; Wedding Planner</title>
      </Head>

      {/* Load jQuery synchronously first, then plugins in order via onLoad chaining */}
      <Script src="/assets/js/jquery.min.js" strategy="beforeInteractive" />
      <Script src="/assets/js/bootstrap.bundle.min.js" strategy="afterInteractive" />
      <Script src="/assets/js/modernizr.custom.js" strategy="afterInteractive" />
      <Script src="/assets/js/jquery.pointparallax.min.js" strategy="afterInteractive" />
      <Script src="/assets/js/jquery-plugin-collection.js" strategy="afterInteractive" />
      <Script src="/assets/js/moving-animation.js" strategy="afterInteractive" />
      {/* onLoad fires after tilt loads — all plugins are ready, safe to init */}
      <Script
        src="/assets/js/tilt.jquery.min.js"
        strategy="afterInteractive"
        onLoad={initPlugins}
      />

      <div className="page-wrapper">
        {/* Preloader */}
        <div className="preloader">
          <div className="vertical-centered-box">
            <div className="content">
              <div className="loader-circle"></div>
              <div className="loader-line-mask"><div className="loader-line"></div></div>
              <img src="/assets/images/preloader.gif" alt="" />
            </div>
          </div>
        </div>

        {/* Header */}
        <header id="header">
          <div className="wpo-site-header wpo-header-style-2">
            <nav className="navigation navbar navbar-expand-lg navbar-light">
              <div className="container-fluid">
                <div className="row align-items-center">
                  <div className="col-lg-3 col-md-3 col-3 d-lg-none dl-block">
                    <div className="mobail-menu">
                      <button type="button" className="navbar-toggler open-btn">
                        <span className="sr-only">Toggle navigation</span>
                        <span className="icon-bar first-angle"></span>
                        <span className="icon-bar middle-angle"></span>
                        <span className="icon-bar last-angle"></span>
                      </button>
                    </div>
                  </div>
                  <div className="col-lg-2 col-md-6 col-6">
                    <div className="navbar-header">
                      <a className="navbar-brand" href="/">Habibi</a>
                    </div>
                  </div>
                  <div className="col-lg-8 col-md-1 col-1">
                    <div id="navbar" className="collapse navbar-collapse navigation-holder">
                      <button className="menu-close"><i className="ti-close"></i></button>
                      <ul className="nav navbar-nav mb-2 mb-lg-0">
                        <li><a href="/#couple">Couple</a></li>
                        <li><a href="/#story">Our Story</a></li>
                        <li><a href="/#gallery">Gallery</a></li>
                        <li><a href="/#event">Events</a></li>
                        <li><a href="/#rsvp">RSVP</a></li>
                      </ul>
                    </div>
                  </div>
                  <div className="col-lg-2 col-md-2 col-2">
                    <div className="header-right">
                      <div className="header-search-form-wrapper">
                        <div className="cart-search-contact">
                          <button className="search-toggle-btn"><i className="fi flaticon-search"></i></button>
                          <div className="header-search-form">
                            <form><div>
                              <input type="text" className="form-control" placeholder="Search here..." />
                              <button type="submit"><i className="fi flaticon-search"></i></button>
                            </div></form>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </nav>
          </div>
        </header>

        {/* Hero */}
        <section className="static-hero-s2">
          <div className="hero-container">
            <div className="hero-inner">
              <div className="container-fluid">
                <div className="row align-items-center">
                  <div className="col-xl-6 col-lg-6 col-12">
                    <div className="wpo-static-hero-inner">
                      <div className="slide-title-sub wow fadeInUp" data-wow-duration="1400ms">
                        <h3>Lucas &amp; Mia</h3>
                      </div>
                      <div className="slide-title wow fadeInUp" data-wow-duration="1500ms">
                        <h2>Save the Date</h2>
                      </div>
                      <div className="slide-text wow fadeInUp" data-wow-duration="1600ms">
                        <p>We Are Getting Married November 15, 2024</p>
                      </div>
                      <div className="shape-2 wow fadeInUp" data-wow-duration="1800ms">
                        <img src="/assets/images/slider/shape2.svg" alt="" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="static-hero-right">
            <div className="static-hero-img scene" id="scene">
              <div className="static-hero-img-inner">
                <img className="zoom" src="/assets/images/slider/hero-2.jpg" alt="" />
                <div className="hero-img-inner-shape"><img src="/assets/images/slider/shape9.svg" alt="" /></div>
                <div className="hero-img-inner-shape-2"><img src="/assets/images/slider/shape10.svg" alt="" /></div>
              </div>
              <div className="static-hero-shape-1 wow fadeInUp" data-wow-delay=".5s">
                <img src="/assets/images/slider/shape7.svg" alt="" />
              </div>
              <div className="static-hero-shape-2 wow fadeInDown" data-wow-delay=".5s">
                <img src="/assets/images/slider/shape8.svg" alt="" />
              </div>
              <div className="inner-image-1">
                <span className="layer" data-depth="0.25"><img src="/assets/images/slider/inner-1.jpg" alt="" /></span>
              </div>
              <div className="inner-image-2">
                <span className="layer" data-depth="0.45"><img src="/assets/images/slider/inner-2.jpg" alt="" /></span>
              </div>
            </div>
          </div>
        </section>

        {/* Couple */}
        <section className="wpo-couple-section-s2 section-padding" id="couple">
          <div className="container-fluid">
            <div className="couple-area clearfix">
              <div className="row align-items-center">
                <div className="col col-md-12 col-12">
                  <div className="couple-item-wrap pointparallax">
                    <div className="couple-img-wrap">
                      <div className="couple-common point__item" data-position="left-top" data-point="middle" data-path="280">
                        <div className="couple-img"><img src="/assets/images/couple/bride.png" alt="" /></div>
                      </div>
                      <div className="couple-common point__item" data-position="right" data-point="middle" data-path="280">
                        <div className="couple-img"><img src="/assets/images/couple/groom.png" alt="" /></div>
                      </div>
                    </div>
                    <div className="couple-common couple-text-wrap">
                      <div className="couple-text-l-item">
                        <div className="couple-text-bg point__item top" data-position="center-top" data-point="left" data-path="280">
                          <svg className="shape-bg" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 667 413" fill="none">
                            <path d="M666.082 212.859C663.967 197.547 655.652 181.032 639.387 163.277C611.196 132.471 572.902 114.388 538.985 92.1488C479.066 52.8841 411.743 4.50513 339.423 0.968758C247.811 -3.51551 167.797 56.4934 90.7001 101.19C56.2727 121.096 -3.09998 147.382 0.838745 199.188C2.55282 221.646 18.016 239.801 33.1874 255.369C86.1049 309.727 143.362 364.668 211.779 395.22C305.908 437.218 403.975 392.157 491.867 353.913C542.669 331.82 677.424 294.232 666.082 212.859Z" fill="" />
                          </svg>
                          <div className="outer-shape">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 669 424" fill="none">
                              <path d="M291.648 424C273.96 424 255.689 421.703 236.761 416.526C175.383 399.829 119.475 365.85 72.9029 334.825C69.4018 332.492 65.7548 330.159 62.0349 327.752C42.4872 315.211 20.3136 300.993 8.31507 280.175C-3.68345 259.395 -2.6623 234.166 11.1232 210.979C23.3406 190.49 42.3778 174.266 57.6586 161.215C75.784 145.757 92.9248 130.189 111.853 112.909C148.942 79.0397 190.992 40.65 241.83 17.9735C292.013 -4.37495 347.483 -5.94262 411.305 13.1611C440.846 22.0202 469.766 33.8324 497.738 45.2801L498.832 45.7176C511.196 50.7852 523.96 55.4517 536.323 60.0089C553.099 66.1702 570.495 72.5502 587.126 79.9511C588.949 80.7532 589.788 82.9406 588.986 84.7635C588.183 86.6228 586.031 87.4249 584.172 86.6228C567.76 79.2949 550.51 72.9877 533.807 66.8629C521.371 62.3057 508.533 57.6027 496.061 52.4986L494.967 52.0612C467.14 40.6864 438.402 28.9107 409.19 20.1609C347.082 1.56762 293.326 3.02591 244.785 24.6452C195.003 46.8113 153.428 84.7999 116.739 118.304C98.4681 135.002 80.5615 151.262 62.3632 166.756C47.4835 179.443 28.9569 195.23 17.3596 214.698C4.95986 235.515 3.93871 258.046 14.6243 276.493C25.7476 295.743 46.2071 308.867 65.9737 321.591C69.6936 323.997 73.377 326.367 76.951 328.7C123.049 359.397 178.3 393.011 238.694 409.417C337.418 436.286 418.563 382.438 497.009 330.377C507.512 323.414 518.38 316.195 529.066 309.341C533.734 306.352 538.949 303.107 544.492 299.644C596.972 266.978 684.791 212.365 655.907 146.048C651.604 136.168 644.164 126.507 633.807 117.284C632.311 115.935 632.166 113.638 633.515 112.143C634.864 110.648 637.162 110.502 638.657 111.851C649.817 121.768 657.877 132.304 662.581 143.132C693.982 215.208 602.807 271.936 548.358 305.841C542.815 309.268 537.673 312.513 533.005 315.503C522.355 322.32 511.524 329.539 501.057 336.502C436.032 379.668 369.256 424 291.648 424Z" fill="" />
                            </svg>
                          </div>
                          <div className="couple-text">
                            <h3>Jane Margrate</h3>
                            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Urna orci auctor vitae nisl. Erat fringilla pellentesque amet tempus. Commodo mi vitae, sagittis blandit.</p>
                            <div className="social"><ul>
                              <li><a href="#"><i className="ti-facebook"></i></a></li>
                              <li><a href="#"><i className="ti-twitter-alt"></i></a></li>
                              <li><a href="#"><i className="ti-instagram"></i></a></li>
                            </ul></div>
                          </div>
                          <div className="round-shape"><div className="inner"></div></div>
                        </div>
                      </div>
                      <div className="couple-text-r-item">
                        <div className="couple-text-bg point__item" data-position="left-bottom" data-point="right-bottom" data-path="280">
                          <svg className="shape-bg" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 591 440" fill="none">
                            <path d="M25.4114 57.986C-7.01725 96.9909 -4.11683 145.478 11.5491 183.165C41.245 254.568 93.5948 320.713 144.62 380.572C161.617 400.497 175.513 426.044 204.832 435.682C234.53 445.496 272.426 434.916 303.036 419.91C352.842 395.499 393.348 358.703 432.676 322.758C480.973 278.571 537.087 232.887 568.81 179.978C596.134 134.421 602.956 73.8999 561.072 43.6382C517.585 12.246 436.357 7.28966 376.423 4.79922C329.292 2.83538 281.155 3.3091 233.647 1.59968C173.101 -0.572324 96.6825 -2.76814 43.2131 40.5322C36.3646 46.0749 30.4711 51.9203 25.4114 57.986Z" fill="" />
                          </svg>
                          <div className="outer-shape">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 566 437" fill="none">
                              <path d="M557.035 59.4958C564.478 77.5535 567.026 97.5646 565.378 115.995C561.325 160.794 539.172 206.045 517.71 249.81C513.708 257.982 509.752 266.071 505.959 274.06C494.101 299.036 480.639 327.334 463.322 353.197C462.261 354.77 460.01 355.535 458.277 354.887C456.578 354.224 456.032 352.405 457.082 350.804C474.13 325.376 487.487 297.316 499.24 272.578C503.056 264.547 507.047 256.445 511.038 248.244C532.254 204.97 554.172 160.238 558.105 116.527C561.95 73.8902 542.395 22.4993 490.402 10.3764C484.007 8.89114 477.008 7.81724 469.578 7.18048C467.633 7.00837 466.437 5.48947 466.955 3.78303C467.474 2.07659 469.472 0.798638 471.416 0.970746C479.182 1.63142 486.563 2.74259 493.328 4.33495C525.8 11.8807 546.401 33.699 557.035 59.4958Z" fill="" />
                            </svg>
                          </div>
                          <div className="couple-text">
                            <h3>Robert Peter</h3>
                            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Urna orci auctor vitae nisl. Erat fringilla pellentesque amet tempus. Commodo mi vitae, sagittis blandit.</p>
                            <div className="social"><ul>
                              <li><a href="#"><i className="ti-facebook"></i></a></li>
                              <li><a href="#"><i className="ti-twitter-alt"></i></a></li>
                              <li><a href="#"><i className="ti-instagram"></i></a></li>
                            </ul></div>
                          </div>
                          <div className="round-shape"><div className="inner"></div></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="left-shape"><img src="/assets/images/couple/left.svg" alt="" /></div>
          <div className="right-shape"><img src="/assets/images/couple/right.svg" alt="" /></div>
        </section>

        {/* Story */}
        <section className="wpo-story-section-s2 section-padding" id="story">
          <div className="container">
            <div className="wpo-section-title">
              <span>Our Story</span>
              <h2>How it Happened</h2>
            </div>
            <div className="wpo-story-wrap">
              {[
                { date: "15 June 2014", title: "How we meet", img: "4.jpg", flower: "flower.svg" },
                { date: "12 Dec 2019", title: "He proposed, I said yes", img: "5.jpg", flower: "flower-2.svg", reverse: true },
                { date: "16 Jan 2022", title: "Our Engagement Day", img: "6.jpg", flower: "flower.svg" },
              ].map(({ date, title, img, flower, reverse }, i) => (
                <div className="wpo-story-item" key={i}>
                  <div className="row">
                    <div className={`col col-lg-6 col-12${reverse ? " order-lg-2 order-1" : ""}`}>
                      <div className="wpo-story-img"><img src={`/assets/images/story/${img}`} alt="" /></div>
                    </div>
                    <div className={`col col-lg-6 col-12${reverse ? " order-lg-1 order-2" : ""}`}>
                      <div className="wpo-story-content wow flipInX" data-wow-duration="1000ms">
                        <div className="thumb">
                          <span>{date}</span>
                          <div className="pin"><img src="/assets/images/story/pin.svg" alt="" /></div>
                        </div>
                        <h2>{title}</h2>
                        <p>Consectetur adipiscing elit. Fringilla at risus orci, tempus facilisi sed.</p>
                        <div className="flower"><img src={`/assets/images/story/${flower}`} alt="" /></div>
                      </div>
                    </div>
                  </div>
                  <div className="ring-wrap">
                    {[...Array(10)].map((_, j) => (
                      <div className="ring" key={j}><img src="/assets/images/story/ring.svg" alt="" /></div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="flower-shape-1"><img src="/assets/images/story/flower-shape1.svg" alt="" /></div>
          <div className="flower-shape-2"><img src="/assets/images/story/flower-shape2.svg" alt="" /></div>
          <div className="flower-shape-3"><img src="/assets/images/story/flower-shape3.svg" alt="" /></div>
          <div className="flower-shape-4"><img src="/assets/images/story/flower-shape4.svg" alt="" /></div>
        </section>

        {/* Gallery */}
        <section className="wpo-portfolio-section section-padding" id="gallery">
          <h2 className="hidden">Gallery</h2>
          <div className="container-fluid">
            <div className="row">
              <div className="col-lg-12">
                <div className="portfolio-grids gallery-container clearfix portfolio-slide owl-carousel">
                  {[1, 2, 3, 4, 5, 6].map((n) => (
                    <div className="grid" key={n}>
                      <div className="img-holder">
                        <a href={`/assets/images/portfolio/${n}.jpg`} className="fancybox" data-fancybox-group="gall-1">
                          <img src={`/assets/images/portfolio/${n}.jpg`} alt="" className="img img-responsive" />
                          <div className="hover-content"><i className="ti-plus"></i></div>
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Team */}
        <section className="wpo-team-section section-padding pt-0">
          <div className="container">
            <div className="wpo-section-title">
              <span>Important Persons</span>
              <h2>Bridesmaids &amp; Groomsmen</h2>
            </div>
            <div className="wpo-team-wrap" id="scene-2">
              <div className="row">
                {[
                  { name: "Jenny Wilson", role: "Bridesmaid", img: "img-1.jpg", mask: "mask-1.svg" },
                  { name: "Robert Fox", role: "Groomsmen", img: "img-2.jpg", mask: "mask-2.svg" },
                  { name: "Annette Black", role: "Bridesmaids", img: "img-3.jpg", mask: "mask-3.svg" },
                  { name: "Jenefer Abram", role: "Groomsmen", img: "img-4.jpg", mask: "mask-4.svg" },
                ].map(({ name, role, img, mask }, i) => (
                  <div className="col col-lg-3 col-md-6 col-sm-6 col-12" key={i}>
                    <div className="wpo-team-item wow fadeInUp" data-wow-duration={`${1000 + i * 200}ms`}>
                      <div className="wpo-team-img-wrap">
                        <div className="wpo-team-img" style={{
                          maskImage: `url(/assets/images/team/${mask})`,
                          WebkitMaskImage: `url(/assets/images/team/${mask})`,
                        }}>
                          <img src={`/assets/images/team/${img}`} alt="" />
                        </div>
                      </div>
                      <div className="wpo-team-text">
                        <h3>{name}</h3>
                        <span>{role}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* RSVP */}
        <section className="wpo-contact-section-s2 section-padding" id="rsvp">
          <div className="container-fluid">
            <div className="row justify-content-center">
              <div className="col col-xl-4 col-lg-6 col-md-6 col-12">
                <div className="wpo-contact-section-wrapper">
                  <div className="wpo-section-title"><h2>Are You Attending?</h2></div>
                  <div className="wpo-contact-form-area">
                    <form onSubmit={handleSubmit}>
                      <div>
                        <input type="text" className="form-control" name="name" placeholder="Name"
                          value={form.name} onChange={handleChange} required />
                      </div>
                      <div>
                        <input type="email" className="form-control" name="email" placeholder="Email"
                          value={form.email} onChange={handleChange} required />
                      </div>
                      <div className="radio-buttons">
                        <p>
                          <input type="radio" id="attend" name="attending" value="yes"
                            checked={form.attending === "yes"} onChange={handleChange} />
                          <label htmlFor="attend">Yes, I will be there</label>
                        </p>
                        <p>
                          <input type="radio" id="notattend" name="attending" value="no"
                            checked={form.attending === "no"} onChange={handleChange} />
                          <label htmlFor="notattend">Sorry, I can&apos;t come</label>
                        </p>
                      </div>
                      <div>
                        <select name="guests" className="form-control" value={form.guests} onChange={handleChange}>
                          <option value="" disabled>Number Of Guests</option>
                          {["01","02","03","04","05"].map((n) => <option key={n}>{n}</option>)}
                        </select>
                      </div>
                      <div>
                        <input type="text" className="form-control" name="what"
                          placeholder="What Will You Be Attending"
                          value={form.what} onChange={handleChange} />
                      </div>
                      <div>
                        <select name="meal" className="form-control last" value={form.meal} onChange={handleChange}>
                          <option value="" disabled>Meal Preferences</option>
                          {["Chicken Soup","Motton Kabab","Chicken BBQ","Mix Salad","Beef Ribs"].map((m) => (
                            <option key={m}>{m}</option>
                          ))}
                        </select>
                      </div>
                      <div className="submit-area">
                        <button type="submit" className="theme-btn" disabled={status === "loading"}>
                          {status === "loading" ? "Sending..." : "RSVP"}
                        </button>
                      </div>
                      <div className="clearfix error-handling-messages">
                        {status === "success" && <div id="success">Thank you! Your RSVP has been received.</div>}
                        {status === "error" && <div id="error">Error occurred. Please try again later.</div>}
                      </div>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="bottom-bg">
            <div className="shape-1"><img src="/assets/images/rsvp/shape.svg" alt="" /></div>
            <div className="shape-2 wow fadeInUp" data-wow-duration="1000ms"><img src="/assets/images/rsvp/shape2.svg" alt="" /></div>
            <div className="shape-3 wow fadeInUp" data-wow-duration="1200ms"><img src="/assets/images/rsvp/shape3.svg" alt="" /></div>
            <div className="shape-4 wow fadeInUp" data-wow-duration="1400ms"><img src="/assets/images/rsvp/shape4.svg" alt="" /></div>
            <div className="shape-5 wow fadeInUp" data-wow-duration="1600ms"><img src="/assets/images/rsvp/shape5.svg" alt="" /></div>
            <div className="shape-6 wow fadeInUp" data-wow-duration="1800ms"><img src="/assets/images/rsvp/shape6.svg" alt="" /></div>
          </div>
        </section>

        {/* Events */}
        <section className="wpo-event-section section-padding" id="event">
          <div className="container">
            <div className="wpo-section-title">
              <span>Our Wedding</span>
              <h2>When &amp; Where</h2>
            </div>
            <div className="wpo-event-wrap">
              <div className="row">
                {[
                  { title: "The Reception", img: "1.jpg" },
                  { title: "The Ceremony", img: "2.jpg" },
                  { title: "The Party", img: "3.jpg" },
                ].map(({ title, img }, i) => (
                  <div className="col col-lg-4 col-md-6 col-12" key={i}>
                    <div className="wpo-event-item wow fadeInUp" data-wow-duration={`${1000 + i * 200}ms`}>
                      <div className="wpo-event-img">
                        <div className="wpo-event-img-inner">
                          <img src={`/assets/images/event/${img}`} alt="" />
                        </div>
                      </div>
                      <div className="wpo-event-text">
                        <div className="title"><h2>{title}</h2></div>
                        <ul>
                          <li>Monday, 12 Apr. 2022 <br />1:00 PM – 2:30 PM</li>
                          <li>4517 Washington Ave. Manchester, Kentucky 39495</li>
                          <li>+1 234-567-8910</li>
                          <li>
                            <a className="popup-gmaps"
                              href="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d25211.21212385712!2d144.95275648773628!3d-37.82748510398018"
                              target="_blank" rel="noopener noreferrer">
                              See Location
                            </a>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Blog */}
        <section className="wpo-blog-section section-padding">
          <div className="container">
            <div className="row">
              <div className="wpo-section-title">
                <span>Our Blog</span>
                <h2>Our Latest Wedding News</h2>
              </div>
            </div>
            <div className="wpo-blog-items">
              <div className="row">
                {[
                  { img: "img-1.jpg", author: "Robertson Doe", date: "25 Sep 2025", title: "Top 10 wedding bouquet arranging idea" },
                  { img: "img-2.jpg", author: "David Luis", date: "23 Sep 2025", title: "You must need a great photographer." },
                  { img: "img-3.jpg", author: "Aliana de", date: "21 Sep 2025", title: "Make sure your wedding gown is the best one." },
                ].map(({ img, author, date, title }, i) => (
                  <div className="col col-lg-4 col-md-6 col-12" key={i}>
                    <div className="wpo-blog-item wow fadeInUp" data-wow-duration={`${1000 + i * 200}ms`}>
                      <div className="wpo-blog-img"><img src={`/assets/images/blog/${img}`} alt="" /></div>
                      <div className="wpo-blog-content">
                        <ul>
                          <li>By <a href="#">{author}</a></li>
                          <li>{date}</li>
                        </ul>
                        <h2><a href="#">{title}</a></h2>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="b-shape"><img src="/assets/images/blog/shape-1.svg" alt="" /></div>
        </section>

        {/* Footer */}
        <footer className="wpo-site-footer-s2">
          <div className="wpo-upper-footer">
            <div className="container">
              <div className="row align-items-center">
                <div className="col col-xl-3 col-lg-4 col-md-6 col-sm-12 col-12">
                  <div className="widget link-widget">
                    <div className="widget-title"><h3>Links</h3></div>
                    <div className="link-wrap">
                      <ul>
                        <li><a href="/#couple">Couple</a></li>
                        <li><a href="/#rsvp">RSVP</a></li>
                        <li><a href="/#gallery">Gallery</a></li>
                      </ul>
                      <ul>
                        <li><a href="/#story">Story</a></li>
                        <li><a href="/#event">Events</a></li>
                        <li><a href="/#rsvp">Contact</a></li>
                      </ul>
                    </div>
                  </div>
                </div>
                <div className="col col-xl-6 col-lg-4 col-md-6 col-sm-12 col-12">
                  <div className="widget about-widget">
                    <div className="logo widget-title">
                      <a className="logo" href="/">Habibi</a>
                    </div>
                    <p>We can&apos;t wait to see all of our beloved friends and relatives at our wedding.</p>
                    <ul>
                      <li><a href="#"><i className="ti-facebook"></i></a></li>
                      <li><a href="#"><i className="ti-twitter-alt"></i></a></li>
                      <li><a href="#"><i className="ti-instagram"></i></a></li>
                    </ul>
                  </div>
                </div>
                <div className="col col-xl-3 col-lg-4 col-md-6 col-sm-12 col-12">
                  <div className="widget wpo-service-link-widget">
                    <div className="widget-title"><h3>Contact</h3></div>
                    <div className="contact-ft">
                      <p>Habibi@wpoceans.com</p>
                      <p>4517 Washington Ave. Manchester, Kentucky 39495</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="wpo-lower-footer">
            <div className="container">
              <div className="row">
                <div className="col col-xs-12">
                  <p className="copyright">
                    &copy; Copyright 2025 | <a href="/">Habibi</a> | All rights reserved.
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="ft-shape-1"><img src="/assets/images/footer-shape-1.svg" alt="" /></div>
          <div className="ft-shape-2"><img src="/assets/images/footer-shape-2.svg" alt="" /></div>
        </footer>
      </div>
    </>
  );
}
