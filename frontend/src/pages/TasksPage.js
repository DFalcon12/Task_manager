import React, { useEffect, useState } from "react";
import TaskList from "../components/TaskList";
import TaskForm from "../components/TaskForm";
import Filter from "../components/Filter";

const TasksPage = () => {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("all");

  const fetchTasks = async () => {
    const token = localStorage.getItem("token");

    if (!token) return; // si no hay token no regresa nada

    const res = await fetch("http://localhost:4000/api/tasks", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const data = await res.json();
    const safeData = Array.isArray(data) ? data : data.tasks || [];
    setTasks(safeData);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <div>
      <h1>Mis Tareas</h1>
      <TaskForm fetchTasks={fetchTasks} />
      <Filter setFilter={setFilter} />
      <TaskList tasks={tasks} filter={filter} fetchTasks={fetchTasks} />
    </div>
  );
};

export default TasksPage;
