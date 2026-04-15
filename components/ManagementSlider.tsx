"use client";

import Image from "next/image";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaYoutube } from "react-icons/fa";
import { Autoplay, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import styles from "./ManagementSlider.module.scss";

interface Member {
  name: string;
  role: string;
  image: string;
}

const members: Member[] = [
  { name: "Enamul Haque Khan", role: "president", image: "/demo.jpg" },
  { name: "Ranjit Ghosh", role: "Senior Vice President", image: "/Ronujit-Gush.jpg" },
  { name: "Azad Ahmed", role: "Vice President", image: "/Azad-Ahmed.jpg" },
  { name: "Avi Roy", role: "Vice President", image: "/Ovi-Ray.jpg" },
    { name: "Ikbal Hossain Chowdhury", role: "Vice President", image: "/Ikbal-Hossain-Chowdhury.jpg" },
];

export default function ManagementSlider() {
  return (
    <section className={styles.managementSection}>
      <div className={`container ${styles.managementContainer}`}>
        <div className={styles.headingWrap}>
          <h2 className={styles.title}>Management</h2>
          <p className={styles.subtitle}>Leadership Team Driving Vision, Governance, and Industry Growth</p>
        </div>

        <Swiper
          className={styles.managementSwiper}
          modules={[Autoplay, Pagination]}
          loop
          speed={700}
          autoplay={{ delay: 4200, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          spaceBetween={20}
          breakpoints={{
            0: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1200: { slidesPerView: 4 },
          }}
        >
          {members.map((member) => (
            <SwiperSlide key={member.name}>
              <article className={styles.memberCard}>
                <div className={styles.imageWrap}>
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className={styles.memberImage}
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                  />
                  <div className={styles.overlay}>
                    <div className={styles.socials}>
                      <button type="button" aria-label="Facebook"><FaFacebookF /></button>
                      <button type="button" aria-label="Instagram"><FaInstagram /></button>
                      <button type="button" aria-label="LinkedIn"><FaLinkedinIn /></button>
                      <button type="button" aria-label="YouTube"><FaYoutube /></button>
                    </div>
                  </div>
                </div>
                <div className={styles.cardBody}>
                  <h3>{member.name}</h3>
                  <p className={styles.role}>{member.role}</p>
                </div>
              </article>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
