"use client";
import { Mail, Phone, MapPin } from "lucide-react";
import { contactInfo, socialLinks } from "@/data/data";
import AnimateOnScroll from "./AnimateOnScroll";
import styles from "./Contact.module.css";

/* Custom brand SVG icons */
function LinkedinIcon({ size = 28 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
      <rect width="4" height="12" x="2" y="9"/>
      <circle cx="4" cy="4" r="2"/>
    </svg>
  );
}

function GithubIcon({ size = 28 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/>
      <path d="M9 18c-4.51 2-5-2-7-2"/>
    </svg>
  );
}

function InstagramIcon({ size = 28 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
    </svg>
  );
}

function WhatsAppIcon({ size = 28 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
    </svg>
  );
}

const brandIconMap = {
  Linkedin: LinkedinIcon,
  Github: GithubIcon,
  Instagram: InstagramIcon,
  MessageCircle: WhatsAppIcon,
};

export default function Contact() {
  return (
    <section className={`section ${styles.contact}`} id="contact">
      <div className="container">
        <AnimateOnScroll animation="fade-up">
          <h2 className="section__title">Hablemos</h2>
          <p className="section__subtitle">
            Si buscás un perfil técnico sólido, con criterio y capacidad de
            ejecución, estoy disponible
          </p>
        </AnimateOnScroll>

        <div className={styles.contact__grid}>
          {/* Contact Info Column */}
          <AnimateOnScroll animation="fade-right" delay={0.1}>
            <div>
              <h3 className={styles["contact__column-title"]}>
                Información de Contacto
              </h3>
              <div className={styles["contact__info-list"]}>
                <div className={`card ${styles["contact__info-card"]}`}>
                  <div className={styles["contact__info-icon"]}>
                    <Mail size={20} />
                  </div>
                  <div className={styles["contact__info-content"]}>
                    <span className={styles["contact__info-label"]}>Email</span>
                    <a
                      href={`mailto:${contactInfo.email}`}
                      className={styles["contact__info-value"]}
                    >
                      {contactInfo.email}
                    </a>
                  </div>
                </div>

                <div className={`card ${styles["contact__info-card"]}`}>
                  <div className={styles["contact__info-icon"]}>
                    <Phone size={20} />
                  </div>
                  <div className={styles["contact__info-content"]}>
                    <span className={styles["contact__info-label"]}>
                      Teléfono
                    </span>
                    <a
                      href={`tel:${contactInfo.phone}`}
                      className={styles["contact__info-value"]}
                    >
                      {contactInfo.phone}
                    </a>
                  </div>
                </div>

                <div className={`card ${styles["contact__info-card"]}`}>
                  <div className={styles["contact__info-icon"]}>
                    <MapPin size={20} />
                  </div>
                  <div className={styles["contact__info-content"]}>
                    <span className={styles["contact__info-label"]}>
                      Ubicación
                    </span>
                    <span className={styles["contact__info-value"]}>
                      {contactInfo.location}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </AnimateOnScroll>

          {/* Social Links Column */}
          <AnimateOnScroll animation="fade-left" delay={0.2}>
            <div>
              <h3 className={styles["contact__column-title"]}>
                Redes Sociales
              </h3>
              <div className={styles["contact__social-grid"]}>
                {socialLinks.map((social) => {
                  const IconComp = brandIconMap[social.icon] || WhatsAppIcon;
                  return (
                    <a
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`card ${styles["contact__social-card"]}`}
                    >
                      <div
                        className={styles["contact__social-icon"]}
                        style={{ color: social.color }}
                      >
                        <IconComp size={28} />
                      </div>
                      <span className={styles["contact__social-name"]}>
                        {social.name}
                      </span>
                    </a>
                  );
                })}
              </div>
            </div>
          </AnimateOnScroll>
        </div>

        {/* CTA Banner */}
        <AnimateOnScroll animation="fade-up" delay={0.3}>
          <div className={`card ${styles.contact__cta}`}>
            <h4 className={styles["contact__cta-title"]}>
              ¿Buscás incorporar a alguien que pueda elevar la calidad técnica
              de tu proyecto?
            </h4>
            <p className={styles["contact__cta-text"]}>
              Estoy disponible para roles de ingeniería full stack en equipos que
              valoren la autonomía, el criterio técnico y la ejecución con foco
              en el producto. Hablemos sobre cómo puedo aportar.
            </p>
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  );
}
