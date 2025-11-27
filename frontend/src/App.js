import React from "react";
import TasksPage from "./pages/TasksPage";
import Login from "./pages/Login";

function App() {
  const token = localStorage.getItem("token");

  return token ? <TasksPage /> : <Login />;
}

export default App;

