"use client";
import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { X, ExternalLink, Code, Target, CheckCircle2, BookOpen } from "lucide-react";
import { projectDetails } from "@/data/data";
import styles from "./ProjectModal.module.css";

export default function ProjectModal({ project, isOpen, onClose }) {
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

  // Handle escape key to close
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  if (!isOpen || !project) return null;

  // Find the technical details matching this project
  const detailsItem = projectDetails.find((d) => d.id === project.id);
  const details = detailsItem?.details || {
    problem: "Detalle del problema no especificado.",
    solution: "Detalle de la solución no especificado.",
    techStack: project.tags.join(", "),
    learning: "Detalle de los aprendizajes no especificado.",
  };

  return (
    <div className={styles.modal__backdrop} onClick={onClose}>
      <motion.div
        className={styles.modal__card}
        onClick={(e) => e.stopPropagation()}
        initial={{ opacity: 0, scale: 0.95, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 30 }}
        transition={{ type: "spring", duration: 0.5, bounce: 0.15 }}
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
          aria-label="Cerrar modal"
        >
          <X size={20} />
        </button>

        {/* Modal Header */}
        <div className={styles.modal__header}>
          <span
            className={styles.modal__badge}
            style={{
              color: project.color || "var(--accent-primary)",
              background: `${project.color || "var(--accent-primary)"}15`,
            }}
          >
            Caso de Estudio
          </span>
          <h2 className={styles.modal__title}>{project.title}</h2>
          <p className={styles.modal__subtitle}>{project.shortDescription}</p>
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
                  El Desafío / Problema
                </h3>
                <p className={styles.modal__text}>{details.problem}</p>
              </div>

              {/* Solution Section */}
              <div className={styles.modal__section}>
                <h3 className={styles.modal__section_title}>
                  <CheckCircle2 size={18} className={styles.modal__icon} />
                  La Solución Desarrollada
                </h3>
                <p className={styles.modal__text}>{details.solution}</p>
              </div>

              {/* Learning Section */}
              <div className={styles.modal__section}>
                <h3 className={styles.modal__section_title}>
                  <BookOpen size={18} className={styles.modal__icon} />
                  Aprendizajes Clave
                </h3>
                <p className={styles.modal__text}>{details.learning}</p>
              </div>
            </div>

            {/* Column 2: Meta, Stack & Links */}
            <div className={styles.modal__sidebar}>
              {/* Technologies */}
              <div className={styles.modal__section}>
                <h3 className={styles.modal__section_title}>
                  <Code size={18} className={styles.modal__icon} />
                  Stack Tecnológico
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
                    <ExternalLink size={16} /> Visitar Sitio
                  </a>
                ) : (
                  <button
                    className="btn btn--primary"
                    disabled
                    style={{ width: "100%", opacity: 0.5, cursor: "not-allowed" }}
                  >
                    <ExternalLink size={16} /> Enlace Próximamente
                  </button>
                )}
                {/* Fallback code button */}
                <a
                  href="https://github.com/lucajallinsky"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--outline"
                  style={{ width: "100%" }}
                >
                  <Code size={16} /> Ver Código
                </a>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
