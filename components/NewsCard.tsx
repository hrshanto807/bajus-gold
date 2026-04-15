import Image from "next/image";
import styles from "./Dashboard.module.scss";

type NewsCardProps = {
  image: string;
  title: string;
  description: string;
};

export default function NewsCard({ image, title, description }: NewsCardProps) {
  return (
    <article className={styles.newsCard}>
      <div className={styles.newsImageWrap}>
        <Image src={image} alt={title} fill className={styles.newsImage} sizes="(max-width: 992px) 100vw, 28vw" />
      </div>
      <div className={styles.newsBody}>
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
    </article>
  );
}
