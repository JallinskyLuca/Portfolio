"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { Braces, Check, Database, FileText, MessageSquare, Search } from "lucide-react";
import { useI18n } from "@/context/I18nProvider";
import { ragDocuments, ragQuestions } from "@/data/ragDemo";
import styles from "./RAGDemo.module.css";

const stages = [
  { key: "question", icon: MessageSquare },
  { key: "retrieval", icon: Search },
  { key: "context", icon: Database },
  { key: "model", icon: Braces },
  { key: "answer", icon: Check },
];

export default function RAGDemo() {
  const { t, locale } = useI18n();
  const reducedMotion = useReducedMotion();
  const [questionId, setQuestionId] = useState(ragQuestions[0].id);
  const [step, setStep] = useState(-1);
  const [playing, setPlaying] = useState(false);
  const question = ragQuestions.find(({ id }) => id === questionId);
  const sources = ragDocuments.filter(({ id }) => question.sources.includes(id));
  const text = (value) => value[locale] || value.es;

  useEffect(() => {
    if (!playing) return;
    if (reducedMotion || step >= stages.length - 1) {
      setPlaying(false);
      return;
    }
    const timer = setTimeout(() => setStep((current) => current + 1), 2200);
    return () => clearTimeout(timer);
  }, [playing, step, reducedMotion]);

  function start() {
    setStep(0);
    setPlaying(!reducedMotion);
  }

  function navigate(nextStep) {
    setPlaying(false);
    setStep(nextStep);
  }

  const currentStage = stages[step];

  return (
    <div className={styles.demo} aria-labelledby="rag-title">
      <header className={styles.header}>
        <div><h3 id="rag-title">{t("rag.title")}</h3><p>{t("rag.intro")}</p></div>
        <span className={styles.simulation}>{t("rag.simulation")}</span>
      </header>

      <div className={styles.input}>
        <label htmlFor="rag-question">{t("rag.choose")}</label>
        <div>
          <select id="rag-question" value={questionId} onChange={(event) => {
            setQuestionId(event.target.value);
            setPlaying(false);
            setStep(-1);
          }}>{ragQuestions.map((example) => <option key={example.id} value={example.id}>{text(example.question)}</option>)}</select>
          <button type="button" onClick={start} className={styles.start}>{t(step < 0 ? "rag.start" : "rag.restart")}</button>
        </div>
      </div>

      <ol className={styles.pipeline} aria-label={t("rag.stageNavigation")}>
        {stages.map(({ key, icon: Icon }, index) => (
          <li key={key} className={index <= step ? styles.reached : undefined}>
            <button type="button" disabled={step < 0} aria-current={step === index ? "step" : undefined}
              aria-controls="rag-stage" onClick={() => navigate(index)}>
              <span className={styles.node}><Icon size={21} aria-hidden="true" /></span>
              <span>{t(`rag.stages.${key}`)}</span>
            </button>
          </li>
        ))}
      </ol>

      <div key={`${questionId}-${step}`} className={styles.stage} id="rag-stage" role="region" aria-label={t("rag.stageDetail")}>
        {step < 0 ? (
          <div className={styles.idle}><Database size={27} aria-hidden="true" /><p>{t("rag.ready")}</p></div>
        ) : (
          <>
            <div className={styles.stageHeading}>
              <h4>{t(`rag.stages.${currentStage.key}`)}</h4>
              <span role="status">{t("rag.progress").replace("{current}", String(step + 1)).replace("{total}", String(stages.length))}</span>
            </div>
            <p className={styles.explanation}>{t(`rag.explanations.${currentStage.key}`)}</p>

            {step === 0 && <blockquote className={styles.question}>{text(question.question)}</blockquote>}

            {step === 1 && (
              <ul className={styles.documents}>
                {ragDocuments.map((document) => {
                  const matched = question.sources.includes(document.id);
                  return <li key={document.id} className={matched ? styles.matched : undefined}>
                    <FileText size={18} aria-hidden="true" />
                    <div><strong>{text(document.title)}</strong><span>{text(document.section)}</span></div>
                    <span>{t(matched ? "rag.relevant" : "rag.unused")}</span>
                  </li>;
                })}
              </ul>
            )}

            {step === 2 && (
              <div className={styles.excerpts}>
                {sources.length ? sources.map((source) => <blockquote key={source.id}><p>{text(source.excerpt)}</p><cite>{text(source.title)} · {text(source.section)}</cite></blockquote>) : <p>{t("rag.noContext")}</p>}
              </div>
            )}

            {step === 3 && <div className={styles.model}>
              <div><h5>{t("rag.modelInstruction")}</h5><p>{t("rag.instruction")}</p></div>
              <div><h5>{t("rag.modelContext")}</h5><p>{sources.length ? sources.map((source) => text(source.excerpt)).join("\n\n") : t("rag.noContext")}</p></div>
              <div><h5>{t("rag.stages.question")}</h5><p>{text(question.question)}</p></div>
            </div>}

            {step === 4 && <div className={styles.answer}>
              <p>{text(question.answer)}</p>
              {sources.length > 0 && <div className={styles.sources}>
                <h5>{t("rag.sources")}</h5>
                {sources.map((source) => <details key={source.id}><summary>{text(source.title)} · {text(source.section)}</summary><p>{text(source.excerpt)}</p></details>)}
              </div>}
            </div>}
          </>
        )}
      </div>

      <div className={styles.controls}>
        <span>{reducedMotion ? t("rag.manual") : t("rag.controlHint")}</span>
        <div>
          <button type="button" disabled={step <= 0} onClick={() => navigate(step - 1)}>{t("rag.previous")}</button>
          {!reducedMotion && <button type="button" disabled={step < 0 || step === stages.length - 1}
            onClick={() => setPlaying(!playing)}>{t(playing ? "rag.pause" : "rag.play")}</button>}
          <button type="button" disabled={step < 0 || step === stages.length - 1} onClick={() => navigate(step + 1)}>{t("rag.next")}</button>
        </div>
      </div>
    </div>
  );
}
