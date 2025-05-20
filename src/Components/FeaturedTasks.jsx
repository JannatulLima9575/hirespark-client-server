// components/FeaturedTasks.jsx
import React, { useEffect, useState } from "react";
// import { Button } from "@/components/ui/Button";

const FeaturedTasks = () => {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    fetch("https://your-server-api.com/tasks?limit=6&sort=deadline") // ✅ update with your actual API
      .then((res) => res.json())
      .then((data) => setTasks(data));
  }, []);

  return (
    <section className="px-4 md:px-10 py-12 bg-gray-50">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-8">
        Featured Tasks
      </h2>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {tasks.map((task) => (
          <div
            key={task._id}
            className="bg-white rounded-xl p-6 shadow hover:shadow-lg transition"
          >
            <h3 className="text-xl font-semibold mb-2">{task.title}</h3>
            <p className="text-gray-600 line-clamp-3">{task.description}</p>
            <div className="mt-4 flex flex-col gap-2">
              <p>
                <span className="font-medium">Budget:</span> ${task.budget}
              </p>
              <p>
                <span className="font-medium">Deadline:</span>{" "}
                {new Date(task.deadline).toLocaleDateString()}
              </p>
              <Button
                className="mt-2 bg-green-600 hover:bg-green-700 text-white"
                size="sm"
              >
                See Details
              </Button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FeaturedTasks;
