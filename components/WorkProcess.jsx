"use client";

import { useI18n } from "@/context/I18nProvider";
import styles from "./WorkProcess.module.css";

const steps = ["discovery", "scope", "progress", "delivery"];

export default function WorkProcess() {
  const { t } = useI18n();
  return (
    <section className={`section ${styles.section}`} id="process" aria-labelledby="process-title">
      <div className="container">
        <header className={styles.heading}><h2 id="process-title">{t("v11.process.title")}</h2><p>{t("v11.process.intro")}</p></header>
        <ol className={styles.steps}>
          {steps.map((step, index) => (
            <li key={step}><span aria-hidden="true">{index + 1}</span><h3>{t(`v11.process.${step}.title`)}</h3><p>{t(`v11.process.${step}.description`)}</p></li>
          ))}
        </ol>
        <a className={styles.action} href="#contact">{t("v11.process.action")}</a>
      </div>
    </section>
  );
}
