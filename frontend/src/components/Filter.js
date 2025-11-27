import React from "react";

const Filter = ({ setFilter }) => {
  return (
    <select onChange={(e) => setFilter(e.target.value)}>
      
      <option value="Pendiente">Pendiente</option>
      <option value="En Progreso">En Progreso</option>
      <option value="Completada">Completada</option>
    </select>
  );
};

export default Filter;
