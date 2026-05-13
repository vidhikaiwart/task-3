import React, { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

function Todo() {
  // Input State
  const [input, setInput] = useState("");

  // Tasks State
  const [tasks, setTasks] = useState([]);

  // Load Data from API
  useEffect(() => {
    axios.get("http://localhost:5000/tasks").then((res) => {
      setTasks(res.data);
    });
  }, []);

  // Add Task
  const addTask = () => {
    // Empty Input Check
    if (input.trim() === "") {
      alert("Please enter task");
      return;
    }

    // New Task Object
    const newTask = {
      text: input,
      completed: false,
    };

    axios
      .post("http://localhost:5000/tasks", newTask)
      .then((res) => {
        setTasks([...tasks, res.data]);
      })
      .catch((err) => {
        console.error("Error adding task:", err);
      });

    // Clear Input
    setInput("");
  };

  // Delete Task
  const deleteTask = (id) => {
    axios
      .delete(`http://localhost:5000/tasks/${id}`)
      .then(() => {
        const updatedTasks = tasks.filter((task) => task._id !== id);
        setTasks(updatedTasks);
      })
      .catch((err) => {
        console.error("Error deleting task:", err);
      });
  };

  // Complete Task
  const completeTask = (id) => {
    const task = tasks.find((t) => t._id === id);
    axios
      .put(`http://localhost:5000/tasks/${id}`)
      .then((res) => {
        const updatedTasks = tasks.map((t) =>
          t._id === id ? { ...t, completed: !t.completed } : t
        );
        setTasks(updatedTasks);
      })
      .catch((err) => {
        console.error("Error completing task:", err);
      });
  };

  return (
    <div className="container">
      <div className="to-do-list">
        <h1 className="heading">To-Do List</h1>

        {/* Input Section */}
        <div className="row">
          <input
            type="text"
            placeholder="Add Your Task"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addTask()}
          />
          <button onClick={addTask}>ADD</button>
        </div>

        {/* Task List */}
        <ul id="list-container">
          {tasks.map((task) => (
            <li
              key={task._id}
              className={task.completed ? "checked" : ""}
              onClick={() => completeTask(task._id)}
            >
              {/* Task Text */}
              <span
                onClick={(e) => {
                  e.stopPropagation();
                  completeTask(task._id);
                }}
              >
                {task.text}
              </span>
              {/* Delete Button */}
              <span
                onClick={(e) => {
                  e.stopPropagation();
                  deleteTask(task._id);
                }}
              >
                ×
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default Todo;