import styles from "./Modal.module.css"; 
import { useEffect, useState } from "react";
import Loading from "./Loading";
import axios from "axios";   

export default function Modal({id,onClose}) {
const [item,setItem]=useState({})
const [loading,setLoading]=useState(true);
useEffect(() => {
  const getData = async () => {
    try {
      const res = await axios.get(`https://coding-world.com/koleji/mvs/movie.php?id=${id}`);
      setItem(res.data);
    } catch (err) {
      console.error(err);
    }
    finally{setLoading(false)}
  };
  getData();
   
}, [id]);


 useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "auto"; 
    };
  }, []);


    return (<>
    
    <div className={styles.modalContainer}>
        {loading ? (
      <Loading />
    ) : (
        <div className={styles.modal}>

            {item.cover ?    <img src={item.cover} />:<img src="https://wallpapers.com/images/hd/film-background-fwuwqptvgv1k0jco.jpg" />}

        
         <h2>{item.title}</h2>
         <p>{item.year}-{item.duration}-{item.category}</p>
         <div className={styles.genre}>
        {item.genre && item.genre.join(" | ")}

          </div>
          <p className={styles.description}>{item.description}</p>
         {item.episode && <p> <span className={styles.darker}>Episode: </span>{item.episode}</p>}
         
         <div className={styles.stars}>
            { item.stars && item.stars.join(" | ")}
         </div>
         <p><span className={styles.darker}>Director: </span>{item.director}</p>
         <button className={styles.close} onClick={()=>onClose(false)}>Close </button>
        </div>)}
        
    </div>
    </>)
}