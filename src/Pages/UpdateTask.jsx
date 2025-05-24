import React, { useContext, useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router";
import { AuthContext } from "../Provider/AuthProvider";
import Swal from 'sweetalert2';


const UpdateTask = () => {
  const { id } = useParams();
  const { user } = useContext(AuthContext);
  const [task, setTask] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetch(`https://hirespark-server-side.vercel.app/tasks/${id}`)
      .then((res) => res.json())
      .then((data) => setTask(data));
  }, [id]);

  const handleUpdate = (e) => {
    e.preventDefault();
    const form = e.target;

    const updatedTask = {
      title: form.title.value,
      category: form.category.value,
      description: form.description.value,
      deadline: form.deadline.value,
      budget: form.budget.value,
    };

    fetch(`https://hirespark-server-side.vercel.app/tasks/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(updatedTask),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.modifiedCount > 0) {
          Swal.fire("Success!", "Task updated successfully!", "success");
          navigate("/my-posted-tasks");
        }
      });
  };

  if (!task) return <div className="p-10">Loading...</div>;

  return (
    <section className="p-6 md:p-10 min-h-screen bg-base-100 text-gray-800 dark:text-white">
      <h2 className="text-3xl font-bold mb-6 text-center">✏️ Update Task</h2>

      <form onSubmit={handleUpdate} className="space-y-4 max-w-xl mx-auto">
        <input
          type="text"
          name="title"
          defaultValue={task.title}
          placeholder="Task Title"
          className="input input-bordered w-full"
          required
        />

        <select
          name="category"
          defaultValue={task.category}
          className="select select-bordered w-full"
          required
        >
          <option disabled>Select Category</option>
          <option>Web Development</option>
          <option>Design</option>
          <option>Writing</option>
          <option>Marketing</option>
        </select>

        <textarea
          name="description"
          defaultValue={task.description}
          className="textarea textarea-bordered w-full"
          placeholder="Task Description"
          required
        />

        <input
          type="date"
          name="deadline"
          defaultValue={task.deadline}
          className="input input-bordered w-full"
          required
        />

        <input
          type="number"
          name="budget"
          defaultValue={task.budget}
          placeholder="Budget"
          className="input input-bordered w-full"
          required
        />

        <input
          type="email"
          value={user?.email}
          readOnly
          className="input input-bordered w-full bg-base-200"
        />
        <input
          type="text"
          value={user?.displayName}
          readOnly
          className="input input-bordered w-full bg-base-200"
        />

        <button type="submit" className="btn btn-primary w-full">
          Update Task
        </button>
      </form>
    </section>
  );
};

export default UpdateTask;