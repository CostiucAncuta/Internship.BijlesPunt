"use client";

import styles from "./page.module.scss";
import Image from "next/image";
import { useRouter } from "next/navigation";

const Unauthorized = () => {
  const stopSign = "/images/stop-sign.png";
  const router = useRouter();

  const goBack = () => {
    router.push("/pages/UsersPage");
  };

  return (
    <div className={styles.page}>
      <div className={styles["modal-window"]}>
        <div className={styles["modal-window__content"]}>
          <Image
            className={styles["stop-sign"]}
            src={stopSign}
            alt="Stop sign"
            width={160}
            height={160}
          />
          <h1 className={styles["modal-window__heading"]}>Unauthorized</h1>
          <p className={styles["modal-window__text"]}>
            U heeft geen toegang tot deze pagina.
          </p>
          <button className={styles.button} onClick={goBack}>
            Go Back
          </button>
        </div>
      </div>
    </div>
  );
};

export default Unauthorized;
