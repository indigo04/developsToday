import { useEffect, useState } from "react";
import styles from "./Toast.module.css";

type ToastProps = {
  message: string;
  type?: "success" | "error" | "info";
  duration?: number;
  onClose?: () => void;
};

export const Toast = ({
  message,
  type = "info",
  duration = 3000,
  onClose,
}: ToastProps) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(true);

    const timer = setTimeout(() => setVisible(false), duration);

    return () => clearTimeout(timer);
  }, [duration]);

  const handleTransitionEnd = () => {
    if (!visible) {
      onClose?.();
    }
  };

  return (
    <div
      className={`${styles.toast} ${styles[type]} ${
        visible ? styles.show : styles.hide
      }`}
      onTransitionEnd={handleTransitionEnd}
    >
      <span>{message}</span>
      {onClose && (
        <button onClick={() => setVisible(false)} className={styles.closeBtn}>
          ×
        </button>
      )}
    </div>
  );
};
