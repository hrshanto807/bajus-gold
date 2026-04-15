import styles from "./EventsSection.module.scss";

interface EventCardProps {
  date: string;
  title: string;
  venue: string;
  cityCountry: string;
}

export default function EventCard({ date, title, venue, cityCountry }: EventCardProps) {
  return (
    <article className={styles.eventCard}>
      <p className={styles.eventDate}>{date}</p>
      <div className={styles.eventDivider} aria-hidden="true" />
      <h3 className={styles.eventTitle}>{title}</h3>
      <p className={styles.eventVenue}>{venue}</p>
      <p className={styles.eventCity}>{cityCountry}</p>
    </article>
  );
}
