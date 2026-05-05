import { useEffect, useState } from "react";
import axios from "axios";
import Card from "./Card";
import styles from "./Container.module.css";

export default function Container({ active }) {
  const [data, setData] = useState([]);
  useEffect(() => {
    try {
      const getData = async () => {
        const res = await axios.get(
          "https://coding-world.com/koleji/mvs/movies.php",
        );
        setData(res.data);
      };
      getData();
    } catch (err) {
      console.log(err);
    }
  }, []);

  return (
    <>
      <div className={active === "row" ? `${styles.row}` : `${styles.collumn}`}>
        {data.map((item) => (
          <Card key={item.id} active={active} item={item} />
        ))}
      </div>
    </>
  );
}
