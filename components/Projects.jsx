"use client";
import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { projects } from "@/data/data";
import AnimateOnScroll from "./AnimateOnScroll";
import ProjectModal from "./ProjectModal";
import styles from "./Projects.module.css";

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <>
      <section className={`section ${styles.projects}`} id="projects">
        <div className="container">
          <AnimateOnScroll animation="fade-up">
            <h2 className="section__title">Trabajo Real, Problemas Reales</h2>
            <p className="section__subtitle">
              Proyectos en producción con decisiones técnicas concretas e impacto
              medible
            </p>
          </AnimateOnScroll>

          <div className={styles.projects__grid}>
            {projects.map((project, index) => (
              <AnimateOnScroll
                key={project.id}
                animation="fade-up"
                delay={0.05 + index * 0.08}
              >
                <div
                  className={`card ${styles["project-card"]}`}
                  style={{ "--project-color": project.color, position: "relative" }}
                >
                  {/* Color accent bar */}
                  <div
                    style={{
                      position: "absolute",
                      top: 0,
                      left: 0,
                      right: 0,
                      height: "3px",
                      background: project.color,
                      borderRadius: "var(--radius-xl) var(--radius-xl) 0 0",
                    }}
                  />

                  {/* Project Image / Wireframe Placeholder */}
                  <div className={styles["project-card__image"]}>
                    {project.image ? (
                      <img
                        src={project.image}
                        alt={project.title}
                        style={{
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                          transition: "transform var(--transition-slow)",
                        }}
                        className="project-image"
                      />
                    ) : (
                      <div className={styles["project-card__wireframe"]}>
                        <div className={styles["project-card__wireframe-line"]} />
                        <div className={styles["project-card__wireframe-line"]} />
                        <div className={styles["project-card__wireframe-line"]} />
                        <div className={styles["project-card__wireframe-line"]} />
                        <div className={styles["project-card__wireframe-box"]} />
                      </div>
                    )}
                  </div>

                  {/* Card Body */}
                  <div className={styles["project-card__body"]}>
                    <h3 className={styles["project-card__title"]}>
                      {project.title}
                    </h3>
                    <p className={styles["project-card__description"]}>
                      {project.shortDescription}
                    </p>

                    <div className={styles["project-card__tags"]}>
                      {project.tags.map((tag) => (
                        <span key={tag} className="tech-tag">
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className={styles["project-card__actions"]}>
                      <button
                        onClick={() => setSelectedProject(project)}
                        className={styles["project-card__btn-details"]}
                      >
                        Ver Detalles
                      </button>
                      {project.link && (
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={styles["project-card__link"]}
                        >
                          <ExternalLink size={16} /> Visitar
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      <AnimatePresence>
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            isOpen={!!selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>
    </>
  );
}
