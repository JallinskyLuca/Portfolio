"use client";
import { timelineData } from "@/data/data";
import { useI18n } from "@/context/I18nProvider";
import AnimateOnScroll from "./AnimateOnScroll";
import styles from "./Timeline.module.css";

export default function Timeline() {
  const { t } = useI18n();
  return (
    <section className={`section ${styles.timeline}`} id="timeline">
      <div className="container">
        <AnimateOnScroll animation="fade-up">
          <h2 className="section__title">{t('timeline.title')}</h2>
          <p className="section__subtitle">
            {t('timeline.subtitle')}
          </p>
        </AnimateOnScroll>

        <div className={styles.timeline__inner}>
          {timelineData.map((item, index) => (
            <AnimateOnScroll
              key={index}
              animation="fade-up"
              delay={0.1 + index * 0.1}
            >
              <div
                className={styles.timeline__item}
              >
                <div className={`card ${styles.timeline__card}`}>
                  <span className={styles.timeline__year}>{item.year}</span>
                  <h3 className={styles.timeline__title}>{item.title}</h3>
                  <p className={styles.timeline__organization}>
                    {item.url ? (
                      <a href={item.url} target="_blank" rel="noopener noreferrer" style={{ textDecoration: "underline", textUnderlineOffset: "3px" }}>
                        {item.organization}
                      </a>
                    ) : item.organization}
                  </p>
                  <p className={styles.timeline__description}>
                    {item.description}
                  </p>
                  <div className={styles.timeline__tags}>
                    {item.tags.map((tag) => (
                      <span key={tag} className="tech-tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className={styles.timeline__node} />
              </div>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
