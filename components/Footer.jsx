import { personalInfo } from "@/data/data";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <p className={styles.footer__text}>
          © {new Date().getFullYear()}{" "}
          <span className={styles.footer__name}>{personalInfo.name}</span>
        </p>
      </div>
    </footer>
  );
}
