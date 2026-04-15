import Image from "next/image";

import styles from "./FinancialStats.module.scss";

interface GoldRateCardProps {
  grade: string;
  price: string;
  image: string;
  isTraditional?: boolean;
}

export default function GoldRateCard({ grade, price, image, isTraditional = false }: GoldRateCardProps) {
  return (
    <article className={styles.goldCard}>
      <div className={styles.goldCardHead}>
        {isTraditional ? (
          <p className={styles.goldCardTraditional}>Traditional</p>
        ) : (
          <>
            <p className={styles.goldCardKarat}>{grade}</p>
            <p className={styles.goldCardKaratLabel}>Karat</p>
          </>
        )}
      </div>

      <div className={styles.goldCardImageWrap}>
        <Image src={image} alt={`${grade} gold`} fill className={styles.goldCardImage} sizes="(max-width: 576px) 100vw, (max-width: 1200px) 50vw, 25vw" />
      </div>

      <p className={styles.goldCardPrice}>
        <span>{price}</span>
        <small>BDT/GRAM</small>
      </p>
      <div className={styles.goldCardUnderline} aria-hidden="true" />
    </article>
  );
}
