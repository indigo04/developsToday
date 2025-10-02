import { useState } from "react";
import styles from "./Input.module.css";

type InputProps = {
  type?: "text" | "password" | "number";
  placeholder?: string;
  clearable?: boolean;
};

export const Input = ({
  type = "text",
  placeholder,
  clearable,
}: InputProps) => {
  const [value, setValue] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleClear = () => setValue("");
  const isPassword = type === "password";
  const isNumber = type === "number";

  return (
    <div className={styles.wrapper}>
      <input
        type={
          isPassword && !showPassword
            ? "password"
            : isNumber
            ? "number"
            : "text"
        }
        value={value}
        placeholder={placeholder}
        onChange={(e) => setValue(e.target.value)}
        className={styles.input}
      />

      {isPassword && (
        <button
          type="button"
          onClick={() => setShowPassword((prev) => !prev)}
          className={`${styles.button} ${clearable ? styles.withClear : ""}`}
        >
          {showPassword ? "🙈" : "👁️"}
        </button>
      )}

      {clearable && value && (
        <button type="button" onClick={handleClear} className={styles.button}>
          x
        </button>
      )}
    </div>
  );
};
