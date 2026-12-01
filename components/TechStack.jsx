"use client";

import { Database, Layout, Server, Zap } from "lucide-react";
import { useI18n } from "@/context/I18nProvider";
import styles from "./TechStack.module.css";

const capabilities = [
  { key: "interfaces", icon: Layout, tools: ["React", "Next.js", "Astro", "TypeScript"], project: "franci-metalurgica", name: "Franci Metalúrgica" },
  { key: "backend", icon: Server, tools: ["Node.js", "Express", "JWT", "Mercado Pago"], project: "geb-hardware", name: "GEB Hardware" },
  { key: "data", icon: Database, tools: ["PostgreSQL", "MongoDB", "Supabase"], project: "sofia-pino", name: "Sofía Pino Studio" },
  { key: "integrations", icon: Zap, tools: ["APIs", "n8n", "RAG", "LangChain"], project: "geb", name: "GEB Soluciones Digitales" },
];

export default function TechStack() {
  const { t } = useI18n();
  return (
    <section className={`section ${styles.section}`} id="tech" aria-labelledby="tech-title">
      <div className="container">
        <header className={styles.heading}><h2 id="tech-title">{t("v11.tech.title")}</h2><p>{t("v11.tech.intro")}</p></header>
        <div className={styles.grid}>
          {capabilities.map(({ key, icon: Icon, tools, project, name }) => (
            <article key={key} className={styles.capability}>
              <Icon size={25} aria-hidden="true" />
              <div>
                <h3>{t(`v11.tech.${key}.title`)}</h3>
                <p>{t(`v11.tech.${key}.description`)}</p>
                <ul aria-label={t("projectModal.techStack")}>{tools.map((tool) => <li key={tool}>{tool}</li>)}</ul>
                <a href={`?project=${project}#projects`}>{t("v11.tech.example")} {name}</a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
