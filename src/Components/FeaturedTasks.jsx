import React, { useEffect, useState } from "react";
import { Link } from "react-router";

const FeaturedTasks = () => {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    // URL to backend
    fetch("https://hirespark-server-side.vercel.app/tasks")
      .then((res) => res.json())
      .then((data) => setTasks(data))
      .catch((err) => console.error("Failed to fetch tasks", err));
  }, []);

  return (
    <section className="px-4 min-h-[60vh] md:px-10 py-12 bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-8 text-gray-800 dark:text-white transition-colors duration-300">
          🧩 Featured Tasks
        </h2>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {tasks.map((task) => (
            <div
              key={task._id}
              className="bg-white dark:bg-neutral border border-gray-200 dark:border-gray-700 rounded-xl p-6 hover:shadow-xl hover:border-green-500 cursor-pointer transition-all duration-300"
            >
              <h3 className="text-xl font-semibold mb-2 text-green-600 dark:text-green-400 transition-colors duration-300">
                {task.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-300 line-clamp-3 mb-3 transition-colors duration-300">
                {task.description}
              </p>
              <div className="text-sm text-gray-700 dark:text-gray-400 space-y-1 transition-colors duration-300">
                <p>
                  <span className="font-medium">💰 Budget:</span> ${task.budget}
                </p>
                <p>
                  <span className="font-medium">🕒 Deadline:</span>{" "}
                  {new Date(task.deadline).toLocaleDateString()}
                </p>
              </div>

              <Link
                to={`/task/${task._id}`}
                className="inline-block mt-4 px-4 py-2 bg-green-600 dark:bg-green-500 hover:bg-green-700 dark:hover:bg-green-600 text-white text-sm font-medium rounded-lg transition-colors duration-300"
              >
                See Details
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedTasks;
