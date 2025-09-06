import styles from "./page.module.css";
import About from "./components/about";

export default function Home() {
  return (
    <div className={styles.page}>
      <About />
    </div>
  );
}
