import React, { useEffect, useState } from "react";
import { Link } from "react-router";

const BrowseTasks = () => {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    fetch("https://hirespark-server-side.vercel.app/all-tasks")
      .then((res) => res.json())
      .then((data) => setTasks(data))
      .catch((error) => console.error("Failed to load tasks:", error));
  }, []);

  return (
    <section className="min-h-screen px-4 md:px-10 py-10 bg-base-100 dark:bg-gray-900 text-gray-800 dark:text-white">
      <div className="max-w-7xl mx-auto">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-8">
        🗂️ Browse All Tasks
      </h2>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {tasks.map((task) => (
          <div
            key={task._id}
            className="card bg-white dark:bg-neutral shadow-md rounded-lg p-5"
          >
            <h3 className="text-xl font-semibold mb-2">{task.title}</h3>
            <p className="mb-3 mt-1 text-sm text-gray-500 dark:text-gray-300">
              Category: {task.category}
            </p>
            <p className="mb-1 text-sm">Budget: ${task.budget}</p>
            <p className="mb-2 text-sm">Deadline: {task.deadline}</p>

            <Link to={`/task/${task._id}`}>
              <button className="btn btn-info btn-sm">See Details</button>
            </Link>
          </div>
        ))}
      </div>
      </div>
    </section>
  );
};

export default BrowseTasks;
