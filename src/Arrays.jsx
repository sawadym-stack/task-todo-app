import React, { useState } from "react";

function Arrays() {
  const [task, setTask] = useState([]);
  const [newtask, setNewtask] = useState("");

  const newtsk = (event) => {
    setNewtask(event.target.value);
  };
  const additem = () => {
    if (newtask.trim() === "") {
      return 0;
    }
    setTask([...task, newtask]);
    setNewtask("");
  };
  return (
    <div>
      <input type="text" onChange={newtsk} value={newtask} />
      <button onClick={additem}>add</button>
      <ul>
        {task.map((tsk, index) => {
          return (
            <li
              key={index}
              style={{ height: "50px", width: "auto", backgroundColor: "red" }}
            >
              {tsk}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default Arrays;
