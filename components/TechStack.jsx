"use client";
import { Server, Layout, Shield, Zap } from "lucide-react";
import { technologies, capabilities } from "@/data/data";
import AnimateOnScroll from "./AnimateOnScroll";
import { TechIcon } from "./TechIcons";
import styles from "./TechStack.module.css";

const iconMap = {
  Server: Server,
  Layout: Layout,
  Shield: Shield,
  Zap: Zap,
};

export default function TechStack() {
  // Duplicate the list for seamless infinite scroll
  const marqueeItems = [...technologies, ...technologies];

  return (
    <section className={`section ${styles.tech}`} id="tech">
      <div className="container">
        <AnimateOnScroll animation="fade-up">
          <h2 className="section__title">Capacidades Técnicas</h2>
          <p className="section__subtitle">
            Tecnologías que domino y aplico en producción
          </p>
        </AnimateOnScroll>
      </div>

      {/* Tech Marquee */}
      <div className={styles["tech__marquee-wrapper"]}>
        <div className={styles.tech__marquee}>
          {marqueeItems.map((tech, index) => (
            <div
              key={`${tech}-${index}`}
              className={styles["tech__marquee-item"]}
              title={tech}
            >
              <TechIcon name={tech} size={32} className={styles.tech__icon} />
            </div>
          ))}
        </div>
      </div>

      <div className="container">
        <AnimateOnScroll animation="fade-up" delay={0.1}>
          <h3 className={styles["tech__section-label"]}>
            ¿Qué aporto a tu equipo?
          </h3>
        </AnimateOnScroll>

        <div className={styles.tech__grid}>
          {capabilities.map((cap, index) => {
            const IconComp = iconMap[cap.icon] || Server;
            return (
              <AnimateOnScroll
                key={cap.title}
                animation="fade-up"
                delay={0.1 + index * 0.1}
              >
                <div className={`card ${styles.tech__card}`}>
                  <div className={styles["tech__card-icon"]}>
                    <IconComp size={24} />
                  </div>
                  <h4 className={styles["tech__card-title"]}>{cap.title}</h4>
                  <p className={styles["tech__card-description"]}>
                    {cap.description}
                  </p>
                </div>
              </AnimateOnScroll>
            );
          })}
        </div>
      </div>
    </section>
  );
}
