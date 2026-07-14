import { useEffect, useRef } from 'react'
import $ from 'jquery'
import 'owl.carousel/dist/assets/owl.carousel.css'
import 'owl.carousel/dist/assets/owl.theme.default.css'

window.$ = window.jQuery = $

function Hero() {
  const sliderRef = useRef(null)

  useEffect(() => {
    let destroyed = false

    const initCarousel = async () => {
      await import('owl.carousel')
      if (destroyed || !sliderRef.current) return

      $(sliderRef.current).owlCarousel({
        items: 1,
        loop: true,
        margin: 0,
        nav: false,
        dots: true,
        autoplay: true,
        autoplayTimeout: 5000,
        autoplayHoverPause: true,
        animateOut: 'fadeOut',
        animateIn: 'fadeIn',
      })
    }

    initCarousel()

    return () => {
      destroyed = true
      if (sliderRef.current) {
        const slider = $(sliderRef.current)
        slider.trigger('destroy.owl.carousel')
        slider.removeClass('owl-loaded owl-hidden')
        slider.find('.owl-stage-outer').children().unwrap()
      }
    }
  }, [])

  return (
    <section className="hero-section">
      <div className="hero-slider owl-carousel" ref={sliderRef}>
        <div className="hero-slide" style={{ backgroundImage: "url('src/assets/images/hero/hero_1.jpg')" }}>
          <div className="container h-100">
            <div className="row h-100 align-items-center">
              <div className="col-lg-5 col-md-7 hero-content">
                <h1 className="hero-heading">
                  EXPERT CARE FOR
                  <span className="text-accent">YOUR BIKE</span>
                </h1>

                <p className="hero-para">
                  Professional service. Genuine parts.
                  Trusted by thousands of riders.
                </p>

                <div className="hero-btns d-flex gap-3 flex-wrap">
                  <a href="#" className="btn btn-hero-primary">
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="3" y="4" width="18" height="18" rx="2" />
                      <line x1="16" y1="2" x2="16" y2="6" />
                      <line x1="8" y1="2" x2="8" y2="6" />
                      <line x1="3" y1="10" x2="21" y2="10" />
                    </svg>
                    BOOK SERVICE
                  </a>

                  <a href="#" className="btn btn-hero-outline">
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
                    </svg>
                    VIEW PACKAGES
                  </a>
                </div>
              </div>

              <div className="col-lg-7 col-md-5 hero-image-col">
                <div className="hero-image-wrap">
                  <svg className="bike-svg-fallback d-none" viewBox="0 0 520 320" xmlns="http://www.w3.org/2000/svg">
                    <ellipse cx="130" cy="240" rx="90" ry="90" fill="none" stroke="#3ddc4b" strokeWidth="10" opacity=".35" />
                    <ellipse cx="390" cy="240" rx="90" ry="90" fill="none" stroke="#3ddc4b" strokeWidth="10" opacity=".35" />
                    <ellipse cx="130" cy="240" rx="30" ry="30" fill="#3ddc4b" opacity=".18" />
                    <ellipse cx="390" cy="240" rx="30" ry="30" fill="#3ddc4b" opacity=".18" />
                    <path d="M130 240 L210 90 L320 90 L390 240" fill="none" stroke="#3ddc4b" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" opacity=".5" />
                    <path d="M210 90 L240 40 L300 40 L320 90" fill="none" stroke="#3ddc4b" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" opacity=".4" />
                    <path d="M320 90 L420 170 L390 240" fill="none" stroke="#3ddc4b" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" opacity=".4" />
                    <rect x="235" y="32" width="50" height="14" rx="5" fill="#3ddc4b" opacity=".35" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="hero-slide" style={{ backgroundImage: "url('src/assets/images/hero/hero_2.jpg')" }}>
          <div className="container h-100">
            <div className="row h-100 align-items-center">
              <div className="col-lg-5 col-md-7 hero-content">
                <h1 className="hero-heading">
                  GENUINE PARTS
                  <span className="text-accent">GUARANTEED</span>
                </h1>

                <p className="hero-para">
                  100% original parts for every service.
                  Quality you can trust every time.
                </p>

                <div className="hero-btns d-flex gap-3 flex-wrap">
                  <a href="#" className="btn btn-hero-primary">
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="3" y="4" width="18" height="18" rx="2" />
                      <line x1="16" y1="2" x2="16" y2="6" />
                      <line x1="8" y1="2" x2="8" y2="6" />
                      <line x1="3" y1="10" x2="21" y2="10" />
                    </svg>
                    BOOK SERVICE
                  </a>

                  <a href="#" className="btn btn-hero-outline">
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
                    </svg>
                    VIEW PACKAGES
                  </a>
                </div>
              </div>

              <div className="col-lg-7 col-md-5 hero-image-col">
                <div className="hero-image-wrap">
                  <svg className="bike-svg-fallback d-none" viewBox="0 0 520 320" xmlns="http://www.w3.org/2000/svg">
                    <ellipse cx="130" cy="240" rx="90" ry="90" fill="none" stroke="#3ddc4b" strokeWidth="10" opacity=".35" />
                    <ellipse cx="390" cy="240" rx="90" ry="90" fill="none" stroke="#3ddc4b" strokeWidth="10" opacity=".35" />
                    <path d="M130 240 L210 90 L320 90 L390 240" fill="none" stroke="#3ddc4b" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" opacity=".5" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="hero-slide" style={{ backgroundImage: "url('src/assets/images/hero/hero_3.jpg')" }}>
          <div className="container h-100">
            <div className="row h-100 align-items-center">
              <div className="col-lg-5 col-md-7 hero-content">
                <h1 className="hero-heading">
                  EXPERT ENGINEERS
                  <span className="text-accent">AT YOUR SERVICE</span>
                </h1>

                <p className="hero-para">
                  8+ years of experience. 25+ engineers.
                  Your bike deserves the best.
                </p>

                <div className="hero-btns d-flex gap-3 flex-wrap">
                  <a href="#" className="btn btn-hero-primary">
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="3" y="4" width="18" height="18" rx="2" />
                      <line x1="16" y1="2" x2="16" y2="6" />
                      <line x1="8" y1="2" x2="8" y2="6" />
                      <line x1="3" y1="10" x2="21" y2="10" />
                    </svg>
                    BOOK SERVICE
                  </a>

                  <a href="#" className="btn btn-hero-outline">
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
                    </svg>
                    VIEW PACKAGES
                  </a>
                </div>
              </div>

              <div className="col-lg-7 col-md-5 hero-image-col">
                <div className="hero-image-wrap">
        
                  <svg className="bike-svg-fallback d-none" viewBox="0 0 520 320" xmlns="http://www.w3.org/2000/svg">
                    <ellipse cx="130" cy="240" rx="90" ry="90" fill="none" stroke="#3ddc4b" strokeWidth="10" opacity=".35" />
                    <ellipse cx="390" cy="240" rx="90" ry="90" fill="none" stroke="#3ddc4b" strokeWidth="10" opacity=".35" />
                    <path d="M130 240 L210 90 L320 90 L390 240" fill="none" stroke="#3ddc4b" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" opacity=".5" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="feature-bar">
        <div className="container">
          <div className="row g-0">
            <div className="col feature-item">
              <div className="feature-icon">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                  <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
              </div>
              <h6 className="feature-title">EXPERT ENGINEERS</h6>
              <p className="feature-sub">Trained Experienced</p>
            </div>

            <div className="col feature-item">
              <div className="feature-icon">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  <polyline points="9 12 11 14 15 10" />
                </svg>
              </div>
              <h6 className="feature-title">GENUINE PARTS</h6>
              <p className="feature-sub">100% Original Parts</p>
            </div>

            <div className="col feature-item">
              <div className="feature-icon">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" />
                  <line x1="7" y1="7" x2="7.01" y2="7" />
                </svg>
              </div>
              <h6 className="feature-title">AFFORDABLE PRICING</h6>
              <p className="feature-sub">Best Price Guarantee</p>
            </div>

            <div className="col feature-item">
              <div className="feature-icon">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                </svg>
              </div>
              <h6 className="feature-title">QUICK SERVICE</h6>
              <p className="feature-sub">On-time Delivery</p>
            </div>

            <div className="col feature-item border-end-0">
              <div className="feature-icon">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                </svg>
              </div>
              <h6 className="feature-title">CUSTOMER SATISFACTION</h6>
              <p className="feature-sub">Our Top Priority</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero