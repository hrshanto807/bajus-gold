"use client";

import Hero from "../components/Hero";
import FilterForm from "../components/FilterForm";
import NewsCard from "../components/NewsCard";
import RateChart from "../components/RateChart";
import FeatureCard from "../components/FeatureCard";
import GoldRateCard from "../components/GoldRateCard";
import ManagementSlider from "../components/ManagementSlider";
import EventTabs from "../components/EventTabs";
import statsStyles from "../components/FinancialStats.module.scss";
import eventsStyles from "../components/EventsSection.module.scss";
import styles from "../components/Dashboard.module.scss";

const newsItems = [
  {
    image: "/slider.png",
    title: "TNCJA",
    description: "Welcome",
  },
  {
    image: "/slider2.png",
    title: "A Warm Greetings to All for this Second Day Jewell trade Expo",
    description: "Codissia trade fair complex 2019.",
  },
];

export default function Home() {
  const goldRateCards = [
    { grade: "22", price: "21260", image: "/gold.png" },
    { grade: "21", price: "20295", image: "/gold.png" },
    { grade: "18", price: "17395", image: "/gold.png" },
    { grade: "TRADITIONAL", price: "14170", image: "/gold.png", isTraditional: true },
  ];

  const features = [
    {
      title: "Rate Dashboard",
      description:
        "Real-time gold and silver rates for transparent and informed trading.",
      backgroundImage: "/slider.png",
      accentColor: "#A0826D",
    },
    {
      title: "Office Bearers",
      description:
        "Meet the elected leadership driving the vision and mission of the association.",
      backgroundImage: "/slider2.png",
      accentColor: "#5A7CB8",
    },
    {
      title: "Event Calendar",
      description:
        "Stay updated with upcoming meetings, industry events, and important dates.",
      backgroundImage: "/slider.png",
      accentColor: "#A0563E",
    },
    {
      title: "Resources",
      description:
        "Access comprehensive documentation, guides, and educational materials.",
      backgroundImage: "/slider2.png",
      accentColor: "#8B7F77",
    },
    {
      title: "Market Data",
      description:
        "Detailed market trends and precious metals pricing information.",
      backgroundImage: "/slider.png",
      accentColor: "#738096",
    },
    {
      title: "Premium Services",
      description:
        "Exclusive features and premium membership benefits for members.",
      backgroundImage: "/slider2.png",
      accentColor: "#956B63",
    },
    {
      title: "Contact & Support",
      description:
        "Get in touch with our support team for assistance and inquiries.",
      backgroundImage: "/slider.png",
      accentColor: "#4A6FA5",
    },
    {
      title: "Member Directory",
      description:
        "Connect with fellow members and industry professionals in our directory.",
      backgroundImage: "/slider2.png",
      accentColor: "#7A5C9E",
    }
  ];

  return (
    <>
      <Hero />
       <ManagementSlider />

            <section className={styles.dashboardSection}>
        <div className={`container ${styles.dashboardContainer}`}>
          <div className="row">
            <div className="col-12 col-xl-8">
              <div className={styles.dashboardCard}>
                <h1 className={styles.cardHeading}>Rate Analysis</h1>
                <FilterForm />
                <RateChart />
              </div>
            </div>

            <div className="col-12 col-xl-4">
              <aside className={styles.newsPanel}>
                <h2>Latest News</h2>
                <div className={styles.newsList}>
                  {newsItems.map((item) => (
                    <NewsCard
                      key={item.title}
                      image={item.image}
                      title={item.title}
                      description={item.description}
                    />
                  ))}
                </div>
              </aside>
            </div>
          </div>
        </div>
      </section>
        <section className={statsStyles.financialSection}>
        <div className={`container ${statsStyles.financialContainer}`}>
            <div className={statsStyles.sectionTop}>
              <h2 className={statsStyles.sectionTitle}>Gold and Silver Rate</h2>
              <a href="#" className={statsStyles.sectionMore}>Read More &gt;</a>
            </div>
            <div className={`row ${statsStyles.goldGrid}`}>
              {goldRateCards.map((card) => (
                <div key={card.grade} className="col-12 col-sm-6 col-xl-3">
                  <GoldRateCard
                    grade={card.grade}
                    price={card.price}
                    image={card.image}
                    isTraditional={card.isTraditional}
                  />
              </div>
            ))}
          </div>
        </div>
        </section>
      <section className={styles.featureSection}>
        <div className={`container ${styles.dashboardContainer}`}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Featured News</h2>
          </div>
          <div className={`row ${styles.featureGrid}`}>
            {features.map((feature, index) => (
              <div key={index} className="col-12 col-md-6 col-lg-3">
                <FeatureCard
                  title={feature.title}
                  description={feature.description}
                  actionText="View More"
                  backgroundImage={feature.backgroundImage}
                  accentColor={feature.accentColor}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={eventsStyles.eventsSection}>
        <div className={`container ${eventsStyles.eventsContainer}`}>
          <div className={eventsStyles.eventsHeading}>
            <p className={eventsStyles.eventsSubTitle}>Don&apos;t forget to attend</p>
            <h2 className={eventsStyles.eventsTitle}>EVENTS</h2>
            <div className={eventsStyles.headingUnderline} aria-hidden="true" />
          </div>

          <EventTabs />
        </div>
      </section>
    </>
  );
}
