"use client";
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { projectDetails } from "@/data/data";
import AnimateOnScroll from "./AnimateOnScroll";
import styles from "./ProjectDetails.module.css";

function AccordionItem({ item, isOpen, onToggle }) {
  return (
    <div
      className={`${styles.accordion} ${isOpen ? styles["accordion--open"] : ""}`}
    >
      <button className={styles.accordion__header} onClick={onToggle}>
        <div
          className={styles["accordion__color-bar"]}
          style={{ background: item.color }}
        />
        <div className={styles["accordion__content-header"]}>
          <h3 className={styles.accordion__title}>{item.title}</h3>
          <p className={styles.accordion__summary}>{item.summary}</p>
        </div>
        <ChevronDown
          size={20}
          className={`${styles.accordion__chevron} ${
            isOpen ? styles["accordion__chevron--open"] : ""
          }`}
        />
      </button>

      <div
        className={`${styles.accordion__body} ${
          isOpen ? styles["accordion__body--open"] : ""
        }`}
      >
        <div className={styles["accordion__body-inner"]}>
          <div className={styles["accordion__detail-block"]}>
            <span className={styles["accordion__detail-label"]}>Problema</span>
            <p className={styles["accordion__detail-text"]}>
              {item.details.problem}
            </p>
          </div>
          <div className={styles["accordion__detail-block"]}>
            <span className={styles["accordion__detail-label"]}>Solución</span>
            <p className={styles["accordion__detail-text"]}>
              {item.details.solution}
            </p>
          </div>
          <div className={styles["accordion__detail-block"]}>
            <span className={styles["accordion__detail-label"]}>
              Stack Técnico
            </span>
            <p className={styles["accordion__detail-text"]}>
              {item.details.techStack}
            </p>
          </div>
          <div className={styles["accordion__detail-block"]}>
            <span className={styles["accordion__detail-label"]}>
              Aprendizaje
            </span>
            <p className={styles["accordion__detail-text"]}>
              {item.details.learning}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ProjectDetails() {
  const [openId, setOpenId] = useState(null);

  const handleToggle = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section className={`section ${styles.details}`} id="details">
      <div className="container">
        <AnimateOnScroll animation="fade-up">
          <h2 className="section__title">Detrás de cada proyecto</h2>
          <p className="section__subtitle">
            Cada proyecto nació de un problema real. Aquí muestro cómo lo
            abordé, las soluciones que implementé y los aprendizajes que
            transformaron mi forma de desarrollar software.
          </p>
        </AnimateOnScroll>

        <div className={styles.details__list}>
          {projectDetails.map((item, index) => (
            <AnimateOnScroll
              key={item.id}
              animation="fade-up"
              delay={0.05 + index * 0.06}
            >
              <AccordionItem
                item={item}
                isOpen={openId === item.id}
                onToggle={() => handleToggle(item.id)}
              />
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
