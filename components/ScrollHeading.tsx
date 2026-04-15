"use client";

import styles from "./ScrollHeading.module.scss";

const tickerItems = [
  "18 ক্যা. ক্যাডিমিয়াম (হলমার্কৃত) প্রতি গ্রাম রূপার মূল্য : 800/-",
  "সনাতন পদ্ধতির প্রতি গ্রাম স্বর্ণের মূল্য : 14970/-",
  "সনাতন পদ্ধতির প্রতি গ্রাম রূপার মূল্য : 300/-",
  "22 ক্যা. ক্যাডিমিয়াম (হলমার্কৃত) প্রতি গ্রাম স্বর্ণের মূল্য : 112760/-",
  "21 ক্যা. ক্যাডিমিয়াম (হলমার্কৃত) প্রতি গ্রাম স্বর্ণের মূল্য : 107540/-",
];

export default function ScrollHeading() {
  const content = tickerItems.join("   ");

  return (
    <section className={styles.tickerSection} aria-label="Latest price updates">
      <div className={styles.tickerViewport}>
        <div className={styles.tickerTrack}>
          <p className={styles.tickerText}>{content}</p>
          <p className={styles.tickerText} aria-hidden="true">{content}</p>
        </div>
      </div>
    </section>
  );
}