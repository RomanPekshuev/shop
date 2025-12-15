import { useState } from "react";
import List from "../List";
import TaskAddForm from "../TaskAddForm";

const TaskManager = () => {
  const [tasks, setTasks] = useState([{ id: 1, text: "feed my dog" }]);

  const addTask = (text) => {
    setTasks([
      {
        id: Date.now(),
        text
      },
      ...tasks
    ]);
  };

  const removeTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  return (
    <div>
      <h3>Task Manager</h3>
      <TaskAddForm addTask={addTask} />
      <List list={tasks} removeTask={removeTask} />
    </div>
  );
};

export default TaskManager;