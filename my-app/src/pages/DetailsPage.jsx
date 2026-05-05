import styles from "./DetailsPage.module.css";
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import Loading from "../componenets/Loading";
export default function DetailsPage() {
  const { id } = useParams();
  const [data, setData] = useState({});
  const [loading, setLoading] = useState(true); 
  useEffect(() => {
    const getDate = async () => {
      try {
        const res = await axios.get(
          `https://coding-world.com/koleji/mvs/movie.php?id=${id}`,
        );

        setData(res.data);
      } catch (err) {
        console.log(err);
      }finally{setLoading(false)}
    };
    getDate();
  }, [id]);

  return (
    <>
       
      <div className={styles.container}>
        {loading ? (
          <Loading />
        ) : (
            <>
        <div className={styles.left}>
            {data.image ?    <img src={data.image} />:<img src="https://static.vecteezy.com/system/resources/previews/029/784/955/non_2x/cinema-seats-with-spotlight-and-blank-screen-free-photo.jpg" />}
       
        </div>
        <div className={styles.right}>
          <div className={styles.content}>
            <h2>{data.title}</h2>
            <p>
              {data.year} - {data.duration}
            </p>
            <div className={styles.genre}>
              {data.genre && data.genre.join(" | ")}
            </div>
            <p className={styles.des}>{data.description}</p>
            {data.episode && (
              <p>
                {" "}
                <span className={styles.bold}>Episode: </span>
                {data.episode}
              </p>
            )}
            <p>
              <span className={styles.bold}>Director: </span>
              {data.director}{" "}
            </p>
            <div className={styles.stars}>
              {data.stars && data.stars.join(" | ")}
            </div>
            <button className={styles.back} onClick={() => window.history.back()}>
             Go Back
            </button>
          </div>
        </div>
        </>
        )}
      </div>
    </>
  );
}
