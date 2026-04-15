"use client";

import styles from "./Dashboard.module.scss";

interface FeatureCardProps {
  title: string;
  description: string;
  actionText?: string;
  backgroundImage?: string;
  accentColor?: string;
}

export default function FeatureCard({
  title,
  description,
  actionText = "View More",
  backgroundImage = "/slider.png",
  accentColor = "#A0826D",
}: FeatureCardProps) {
  return (
    <div className={styles.featureCardNew}>
      {/* Image Section with Background */}
      <div
        className={styles.cardImageSection}
        style={{
          backgroundImage: `url(${backgroundImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* Dark overlay */}
        <div className={styles.imageOverlay}></div>
      </div>

      {/* Wavy Divider SVG */}
      <svg
        className={styles.wavyDivider}
        viewBox="0 0 1200 120"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id={`waveGrad-${title}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={accentColor} stopOpacity="0.1" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="1" />
          </linearGradient>
        </defs>
        <path
          d="M0,50 Q300,100 600,50 T1200,50 L1200,120 L0,120 Z"
          fill={`url(#waveGrad-${title})`}
        />
        <path
          d="M0,50 Q300,100 600,50 T1200,50"
          stroke={accentColor}
          strokeWidth="3"
          fill="none"
          opacity="0.25"
        />
      </svg>

      {/* Content Section */}
      <div className={styles.cardContentSection}>
        <h3 className={styles.cardTitleNew}>{title}</h3>
        <p className={styles.cardDescriptionNew}>{description}</p>
        <button className={styles.cardButtonNew} type="button">
          {actionText}
        </button>
      </div>
    </div>
  );
}
