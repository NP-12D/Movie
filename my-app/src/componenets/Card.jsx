import styles from "./Card.module.css";
import Modal from "./Modal";
import { useState } from "react";
import { Link } from "react-router-dom";
export default function Card({ active, item }) {
  const [showModal, setShowModal] = useState(false);
  const [id, setId] = useState(null);
  const handalclick = (id) => {
    setId(id);
    setShowModal(true);
  };
  return (
    <>
      <div className={active === "row" ? `${styles.card}` : `${styles.card2}`}>
        <Link to={`/detils/${item.id}`}>
          <div className={styles.forrow}>
            <img src={item.image} />
            <div>
              <h2>{item.title}</h2>
              {item.episode && <p>Episode: {item.episode}</p>}

              <p>
                {item.year} - {item.duration}
              </p>
            </div>
          </div>
        </Link>

        <button
          onClick={(e) => {
            e.stopPropagation();
            handalclick(item.id);
          }}
        >
          Details
        </button>
      </div>

      {showModal && <Modal id={id} onClose={setShowModal} />}
    </>
  );
}
