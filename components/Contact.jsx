"use client";

import { useState } from "react";
import { Mail, MapPin, Phone } from "lucide-react";
import { contactInfo, personalInfo, socialLinks } from "@/data/data";
import { useI18n } from "@/context/I18nProvider";
import { LinkedinIcon, GithubIcon, InstagramIcon, WhatsAppIcon } from "@/components/icons";
import styles from "./Contact.module.css";

const icons = { Linkedin: LinkedinIcon, Github: GithubIcon, Instagram: InstagramIcon, MessageCircle: WhatsAppIcon };

export default function Contact() {
  const { t } = useI18n();
  const [copyStatus, setCopyStatus] = useState("");

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(contactInfo.email);
      setCopyStatus("copied");
    } catch {
      setCopyStatus("copyError");
    }
  }

  return (
    <section className={`section ${styles.contact}`} id="contact" aria-labelledby="contact-title">
      <div className="container">
        <div className={styles.header}>
          <h2 id="contact-title">{t("contact.title")}</h2>
          <p>{t("contact.newIntro")}</p>
        </div>

        <div className={styles.layout}>
          <div className={styles.project}>
            <span className={styles.routeLabel}>{t("contact.projectRoute")}</span>
            <h3>{t("contact.newProjectTitle")}</h3>
            <p>{t("contact.newProjectText")}</p>
            <a href={personalInfo.whatsapp} target="_blank" rel="noopener noreferrer" className={styles.whatsapp}>
              <WhatsAppIcon size={22} aria-hidden="true" />{t("hero.contact")}
            </a>
            <p className={styles.note}>{t("contact.beforeMessage")}</p>
          </div>

          <aside className={styles.team}>
            <LinkedinIcon size={26} aria-hidden="true" />
            <span className={styles.routeLabel}>{t("contact.teamRoute")}</span>
            <h3>{t("contact.newTeamTitle")}</h3>
            <p>{t("contact.newTeamText")}</p>
            <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer">{t("contact.linkedinAction")}</a>
          </aside>
        </div>

        <div className={styles.emailRow}>
          <div>
            <span className={styles.emailLabel}><Mail size={17} aria-hidden="true" /><span>{t("contact.labels.emailInfo")}</span><span>· {t("contact.emailAlternative")}</span></span>
            <a className={styles.email} href={`mailto:${contactInfo.email}`}>{contactInfo.email}</a>
          </div>
          <div className={styles.copy}>
            <button type="button" onClick={copyEmail}>{t("contact.copyEmail")}</button>
            <span role="status">{copyStatus ? t(`contact.${copyStatus}`) : ""}</span>
          </div>
        </div>

        <div className={styles.bottom}>
          <div className={styles.details}>
            <span><MapPin size={16} aria-hidden="true" /><span className="sr-only">{t("contact.labels.location")}. </span>{contactInfo.location}</span>
            <a href={`tel:${contactInfo.phone.replace(/\s/g, "")}`}><Phone size={16} aria-hidden="true" /><span className="sr-only">{t("contact.labels.phone")}. </span>{contactInfo.phone}</a>
          </div>
          <nav className={styles.socials} aria-label={t("contact.socialLabel")}>
            {socialLinks.filter(({ icon }) => icon !== "MessageCircle").map((social) => {
              const Icon = icons[social.icon];
              return <a key={social.name} href={social.url} target="_blank" rel="noopener noreferrer"><Icon size={17} aria-hidden="true" />{social.name}</a>;
            })}
          </nav>
        </div>
      </div>
    </section>
  );
}
