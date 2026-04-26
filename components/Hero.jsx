"use client";
import { useState, useEffect } from "react";
import { FileDown, ArrowDown, User } from "lucide-react";
import { personalInfo } from "@/data/data";
import AnimateOnScroll from "./AnimateOnScroll";
import styles from "./Hero.module.css";

/* Custom brand icons as inline SVG components */
function LinkedinIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
      <rect width="4" height="12" x="2" y="9"/>
      <circle cx="4" cy="4" r="2"/>
    </svg>
  );
}

function GithubIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/>
      <path d="M9 18c-4.51 2-5-2-7-2"/>
    </svg>
  );
}

function TypingEffect({ texts, speed = 100, deleteSpeed = 50, pauseTime = 2000 }) {
  const [displayText, setDisplayText] = useState("");
  const [textIndex, setTextIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentText = texts[textIndex];
    let timeout;

    if (!isDeleting && charIndex < currentText.length) {
      timeout = setTimeout(() => setCharIndex(charIndex + 1), speed);
    } else if (!isDeleting && charIndex === currentText.length) {
      timeout = setTimeout(() => setIsDeleting(true), pauseTime);
    } else if (isDeleting && charIndex > 0) {
      timeout = setTimeout(() => setCharIndex(charIndex - 1), deleteSpeed);
    } else if (isDeleting && charIndex === 0) {
      setIsDeleting(false);
      setTextIndex((textIndex + 1) % texts.length);
    }

    setDisplayText(currentText.substring(0, charIndex));
    return () => clearTimeout(timeout);
  }, [charIndex, isDeleting, textIndex, texts, speed, deleteSpeed, pauseTime]);

  return (
    <span>
      {displayText}
      <span className={styles.hero__cursor}></span>
    </span>
  );
}

export default function Hero() {
  const roles = ["Full Stack Developer", "Backend Engineer", "Frontend Developer", "Systems Engineering Student"];

  return (
    <section className={styles.hero} id="hero">
      <div className={styles.hero__bg}></div>

      <div className={styles.hero__container}>
        <div className={styles.hero__content}>
          <AnimateOnScroll animation="fade-up" delay={0}>
            {personalInfo.available && (
              <div className={`badge ${styles.hero__badge}`}>
                <span className="badge__dot"></span>
                {personalInfo.availableText}
              </div>
            )}
          </AnimateOnScroll>

          <AnimateOnScroll animation="fade-up" delay={0.1}>
            <p className={styles.hero__tagline}>{personalInfo.tagline}</p>
          </AnimateOnScroll>

          <AnimateOnScroll animation="fade-up" delay={0.2}>
            <h1 className={styles.hero__title}>
              {personalInfo.name}.{" "}
              <span>
                <TypingEffect texts={roles} />
              </span>
            </h1>
          </AnimateOnScroll>

          <AnimateOnScroll animation="fade-up" delay={0.3}>
            <p className={styles.hero__description}>{personalInfo.bio}</p>
          </AnimateOnScroll>

          <AnimateOnScroll animation="fade-up" delay={0.4}>
            <div className={styles.hero__ctas}>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--primary"
              >
                <LinkedinIcon size={18} /> LinkedIn
              </a>
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--outline"
              >
                <GithubIcon size={18} /> GitHub
              </a>
              <a href={personalInfo.cvUrl} className="btn btn--outline">
                <FileDown size={18} /> Descargar CV
              </a>
            </div>
          </AnimateOnScroll>
        </div>

        <AnimateOnScroll animation="scale-up" delay={0.3}>
          <div className={styles["hero__image-wrapper"]}>
            <div className={styles["hero__image-glow"]}></div>
            <div className={styles.hero__image}>
              <div className={styles["hero__image-placeholder"]}>
                <User size={100} strokeWidth={1} />
              </div>
            </div>
          </div>
        </AnimateOnScroll>
      </div>

      <div className={styles["hero__scroll-indicator"]}>
        <div className={styles["hero__scroll-mouse"]}></div>
        <span>Scroll</span>
      </div>
    </section>
  );
}
