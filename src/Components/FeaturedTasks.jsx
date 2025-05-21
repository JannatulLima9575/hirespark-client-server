import React, { useEffect, useState } from "react";
import { Link } from "react-router";
// import { Button } from "@/components/ui/button"; // DaisyUI না হলে নিজের Button ইউজ করো
import { Button } from "./ui/button";

const FeaturedTasks = () => {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3000/tasks?limit=6&sort=asc")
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
              <Link to={`/task/${task._id}`}>
                <Button className="mt-2 bg-green-600 hover:bg-green-700 text-white" size="sm">
                  See Details
                </Button>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FeaturedTasks;