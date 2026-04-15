"use client";

import Image from "next/image";
import { HiChevronLeft, HiChevronRight } from "react-icons/hi2";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const slides = [
  {
    image: "/slider.jpg",
    alt: "Gold jewelry campaign banner",
    badge: "Premium Association Event",
    title: "New Version",
    highlight: "Available!",
    subtitle: "Update now on Play Store & App Store",
  },
  {
    image: "/slider2.jpg",
    alt: "Jewellery exhibition hero banner",
    badge: "Industry Showcase 2026",
    title: "Gem & Jewellery",
    highlight: "International Fair",
    subtitle: "Join leaders and buyers at Chennai Trade Centre",
  },
  {
    image: "/slider3.jpg",
    alt: "Jewellery craftsmanship workshop banner",
    badge: "Craftsmanship Workshop",
    title: "Master the Art of",
    highlight: "Jewellery Making",
    subtitle: "Hands-on training with industry experts",
  }
];

export default function Hero() {
  return (
    <section className="hero-section">
      <div className="hero-shell">
        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          navigation={{
            prevEl: ".hero-custom-prev",
            nextEl: ".hero-custom-next",
          }}
          pagination={{ clickable: true }}
          loop
          speed={900}
          autoplay={{ delay: 4500, disableOnInteraction: false }}
          className="hero-swiper"
        >
          {slides.map((slide) => (
            <SwiperSlide key={slide.image}>
              <article className="hero-slide">
                <Image src={slide.image} alt={slide.alt} fill priority className="hero-image" sizes="100vw" />
                <div className="hero-overlay" />

                <div className="hero-content">
                  <p className="hero-badge">{slide.badge}</p>
                  <h1 className="hero-title">
                    <span>{slide.title}</span>
                    <span className="hero-title-highlight">{slide.highlight}</span>
                  </h1>
                  <p className="hero-subtitle">{slide.subtitle}</p>
                </div>
              </article>
            </SwiperSlide>
          ))}
        </Swiper>

        <button className="hero-custom-nav hero-custom-prev" aria-label="Previous slide" type="button">
          <HiChevronLeft />
        </button>
        <button className="hero-custom-nav hero-custom-next" aria-label="Next slide" type="button">
          <HiChevronRight />
        </button>
      </div>
    </section>
  );
}