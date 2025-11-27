import React, { useState } from "react";

const TaskForm = ({ fetchTasks }) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const token = localStorage.getItem("token");

  const submitTask = async (e) => {
    e.preventDefault();

    await fetch("http://localhost:4000/api/tasks", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        title,
        description,
        status: "Pendiente", // Valor inicial
      }),
    });

    setTitle("");
    setDescription("");
    fetchTasks();
  };

  return (
    <form onSubmit={submitTask}>
      <input
        type="text"
        placeholder="Título"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />

      <textarea
        placeholder="Descripción"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        required
      />

      <button type="submit">Agregar</button>
    </form>
  );
};

export default TaskForm;
