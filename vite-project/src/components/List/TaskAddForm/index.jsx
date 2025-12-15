import { useState } from "react";
import styles from './style.module.css';

const TaskAddForm = ({ addTask }) => {
  const [userInput, setUserInput] = useState("");

  const handleInput = (e) => {
    setUserInput(e.target.value);
  };

  const submit = (e) => {
    e.preventDefault();
    if (userInput.trim()) {
      addTask(userInput.trim());
      setUserInput("");
    }
  };

  return (
    <form onSubmit={submit} className={styles.form}>
      <input
        type="text"
        value={userInput}
        onChange={handleInput}
        placeholder="Введите задачу..."
        className={styles.input}
      />
      <button type="submit" className={styles.button}>
        Добавить
      </button>
    </form>
  );
};

export default TaskAddForm;