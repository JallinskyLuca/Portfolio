"use client";

import { useState } from "react";
import { Braces, CheckCheck, Database, FileText, FlaskConical, GitPullRequest, Layers, Network, ScanText, Terminal, Waypoints, Wrench } from "lucide-react";
import { useI18n } from "@/context/I18nProvider";
import { aiWorkflows } from "@/data/aiWorkflows";
import styles from "./AIProfile.module.css";
import RAGDemo from "./RAGDemo";

const workflowIcons = [FlaskConical, GitPullRequest, FileText, Layers, ScanText, Braces, Wrench];
const connections = [
  { key: "vectors", label: "aiProfile.vectorDatabases", icon: Database },
  { key: "rag", label: "RAG", icon: ScanText },
  { key: "models", label: "aiProfile.modelApis", icon: Braces },
  { key: "langchain", label: "LangChain", icon: Network },
  { key: "n8n", label: "n8n", icon: Waypoints },
];

export default function AIProfile() {
  const { t, locale } = useI18n();
  const [activeId, setActiveId] = useState("tests");
  const active = aiWorkflows.find(({ id }) => id === activeId);
  const text = (value) => value[locale] || value.es;

  return (
    <section className={`section ${styles.section}`} id="ai" aria-labelledby="ai-title">
      <div className="container">
        <header className={styles.heading}>
          <div>
            <p className={styles.profession}>AI Engineer &amp; Prompt Engineer</p>
            <h2 id="ai-title">{t("aiProfile.title")}</h2>
          </div>
          <p className={styles.intro}>{t("aiProfile.intro")}</p>
        </header>

        <div className={styles.workbench}>
          <div className={styles.toolbar}>
            <span><Terminal size={17} aria-hidden="true" />{t("aiProfile.workbench")}</span>
            <span className={styles.example}>{t("aiProfile.example")}</span>
          </div>

          <div className={styles.workspace}>
            <div className={styles.selector} role="group" aria-label={t("aiProfile.workflowTitle")}>
              {aiWorkflows.map((workflow, index) => {
                const Icon = workflowIcons[index];
                const selected = workflow.id === activeId;
                return (
                  <button key={workflow.id} type="button" aria-pressed={selected} aria-controls="ai-workflow-detail"
                    className={selected ? styles.selected : undefined} onClick={() => setActiveId(workflow.id)}>
                    <Icon size={18} aria-hidden="true" /><span>{text(workflow.label)}</span>
                    {selected && <span className={styles.activeMark} aria-hidden="true" />}
                  </button>
                );
              })}
            </div>

            <div className={styles.detail} id="ai-workflow-detail" role="region" aria-label={text(active.label)} aria-live="polite">
              <div className={styles.context}>
                <span className={styles.fieldLabel}>{t("aiProfile.contextLabel")}</span>
                <p>{text(active.context)}</p>
              </div>
              <div className={styles.prompt}>
                <div className={styles.promptHeading}><Braces size={17} aria-hidden="true" /><h3>{t("aiProfile.instructionLabel")}</h3></div>
                <blockquote>{text(active.instruction)}</blockquote>
              </div>
              <div className={styles.validation}>
                <CheckCheck size={22} aria-hidden="true" />
                <div><h3>{t("aiProfile.validationLabel")}</h3><p>{text(active.validation)}</p></div>
              </div>
            </div>
          </div>
        </div>

        <RAGDemo />

        <div className={styles.integration}>
          <div className={styles.integrationHeading}>
            <h3>{t("aiProfile.integrationTitle")}</h3>
            <p>{t("aiProfile.integrationIntro")}</p>
          </div>
          <dl className={styles.connections}>
            {connections.map(({ key, label, icon: Icon }) => (
              <div key={key}>
                <dt><Icon size={21} aria-hidden="true" /><span>{label.startsWith("aiProfile.") ? t(label) : label}</span></dt>
                <dd>{t(`aiProfile.tools.${key}`)}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
