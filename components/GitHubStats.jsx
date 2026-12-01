"use client";
import { useState, useEffect } from "react";
import { ExternalLink, Star, GitFork } from "lucide-react";
import { useI18n } from "@/context/I18nProvider";
import AnimateOnScroll from "./AnimateOnScroll";
import { personalInfo } from "@/data/data";
import styles from "./GitHubStats.module.css";

const GITHUB_USERNAME = new URL(personalInfo.github).pathname.split("/").filter(Boolean)[0];
const API_URL = `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=stars&per_page=6&direction=desc`;

const LANGUAGE_COLORS = {
  JavaScript: "#f1e05a",
  TypeScript: "#3178c6",
  Python: "#3572A5",
  HTML: "#e34c26",
  CSS: "#563d7c",
  Shell: "#89e051",
  Java: "#b07219",
  Go: "#00ADD8",
  Rust: "#dea584",
  Ruby: "#701516",
  PHP: "#4F5D95",
  C: "#555555",
  "C#": "#178600",
  Swift: "#F05138",
  Kotlin: "#A97BFF",
};

function formatCount(num) {
  if (num == null) return "0";
  if (num >= 1000) {
    return `${(num / 1000).toFixed(1).replace(/\.0$/, "")}k`;
  }
  return String(num);
}

/* ---------- Skeleton Card ---------- */
function RepoSkeleton() {
  return (
    <div className={styles["github__skeleton"]} data-testid="skeleton-card">
      <div className={`${styles.skeleton} ${styles["skeleton__title"]}`} />
      <div className={`${styles.skeleton} ${styles["skeleton__text"]}`} />
      <div className={`${styles.skeleton} ${styles["skeleton__text--short"]}`} />
      <div className={styles["github__skeleton-footer"]}>
        <div className={`${styles.skeleton} ${styles["skeleton__dot"]}`} />
        <div className={`${styles.skeleton} ${styles["skeleton__stat"]}`} />
        <div className={`${styles.skeleton} ${styles["skeleton__stat"]}`} />
      </div>
    </div>
  );
}

/* ---------- Repo Card ---------- */
function RepoCard({ repo }) {
  const langColor = LANGUAGE_COLORS[repo.language] || "#888";

  return (
    <div className={`card ${styles.github__card}`}>
      <div className={styles["github__card-header"]}>
        <h3 className={styles["github__card-name"]}>
          <a
            href={repo.html_url}
            target="_blank"
            rel="noopener noreferrer"
            className={styles["github__card-link"]}
          >
            {repo.name}
            <ExternalLink
              size={14}
              className={styles["github__card-link-icon"]}
            />
          </a>
        </h3>
      </div>

      {repo.description && (
        <p className={styles["github__card-desc"]}>{repo.description}</p>
      )}

      <div className={styles["github__card-footer"]}>
        {repo.language && (
          <span className={styles["github__lang"]}>
            <span
              className={styles["github__lang-dot"]}
              style={{ backgroundColor: langColor }}
            />
            <span className={styles["github__lang-name"]}>{repo.language}</span>
          </span>
        )}

        <div className={styles["github__stats"]}>
          <span className={styles["github__stat"]}>
            <Star size={14} className={styles["github__stat-icon"]} />
            <span data-testid="stars-count">
              {formatCount(repo.stargazers_count)}
            </span>
          </span>
          <span className={styles["github__stat"]}>
            <GitFork size={14} className={styles["github__stat-icon"]} />
            <span data-testid="forks-count">
              {formatCount(repo.forks_count)}
            </span>
          </span>
        </div>
      </div>
    </div>
  );
}

/* ---------- Main Component ---------- */
export default function GitHubStats() {
  const { t } = useI18n();
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;

    async function fetchRepos() {
      try {
        const res = await fetch(API_URL);

        if (!res.ok) {
          if (res.status === 403 || res.status === 429) {
            throw new Error("rate-limit");
          }
          throw new Error("generic");
        }

        const data = await res.json();
        if (!cancelled) {
          setRepos(data);
          setLoading(false);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message === "rate-limit" ? "rate-limit" : "generic");
          setLoading(false);
        }
      }
    }

    fetchRepos();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section className={`section ${styles.github}`} id="github">
      <div className="container">
        <AnimateOnScroll animation="fade-up">
          <h2 className="section__title">{t('githubStats.title')}</h2>
          <p className="section__subtitle">
            {t('githubStats.subtitle')}
          </p>
        </AnimateOnScroll>

        {loading && (
          <div className={styles.github__grid} data-testid="skeleton-grid">
            {Array.from({ length: 6 }).map((_, i) => (
              <RepoSkeleton key={i} />
            ))}
          </div>
        )}

        {error && (
          <div className={styles.github__grid}>
            <div
              className={styles["github__error"]}
              data-testid="error-fallback"
            >
              {error === "rate-limit" ? (
                <p>
                  {t('githubStats.rateLimit')}{" "}
                  <a
                    href={`https://github.com/${GITHUB_USERNAME}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles["github__error-link"]}
                  >
                    {t('githubStats.visitProfile')}
                  </a>
                </p>
              ) : (
                <p>
                  {t('githubStats.genericError')}{" "}
                  <a
                    href={`https://github.com/${GITHUB_USERNAME}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles["github__error-link"]}
                  >
                    {t('githubStats.visitProfile')}
                  </a>
                </p>
              )}
            </div>
          </div>
        )}

        {!loading && !error && (
          <div className={styles.github__grid}>
            {repos.map((repo) => (
              <RepoCard key={repo.name} repo={repo} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
