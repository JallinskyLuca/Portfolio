"use client";
import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { X, ExternalLink, Code, Target, CheckCircle2, BookOpen, ChevronLeft, ChevronRight } from "lucide-react";
import { projectDetails } from "@/data/data";
import { useI18n } from "@/context/I18nProvider";
import styles from "./ProjectModal.module.css";

export default function ProjectModal({ project, isOpen, onClose }) {
  const { t } = useI18n();
  const reducedMotion = useReducedMotion();
  const [selectedMediaIndex, setSelectedMediaIndex] = useState(null);
  const dialogRef = useRef(null);
  const lightboxRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;
    const container = selectedMediaIndex === null ? dialogRef.current : lightboxRef.current;
    if (!container) return;
    const frame = requestAnimationFrame(() => container.querySelector("button")?.focus());
    function trapFocus(event) {
      if (event.key !== "Tab") return;
      const items = Array.from(container.querySelectorAll('button:not([disabled]), a[href], [tabindex="0"]'));
      const first = items[0];
      const last = items[items.length - 1];
      if (!first) return;
      if (event.shiftKey && (document.activeElement === first || !container.contains(document.activeElement))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (document.activeElement === last || !container.contains(document.activeElement))) {
        event.preventDefault();
        first.focus();
      }
    }
    document.addEventListener("keydown", trapFocus);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("keydown", trapFocus);
    };
  }, [isOpen, selectedMediaIndex]);

  // Prevent body scrolling when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // Handle keyboard: Escape closes modal or lightbox, arrows navigate lightbox
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (selectedMediaIndex !== null) {
        if (e.key === "Escape") {
          setSelectedMediaIndex(null);
        } else if (e.key === "ArrowLeft") {
          setSelectedMediaIndex((prev) => (prev > 0 ? prev - 1 : prev));
        } else if (e.key === "ArrowRight") {
          const len = project?.demoMedia?.length || 0;
          setSelectedMediaIndex((prev) => (prev < len - 1 ? prev + 1 : prev));
        }
      } else if (e.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose, selectedMediaIndex, project]);

  if (!isOpen || !project) return null;

  // Find the technical details matching this project
  const detailsItem = projectDetails.find((d) => d.id === project.id);
  const details = project.storyKey ? {
    problem: t(`projects.stories.${project.storyKey}.problem`),
    solution: t(`projects.stories.${project.storyKey}.solution`),
    decision: project.decisionKey ? t(project.decisionKey) : null,
    outcome: project.outcomeKey ? t(project.outcomeKey) : null,
    technical: project.technicalKey ? t(project.technicalKey) : null,
  } : detailsItem?.details || {
    problem: t('projectModal.fallbackProblem'),
    solution: t('projectModal.fallbackSolution'),
    techStack: project.tags.join(", "),
    learning: t('projectModal.fallbackLearning'),
  };

  const hasDemoMedia = project.demoMedia?.length > 0;

  return (
    <>
      <div className={styles.modal__backdrop} onClick={onClose}>
        <motion.div
          ref={dialogRef}
          layoutScroll
          className={styles.modal__card}
          role="dialog"
          aria-modal="true"
          aria-label={project.title}
          onClick={(e) => e.stopPropagation()}
          initial={reducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: reducedMotion ? 0 : .18 }}
        >
          {/* Accent Top Bar */}
          <div
            className={styles.modal__accent}
            style={{ background: project.color || "var(--accent-primary)" }}
          />

          {/* Close Button */}
          <button
            className={styles.modal__close}
            onClick={onClose}
            aria-label={t('projectModal.close')}
          >
            <X size={20} />
          </button>

          {project.image && (
            <motion.div className={styles.modal__cover}
              layoutId={reducedMotion ? undefined : `project-cover-${project.id}`}
              transition={{ type: "spring", stiffness: 340, damping: 32 }}>
              <Image src={project.image} alt={project.title} width={1280} height={720}
                sizes="(max-width: 768px) 100vw, 850px" />
            </motion.div>
          )}

          {/* Modal Header */}
          <div className={styles.modal__header}>
            <span
              className={styles.modal__badge}
              style={{
                color: project.color || "var(--accent-primary)",
                background: `${project.color || "var(--accent-primary)"}15`,
              }}
            >
              {t('projectModal.badge')}
            </span>
            <h2 className={styles.modal__title}>{project.title}</h2>
            <p className={styles.modal__subtitle}>{project.summaryKey ? t(project.summaryKey) : project.shortDescription}</p>
          </div>

          {/* Modal Body */}
          <div className={styles.modal__body}>
            <div className={styles.modal__content}>
              {/* Column 1: Core Details */}
              <div className={styles.modal__main}>
                {/* Problem Section */}
                <div className={styles.modal__section}>
                  <h3 className={styles.modal__section_title}>
                    <Target size={18} className={styles.modal__icon} />
                    {t('projectModal.problem')}
                  </h3>
                  <p className={styles.modal__text}>{details.problem}</p>
                </div>

                {/* Solution Section */}
                <div className={styles.modal__section}>
                  <h3 className={styles.modal__section_title}>
                    <CheckCircle2 size={18} className={styles.modal__icon} />
                    {t('projectModal.solution')}
                  </h3>
                  <p className={styles.modal__text}>{details.solution}</p>
                </div>

                {details.technical && (
                  <div className={styles.modal__section}>
                    <h3 className={styles.modal__section_title}>
                      <Code size={18} className={styles.modal__icon} />
                      {t("projectModal.technical")}
                    </h3>
                    <p className={styles.modal__text}>{details.technical}</p>
                  </div>
                )}

                {(details.outcome || details.decision || details.learning) && <div className={styles.modal__section}>
                  <h3 className={styles.modal__section_title}>
                    <BookOpen size={18} className={styles.modal__icon} />
                    {t(details.outcome ? 'projectModal.outcome' : details.decision ? 'projectModal.decision' : 'projectModal.learning')}
                  </h3>
                  <p className={styles.modal__text}>{details.outcome || details.decision || details.learning}</p>
                </div>}
              </div>

              {/* Column 2: Meta, Stack & Links */}
              <div className={styles.modal__sidebar}>
                {/* Technologies */}
                <div className={styles.modal__section}>
                  <h3 className={styles.modal__section_title}>
                    <Code size={18} className={styles.modal__icon} />
                    {t('projectModal.techStack')}
                  </h3>
                  <div className={styles.modal__tags}>
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className={styles.modal__tag}
                        style={{
                          borderColor: `${project.color || "var(--accent-primary)"}25`,
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action Links */}
                <div className={styles.modal__actions}>
                  {project.link ? (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn--primary"
                      style={{ width: "100%" }}
                    >
                      <ExternalLink size={16} /> {t(project.actionKey || 'projectModal.visitSite')}
                    </a>
                  ) : project.pendingDemo ? (
                    <p className={styles.modal__text}>{t("projects.demoPending")}</p>
                  ) : null}
                  {project.codeUrl && (
                    <a href={project.codeUrl} target="_blank" rel="noopener noreferrer" className="btn btn--outline">
                      <Code size={16} /> {t("projectModal.viewCode")}
                    </a>
                  )}
                </div>
              </div>
            </div>

            {/* Gallery Section — only renders when demoMedia exists */}
            {hasDemoMedia && (
              <section className={styles.modal__gallery} aria-label={t('projectModal.gallery')}>
                <h3 className={styles.modal__gallery_heading}>
                  {t('projectModal.gallery')}
                </h3>
                <div className={styles.modal__gallery_grid}>
                  {project.demoMedia.map((media, index) => (
                    <button
                      key={index}
                      className={styles.modal__thumbnail}
                      onClick={() => setSelectedMediaIndex(index)}
                      aria-label={`${t('projectModal.galleryImage')} ${index + 1}`}
                    >
                      <Image
                        src={media.src}
                        alt={media.alt || t('projectModal.mediaAlt')}
                        width={400}
                        height={300}
                        className={styles.modal__thumbnail_img}
                        loading="lazy"
                        sizes="(max-width: 600px) 44vw, 240px"
                      />
                    </button>
                  ))}
                </div>
              </section>
            )}
          </div>
        </motion.div>
      </div>

      {/* Lightbox Overlay */}
      <AnimatePresence>
        {selectedMediaIndex !== null && hasDemoMedia && (
          <motion.div
            ref={lightboxRef}
            className={styles.modal__lightbox}
            initial={reducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reducedMotion ? 0 : .2 }}
            onClick={() => setSelectedMediaIndex(null)}
          >
            {/* Close Button */}
            <button
              className={styles.modal__lightbox_close}
              onClick={() => setSelectedMediaIndex(null)}
              aria-label={t('projectModal.closeLightbox')}
            >
              <X size={28} />
            </button>

            {/* Previous Arrow */}
            {selectedMediaIndex > 0 && (
              <button
                className={`${styles.modal__lightbox_nav} ${styles['modal__lightbox_nav--prev']}`}
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedMediaIndex((prev) => prev - 1);
                }}
                aria-label={t('projectModal.previous')}
              >
                <ChevronLeft size={36} />
              </button>
            )}

            {/* Media Container */}
            <div
              className={styles.modal__lightbox_media}
              onClick={(e) => e.stopPropagation()}
            >
              {project.demoMedia[selectedMediaIndex].type === 'video' ? (
                <video
                  controls
                  autoPlay
                  className={styles.modal__lightbox_video}
                  src={project.demoMedia[selectedMediaIndex].src}
                />
              ) : (
                <img
                  src={project.demoMedia[selectedMediaIndex].src}
                  alt={project.demoMedia[selectedMediaIndex].alt || t('projectModal.mediaAlt')}
                  className={styles.modal__lightbox_img}
                />
              )}
            </div>

            {/* Next Arrow */}
            {selectedMediaIndex < project.demoMedia.length - 1 && (
              <button
                className={`${styles.modal__lightbox_nav} ${styles['modal__lightbox_nav--next']}`}
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedMediaIndex((prev) => prev + 1);
                }}
                aria-label={t('projectModal.next')}
              >
                <ChevronRight size={36} />
              </button>
            )}

            {/* Counter */}
            <div className={styles.modal__lightbox_counter}>
              {selectedMediaIndex + 1} / {project.demoMedia.length}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
