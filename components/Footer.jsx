"use client";
import { personalInfo, socialLinks } from "@/data/data";
import { LinkedinIcon, GithubIcon, InstagramIcon, WhatsAppIcon } from "@/components/icons";
import { useI18n } from "@/context/I18nProvider";
import styles from "./Footer.module.css";

const brandIconMap = {
  Linkedin: LinkedinIcon,
  Github: GithubIcon,
  Instagram: InstagramIcon,
  MessageCircle: WhatsAppIcon,
};

export default function Footer() {
  const { t } = useI18n();
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.footer__social}>
          {socialLinks.map((social) => {
            const IconComp = brandIconMap[social.icon] || WhatsAppIcon;
            return (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.footer__social_link}
                style={{ color: social.color }}
                aria-label={social.name}
              >
                <IconComp size={20} />
              </a>
            );
          })}
        </div>
        <p className={styles.footer__text}>
          © {new Date().getFullYear()}{" "}
          <span className={styles.footer__name}>{personalInfo.name}</span>
          {" — "}
          <a
            href={personalInfo.repository}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.footer__repo}
          >
            {t('footer.source')}
          </a>
        </p>
      </div>
    </footer>
  );
}
