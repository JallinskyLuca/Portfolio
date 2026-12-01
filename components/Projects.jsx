"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import dynamic from "next/dynamic";
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "framer-motion";
import { projects } from "@/data/data";
import { useI18n } from "@/context/I18nProvider";
import styles from "./Projects.module.css";

const ProjectModal = dynamic(() => import("./ProjectModal"));

const featuredIds = ["franci-metalurgica", "sofia-pino", "geb-hardware"];
const categories = {
  "franci-metalurgica": "sites", gusogi: "sites", "herreria-tony": "sites", sub31: "sites",
  bruma: "systems", geb: "systems", "sofia-pino": "systems",
  "geb-hardware": "apps", "tiempos-de-pista": "apps",
};
const filters = ["all", "sites", "systems", "apps"];

export default function Projects() {
  const { t } = useI18n();
  const reducedMotion = useReducedMotion();
  const [selectedProject, setSelectedProject] = useState(null);
  const [filter, setFilter] = useState("all");
  const [showAll, setShowAll] = useState(false);
  const triggerRef = useRef(null);
  const gridRef = useRef(null);

  useEffect(() => {
    function readProject() {
      const id = new URLSearchParams(window.location.search).get("project");
      setSelectedProject(projects.find((project) => project.id === id) || null);
    }
    readProject();
    window.addEventListener("popstate", readProject);
    return () => window.removeEventListener("popstate", readProject);
  }, []);

  const closeProject = useCallback(() => {
    const url = new URL(window.location.href);
    url.searchParams.delete("project");
    window.history.replaceState(null, "", url);
    setSelectedProject(null);
    requestAnimationFrame(() => {
      const trigger = triggerRef.current;
      if (trigger?.isConnected) trigger.focus({ preventScroll: true });
      else gridRef.current?.focus({ preventScroll: true });
    });
  }, []);

  function openProject(event, project) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    event.preventDefault();
    triggerRef.current = event.currentTarget;
    const url = new URL(window.location.href);
    url.searchParams.set("project", project.id);
    url.hash = "projects";
    window.history.pushState(null, "", url);
    setSelectedProject(project);
  }

  const visibleProjects = filter !== "all"
    ? projects.filter((project) => categories[project.id] === filter)
    : showAll ? projects : featuredIds.map((id) => projects.find((project) => project.id === id)).filter(Boolean);

  return (
    <LayoutGroup id="portfolio-projects">
    <section className={`section ${styles.projects}`} id="projects" aria-labelledby="projects-title">
      <div className="container">
        <header className={styles.heading}>
          <h2 id="projects-title">{t("projects.title")}</h2>
          <p>{t("v11.projects.intro")}</p>
        </header>
        <div className={styles.filters} role="group" aria-label={t("v11.projects.filterLabel")}>
          {filters.map((value) => <button type="button" key={value} aria-pressed={filter === value}
            onClick={() => setFilter(value)}>{t(`v11.projects.filters.${value}`)}</button>)}
        </div>
        <div className={styles.projects__grid} ref={gridRef} tabIndex={-1}>
          <AnimatePresence initial={false} mode="popLayout">
          {visibleProjects.map((project) => (
            <motion.article layout={!reducedMotion} initial={reducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: reducedMotion ? 0 : .22, layout: { type: "spring", stiffness: 340, damping: 32 } }}
              className={`card ${styles["project-card"]}`} key={project.id}>
              <a className={styles["project-card__cover"]} href={`?project=${project.id}#projects`}
                style={{ "--cover-color": project.color }} aria-label={`${t("projects.details")}: ${project.title}`}
                onClick={(event) => openProject(event, project)}>
                <motion.div className={styles.coverSurface} layoutId={reducedMotion ? undefined : `project-cover-${project.id}`}
                  transition={{ type: "spring", stiffness: 340, damping: 32 }}>
                {project.image
                  ? <Image src={project.image} alt="" fill sizes="(max-width: 640px) 100vw, (max-width: 960px) 50vw, 33vw" />
                  : <span aria-hidden="true">{project.title}</span>}
                </motion.div>
              </a>
              <div className={styles["project-card__body"]}>
                <p className={styles["project-card__category"]}>{t(`projects.${project.category}`)}</p>
                <h3 className={styles["project-card__title"]}>{project.title}</h3>
                <p className={styles["project-card__description"]}>{t(project.summaryKey)}</p>
                <ul className={styles["project-card__tags"]} aria-label={t("projectModal.techStack")}>
                  {project.tags.map((tag) => <li key={tag} className="tech-tag">{tag}</li>)}
                </ul>
                <a className={styles.caseLink} href={`?project=${project.id}#projects`} onClick={(event) => openProject(event, project)}>{t("projects.details")}</a>
              </div>
            </motion.article>
          ))}
          </AnimatePresence>
        </div>
        {filter === "all" && <div className={styles.more}>
          <p aria-live="polite">{t(showAll ? "v11.projects.allCount" : "v11.projects.featuredCount")
            .replace("{shown}", String(visibleProjects.length))
            .replace("{total}", String(projects.length))}</p>
          <button className="btn btn--outline" type="button" onClick={() => setShowAll(!showAll)}>
            {t(showAll ? "v11.projects.showFeatured" : "v11.projects.showAll")}
          </button>
        </div>}
      </div>
      {selectedProject && <ProjectModal project={selectedProject} isOpen onClose={closeProject} />}
    </section>
    </LayoutGroup>
  );
}
