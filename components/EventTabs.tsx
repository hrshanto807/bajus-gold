"use client";

import { useMemo, useState } from "react";

import EventCard from "./EventCard";
import styles from "./EventsSection.module.scss";

interface EventItem {
  date: string;
  title: string;
  venue: string;
  cityCountry: string;
}

const eventsByMonth: Record<string, EventItem[]> = {
  "June 2024": [
    {
      date: "12 - 14 June 2024",
      title: "South India Jewellery Expo",
      venue: "Trade Expo Convention Hall",
      cityCountry: "Chennai, India",
    },
    {
      date: "21 - 23 June 2024",
      title: "Retail Jewellery Summit",
      venue: "City Business Center",
      cityCountry: "Coimbatore, India",
    },
  ],
  "July 2024": [
    {
      date: "08 - 10 July 2024",
      title: "Gold Craftsmanship Workshop",
      venue: "Gem & Design Academy",
      cityCountry: "Bengaluru, India",
    },
    {
      date: "25 - 27 July 2024",
      title: "Jewellery Technology Forum",
      venue: "Innovation Convention Arena",
      cityCountry: "Hyderabad, India",
    },
  ],
  "September 2024": [
    {
      date: "21 - 24 September 2024",
      title: "IIJFAS 2024",
      venue: "Manpho Convention Center",
      cityCountry: "Bangalore, India",
    },
    {
      date: "28 - 30 September 2024",
      title: "Delhi Jewellery & Gem Fair 2024",
      venue: "Delhi Pragati Maidan",
      cityCountry: "New Delhi, India",
    },
  ],
  "December 2024": [
    {
      date: "05 - 07 December 2024",
      title: "Annual Jewellery Leaders Meet",
      venue: "International Trade Hall",
      cityCountry: "Mumbai, India",
    },
    {
      date: "18 - 20 December 2024",
      title: "Winter Gem & Gold Showcase",
      venue: "Convention Square",
      cityCountry: "Jaipur, India",
    },
  ],
};

export default function EventTabs() {
  const months = useMemo(() => Object.keys(eventsByMonth), []);
  const [activeMonth, setActiveMonth] = useState(months[2]);

  return (
    <>
      <div className={styles.tabsScroller}>
        <div className={styles.tabsRow} role="tablist" aria-label="Event months">
          {months.map((month) => {
            const isActive = month === activeMonth;
            return (
              <button
                key={month}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={isActive ? styles.monthTabActive : styles.monthTab}
                onClick={() => setActiveMonth(month)}
              >
                {month}
              </button>
            );
          })}
        </div>
      </div>

      <div className={styles.eventsPanel} key={activeMonth}>
        <div className="row g-4">
          {eventsByMonth[activeMonth].map((event) => (
            <div key={`${activeMonth}-${event.title}`} className="col-12 col-md-6">
              <EventCard
                date={event.date}
                title={event.title}
                venue={event.venue}
                cityCountry={event.cityCountry}
              />
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
