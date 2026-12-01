"use client";

import Image from "next/image";
import { FileDown } from "lucide-react";
import { personalInfo } from "@/data/data";
import { useI18n } from "@/context/I18nProvider";
import { GithubIcon } from "@/components/icons";
import styles from "./Hero.module.css";

export default function Hero() {
  const { t } = useI18n();

  return (
    <section className={styles.hero} id="hero" aria-labelledby="hero-title">
      <div className={styles.inner}>
        <div className={styles.content}>
          <p className={styles.name}>{personalInfo.name}.</p>
          <h1 id="hero-title">{t("v11.hero.title")}</h1>
          <p className={styles.description}>{t("hero.bio")}</p>
          {personalInfo.available && <p className={styles.available}><span aria-hidden="true" />{t("hero.badge")}</p>}
          <div className={styles.actions}>
            <a className="btn btn--primary" href="#projects">{t("v11.hero.projects")}</a>
            <a className="btn btn--outline" href="#contact">{t("contact.title")}</a>
          </div>
          <div className={styles.secondary}>
            <a href={personalInfo.github} target="_blank" rel="noopener noreferrer"><GithubIcon size={16} aria-hidden="true" />GitHub</a>
            <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a href={personalInfo.cvUrl}><FileDown size={16} aria-hidden="true" />{t("hero.downloadCV")}</a>
          </div>
        </div>
        <div className={styles.portrait}>
          <Image src="/images/profile-optimized.webp" alt="Luca Jallinsky" width={500} height={500} preload sizes="(max-width: 760px) 70vw, 380px" />
          <p>Full Stack Developer<br />AI Engineer &amp; Prompt Engineer</p>
        </div>
      </div>
    </section>
  );
}
