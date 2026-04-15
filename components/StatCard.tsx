import MiniChart from "./MiniChart";
import styles from "./FinancialStats.module.scss";

interface StatCardProps {
  title: string;
  subtitle: string;
  price: string;
  changeText: string;
  positive: boolean;
  accent: "gold" | "silver" | "currency";
  badge?: string;
  chartLabels: string[];
  chartValues: number[];
  filters?: string[];
  activeFilter?: string;
}

const palette = {
  gold: {
    line: "#d79a16",
    fill: "rgba(215, 154, 22, 0.18)",
    dot: "#d79a16",
  },
  silver: {
    line: "#7b86a7",
    fill: "rgba(123, 134, 167, 0.2)",
    dot: "#8d97b7",
  },
  currency: {
    line: "#199e7d",
    fill: "rgba(25, 158, 125, 0.16)",
    dot: "#199e7d",
  },
};

export default function StatCard({
  title,
  subtitle,
  price,
  changeText,
  positive,
  accent,
  badge,
  chartLabels,
  chartValues,
  filters,
  activeFilter,
}: StatCardProps) {
  const tone = palette[accent];

  return (
    <article className={styles.statCard}>
      <div className={styles.cardHeadRow}>
        <div className={styles.assetMeta}>
          <span className={styles.assetDot} style={{ backgroundColor: tone.dot }} aria-hidden="true" />
          <h3>{title}</h3>
        </div>
        {badge ? <span className={styles.cardBadge}>{badge}</span> : null}
      </div>

      <p className={styles.assetSub}>{subtitle}</p>

      <div className={styles.priceRow}>
        <p className={styles.priceValue}>{price}</p>
        <p className={positive ? styles.priceChangeUp : styles.priceChangeDown}>{changeText}</p>
      </div>

      {filters && filters.length > 0 ? (
        <div className={styles.filterRow}>
          {filters.map((item) => (
            <button
              key={item}
              type="button"
              className={item === activeFilter ? styles.filterBtnActive : styles.filterBtn}
              aria-pressed={item === activeFilter}
            >
              {item}
            </button>
          ))}
        </div>
      ) : null}

      <MiniChart labels={chartLabels} values={chartValues} lineColor={tone.line} fillColor={tone.fill} />
    </article>
  );
}
