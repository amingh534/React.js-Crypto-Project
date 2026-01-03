import styles from "./Layout.module.css";

function Layout({ children }) {
  return (
    <>
      <header className={styles.header}>
        <h1>Crypro App</h1>
        <p>
          <a href="https://google.com">Google</a> | React.js Full Course
        </p>
      </header>
      {children}
      <footer className={styles.footer}>
        <p>Devloped by Amin with 💖</p>
      </footer>
    </>
  );
}

export default Layout;
