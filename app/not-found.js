"use client";
import Link from "next/link";
import { useI18n } from "@/context/I18nProvider";
import styles from "./not-found.module.css";

export default function NotFound() {
  const { t } = useI18n();
  return (
    <div className={styles.terminal}>
      <div className={styles.terminal__window}>
        <div className={styles.terminal__header}>
          <span className={styles["terminal__header-dot"]} style={{ background: "#ef4444" }} />
          <span className={styles["terminal__header-dot"]} style={{ background: "#f59e0b" }} />
          <span className={styles["terminal__header-dot"]} style={{ background: "#22c55e" }} />
          <span className={styles.terminal__headerTitle}>Sistema: Portfolio v1.0</span>
        </div>
        <div className={styles.terminal__body}>
          <p className={styles.terminal__line}>
            <span className={styles.terminal__prompt}>luca@portfolio:~$</span>{" "}
            <span className={styles.terminal__command}>curl --location /ruta-desconocida</span>
          </p>
          <p className={styles.terminal__line}>
            <span className={styles.terminal__output}>&gt; {t('notFound.title')}</span>
          </p>
          <p className={styles.terminal__line}>
            <span className={styles.terminal__output}>&gt; {t('notFound.description')}</span>
          </p>
          <p className={styles.terminal__emptyLine} />
          <p className={styles.terminal__line}>
            <span className={styles.terminal__prompt}>luca@portfolio:~$</span>{" "}
            <span className={styles.terminal__cursor}>_</span>
          </p>
          <div className={styles.terminal__actions}>
            <Link href="/" className={styles.terminal__button}>
              <span className={styles.terminal__buttonIcon}>&gt;</span> {t('notFound.action')}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
