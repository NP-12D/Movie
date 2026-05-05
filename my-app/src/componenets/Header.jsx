import styles from "./Header.module.css";

export default function Header({ onclick }) {
  return (
    <header className={styles.header}>
      <button onClick={() => onclick("row")}>
        <img src="https://coding-world.com/koleji/mvs/img/grid.png" alt="" />
      </button>
      <button onClick={() => onclick("collumn")}>
        <img src="https://coding-world.com/koleji/mvs/img/menu.png" alt="" />
      </button>
    </header>
  );
}
