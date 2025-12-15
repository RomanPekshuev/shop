import React, { useState } from 'react';
import styles from './style.module.css';

const List = ({ list, removeTask, updateTask }) => {
  return (
    <ul className={styles.taskList}>
      {list.map((item) => (
        <TaskItem
          key={item.id}
          item={item}
          removeTask={removeTask}
          updateTask={updateTask}
        />
      ))}
    </ul>
  );
};

const TaskItem = ({ item, removeTask, updateTask }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(item.text);

  const handleSave = () => {
    if (editText.trim()) {
      updateTask(item.id, editText);
    }
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditText(item.text);
    setIsEditing(false);
  };

  if (isEditing) {
    return (
      <li className={styles.taskItem}>
        <input
          type="text"
          value={editText}
          onChange={(e) => setEditText(e.target.value)}
          className={styles.editInput}
          autoFocus
        />
        <div className={styles.editActions}>
          <button onClick={handleSave} className={styles.saveBtn}>✓</button>
          <button onClick={handleCancel} className={styles.cancelBtn}>×</button>
        </div>
      </li>
    );
  }

  return (
    <li className={styles.taskItem}>
      <span className={styles.taskText}>{item.text}</span>
      <div className={styles.actions}>
        <button
          onClick={() => setIsEditing(true)}
          className={styles.editBtn}
          aria-label="Редактировать"
        >
          ✏️
        </button>
        <button
          onClick={() => removeTask(item.id)}
          className={styles.removeBtn}
          aria-label="Удалить"
        >
          🗑️
        </button>
      </div>
    </li>
  );
};

export default List;